#!/usr/bin/env python3
"""Generate src/data/menu.js from a local Firefox installation.

Reads browser.xhtml + en-US FTL strings from Firefox's omni.ja archives and
builds the page context-menu tree with preview context visibility hints.

Usage:
    python scripts/extract-menu-data.py
    python scripts/extract-menu-data.py --firefox-dir "C:/Program Files/Mozilla Firefox" --output src/data/menu.js

Only uses the Python standard library. You only need it when updating the
menu tree for a new Firefox release; the editor itself needs no Python.
"""

import argparse
import json
import os
import re
import struct
import sys
import xml.etree.ElementTree as ET
import zipfile
import zlib
from pathlib import Path

BASE = ["page", "link", "image", "video", "selection", "editable"]

# Labels that are built dynamically in JS or live in JS-only strings.
MANUAL_LABELS = {
    "context-searchselect": "Search Google for \u201cselection\u201d",
    "context-searchselect-private": "Search Google in Private Window for \u201cselection\u201d",
    "context-openlinksmartwindow": "Open Link in New Smart Window",
    "context-use-mini-window": "Move Section to Mini Window",
    "context-translate-selection": "Translate Selection\u2026",
    "context-viewsource-goToLine": "Go to Line\u2026",
    "context-viewsource-wrapLongLines": "Wrap Long Lines",
    "context-viewsource-highlightSyntax": "Highlight Syntax",
    "context-ask-chat": "Ask an AI Chatbot",
    "context-create-aitab": "New AI Tab",
    "context-visual-search": "Search Image",
}

# Which preview contexts show an item. Anything omitted is only shown in "All items".
CONTEXT_RULES = {
    "context-sep-navigation": BASE,
    "context-sep-sharing": BASE,
    "context-savepage": BASE,
    "context-take-screenshot": BASE,
    "context-use-mini-window": BASE,
    "context-sep-screenshots": BASE,
    "context-viewsource": BASE,
    "context-inspect": BASE,
    "context-ask-chat": BASE,
    "frame-sep": BASE,
    "context-selectall": BASE,
    "context-sep-selectall": BASE,
    "context-openlinkintab": ["link"],
    "context-openlink": ["link"],
    "context-openlinkprivate": ["link"],
    "context-openlinksmartwindow": ["link"],
    "context-sep-open": ["link"],
    "context-bookmarklink": ["link"],
    "context-savelink": ["link"],
    "context-copylink": ["link"],
    "context-sep-copylink": ["link"],
    "context-media-play": ["video"],
    "context-media-pause": ["video"],
    "context-media-mute": ["video"],
    "context-media-unmute": ["video"],
    "context-media-playbackrate": ["video"],
    "context-media-loop": ["video"],
    "context-leave-dom-fullscreen": ["video"],
    "context-video-fullscreen": ["video"],
    "context-media-hidecontrols": ["video"],
    "context-media-showcontrols": ["video"],
    "context-media-sep-video-commands": ["video"],
    "context-viewvideo": ["video"],
    "context-video-pictureinpicture": ["video"],
    "context-media-sep-commands": ["image", "video"],
    "context-reloadimage": ["image"],
    "context-viewimage": ["image"],
    "context-saveimage": ["image"],
    "context-video-saveimage": ["video"],
    "context-savevideo": ["video"],
    "context-saveaudio": ["video"],
    "context-copyimage-contents": ["image"],
    "context-copyimage": ["image"],
    "context-copyvideourl": ["video"],
    "context-copyaudiourl": ["video"],
    "context-imagetext": ["image"],
    "context-viewimagedesc": ["image"],
    "context-sep-setbackground": ["image"],
    "context-setDesktopBackground": ["image"],
    "context-undo": ["editable"],
    "context-redo": ["editable"],
    "context-sep-redo": ["editable"],
    "context-cut": ["editable"],
    "context-copy": ["editable", "selection"],
    "context-paste": ["editable"],
    "context-paste-no-formatting": ["editable"],
    "context-delete": ["editable"],
    "context-print-selection": ["selection"],
    "context-viewpartialsource-selection": ["selection"],
    "context-searchselect": ["selection"],
    "context-searchselect-private": ["selection"],
    "context-translate-selection": ["selection"],
    "spell-separator": ["editable"],
    "spell-check-enabled": ["editable"],
    "spell-add-dictionaries-main": ["editable"],
    "spell-dictionaries": ["editable"],
    "spell-add-dictionaries": ["editable"],
}

NAV_IDS = {
    "context-back",
    "context-forward",
    "context-reload",
    "context-stop",
    "context-bookmarkpage",
}


class OmniJa:
    """Minimal reader for Firefox omni.ja archives.

    Firefox's optimized omni.ja puts the central directory at the start of the
    file instead of right before the EOCD, which Python's zipfile rejects.
    """

    def __init__(self, path):
        self.data = Path(path).read_bytes()
        eocd = self.data.rfind(b"PK\x05\x06")
        if eocd < 0:
            raise ValueError(f"Not a zip archive: {path}")
        _, _, _, _, count, _, cd_offset, _ = struct.unpack("<IHHHHIIH", self.data[eocd : eocd + 22])
        self.entries = {}
        pos = cd_offset
        for _ in range(count):
            if self.data[pos : pos + 4] != b"PK\x01\x02":
                # Fall back to regular zipfile layout if this is a standard zip.
                break
            (_, _, _, method, _, _, _, csize, usize, nlen, elen, clen, _, _, _, offset) = struct.unpack(
                "<HHHHHHIIIHHHHHII", self.data[pos + 4 : pos + 46]
            )
            name = self.data[pos + 46 : pos + 46 + nlen].decode("utf-8")
            self.entries[name] = (method, csize, usize, offset)
            pos += 46 + nlen + elen + clen

    def names(self):
        return list(self.entries)

    def read(self, name):
        if name not in self.entries:
            return None
        method, csize, usize, offset = self.entries[name]
        if self.data[offset : offset + 4] != b"PK\x03\x04":
            raise ValueError(f"Bad local header for {name}")
        nlen, elen = struct.unpack("<HH", self.data[offset + 26 : offset + 30])
        start = offset + 30 + nlen + elen
        raw = self.data[start : start + csize]
        if method == 0:
            return raw
        if method == 8:
            return zlib.decompress(raw, -15)
        raise ValueError(f"Unsupported compression method {method} for {name}")


def open_archive(path):
    try:
        archive = OmniJa(path)
        if archive.entries:
            return archive
    except Exception:
        pass
    return zipfile.ZipFile(path)


def read_zip_text(archive, member):
    if isinstance(archive, zipfile.ZipFile):
        return archive.read(member).decode("utf-8")
    raw = archive.read(member)
    if raw is None:
        raise KeyError(member)
    return raw.decode("utf-8")


def find_ftl(browser_archive, toolkit_archive, filename):
    prefixes = [
        "localization/en-US/browser/",
        "localization/en-US/toolkit/global/",
    ]
    for archive in (browser_archive, toolkit_archive):
        names = archive.namelist() if isinstance(archive, zipfile.ZipFile) else archive.names()
        for name in names:
            if name.endswith("/" + filename) and any(name.startswith(p) for p in prefixes):
                return read_zip_text(archive, name)
    return None


def parse_ftl(texts):
    entries = {}
    for text in texts:
        if not text:
            continue
        cur = None
        mode = None
        for line in text.splitlines():
            if line and not line[0].isspace() and "=" in line:
                key, value = line.split("=", 1)
                cur = {"value": value.strip(), "attrs": {}}
                entries[key.strip()] = cur
                mode = "value"
            elif cur is not None:
                stripped = line.strip()
                if not stripped:
                    continue
                m = re.match(r"^\.([a-zA-Z-]+)\s*=\s*(.*)$", stripped)
                if m:
                    mode = m.group(1)
                    cur["attrs"][mode] = m.group(2).strip()
                elif line.startswith("    ") and mode != "value" and not stripped.startswith("{"):
                    cur["attrs"][mode] += " " + stripped
                elif line.startswith("    ") and mode == "value":
                    cur["value"] += " " + stripped
    return entries


def detect_version(firefox_dir):
    ini = firefox_dir / "application.ini"
    try:
        for line in ini.read_text(encoding="utf-8", errors="ignore").splitlines():
            if line.startswith("Version="):
                return line.split("=", 1)[1].strip()
    except OSError:
        pass
    return "unknown"


def contexts_for(node_id):
    if not node_id:
        return ["all"]
    if node_id == "context-navigation" or node_id in NAV_IDS:
        return BASE[:]
    return CONTEXT_RULES.get(node_id, ["all"])


def get_label(el, entries):
    attrs = el.attrib
    l10n_id = attrs.get("data-l10n-id")
    entry = entries.get(l10n_id) if l10n_id else None
    label = ""
    if entry:
        label = entry["attrs"].get("label") or entry["attrs"].get("aria-label") or entry["value"] or ""
    label = label.replace("{ $containerName }", "Container").replace("{ -relay-brand-short-name }", "Firefox Relay")
    label = re.sub(r"\{[^}]*\}", "", label).strip()
    if not label:
        label = MANUAL_LABELS.get(attrs.get("id", ""), l10n_id or "")
    return label


def convert(el, entries):
    tag = el.tag.split("}")[-1]
    if tag == "script" or tag not in ("menuitem", "menu", "menuseparator", "menugroup"):
        return None
    attrs = el.attrib
    node_id = attrs.get("id") or None

    if tag == "menuseparator":
        return {"type": "separator", "id": node_id, "contexts": contexts_for(node_id)}

    if tag == "menugroup":
        children = [c for c in (convert(ch, entries) for ch in list(el)) if c]
        return {"type": "group", "id": node_id, "contexts": contexts_for(node_id), "children": children}

    node = {
        "type": "menu" if tag == "menu" else "item",
        "id": node_id,
        "label": get_label(el, entries),
        "contexts": contexts_for(node_id),
    }
    if attrs.get("type") in ("checkbox", "radio"):
        node["kind"] = attrs["type"]
    cls = attrs.get("class", "")
    if "menuitem-iconic" in cls or "menu-iconic" in cls:
        node["iconic"] = True
    if node_id in NAV_IDS:
        node["builtinIcon"] = node_id.replace("context-", "")
    children = [c for c in (convert(ch, entries) for ch in list(el)) if c]
    if children:
        node["children"] = children
    return node


def fill_missing_labels(nodes):
    for node in nodes:
        if node["type"] in ("item", "menu") and not node.get("label"):
            node["label"] = node.get("id") or "(unnamed)"
        if "children" in node:
            fill_missing_labels(node["children"])


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    default_dir = Path(os.environ.get("ProgramFiles", "C:/Program Files")) / "Mozilla Firefox"
    parser.add_argument("--firefox-dir", type=Path, default=default_dir, help="Firefox installation directory")
    parser.add_argument("--output", type=Path, default=None, help="Output module path (default: src/data/menu.js)")
    args = parser.parse_args()

    firefox_dir = args.firefox_dir
    browser_jar = firefox_dir / "browser" / "omni.ja"
    toolkit_jar = firefox_dir / "omni.ja"
    if not browser_jar.exists() or not toolkit_jar.exists():
        sys.exit(f"Could not find browser/omni.ja and omni.ja in {firefox_dir}")

    browser_archive = open_archive(browser_jar)
    toolkit_archive = open_archive(toolkit_jar)
    xhtml_text = read_zip_text(browser_archive, "chrome/browser/content/browser/browser.xhtml")
    ftl_texts = [
        find_ftl(browser_archive, toolkit_archive, name)
        for name in (
            "browserContext.ftl",
            "textActions.ftl",
            "translations.ftl",
            "miniWindow.ftl",
            "aiWindow.ftl",
        )
    ]
    entries = parse_ftl(ftl_texts)

    root = ET.fromstring(xhtml_text)
    menu = root.find('.//*[@id="contentAreaContextMenu"]')
    if menu is None:
        sys.exit("contentAreaContextMenu not found in browser.xhtml")
    nodes = [c for c in (convert(ch, entries) for ch in list(menu)) if c]
    fill_missing_labels(nodes)

    version = detect_version(firefox_dir)
    output = args.output or Path(__file__).resolve().parent.parent / "src" / "data" / "menu.js"
    data = {
        "firefox": version,
        "scenarios": [
            {"id": "page", "label": "Page"},
            {"id": "link", "label": "Link"},
            {"id": "image", "label": "Image"},
            {"id": "video", "label": "Video / Audio"},
            {"id": "selection", "label": "Text selection"},
            {"id": "editable", "label": "Text input"},
            {"id": "all", "label": "All items"},
        ],
        "nodes": nodes,
    }

    js = (
        f"// Generated from Firefox {version} browser.xhtml + en-US FTL strings.\n"
        "// Regenerate with: python scripts/extract-menu-data.py\n"
        "export const MENU_DATA = " + json.dumps(data, ensure_ascii=False, indent=2) + ";\n"
    )
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(js, encoding="utf-8", newline="\n")
    print(f"Wrote {output} ({len(nodes)} top-level nodes, Firefox {version})")


if __name__ == "__main__":
    main()
