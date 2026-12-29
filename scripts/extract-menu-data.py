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

# Ids whose FTL label lookup is broken (parameterized brand names etc.);
# always use the manual label for these.
MANUAL_LABELS_PRIORITY = set(MANUAL_LABELS) & {"context-openlinksmartwindow"}

# Feature badges rendered by nsContextMenu's #setFeatureBadge as the
# `badge` attribute on the menuitem ("Beta" / "New" outlined pill).
BADGE_RULES = {
    "context-use-mini-window": "beta",
}

# Which preview contexts show an item, mirroring the showItem() calls in
# Firefox's nsContextMenu.sys.mjs for default prefs (browser.mini-window.enabled,
# browser.ml.chat.menu, browser.search.visualSearch.featureGate, splitView all on;
# smartwindow.enabled / aitab.menus / showViewImageInfo / sync off).
# Anything omitted only shows in "All items" (runtime/pref-gated or other
# rare contexts: view-source, PDF viewer, mailto/tel links, containers,
# design mode, gBidiUI, saved logins, DRM media, ...).
CONTEXT_RULES = {
    # Navigation group only appears on a plain page; Reload/Stop swap
    # depending on load state, so Stop only shows in "All items".
    "context-stop": [],
    "context-sep-navigation": ["page"],
    "context-savepage": ["page"],
    "context-sep-sharing": ["page"],
    "context-take-screenshot": ["page", "image", "video", "selection"],
    "context-use-mini-window": ["page", "image", "video", "selection"],
    "context-sep-screenshots": ["page", "image", "video", "selection"],
    "context-viewsource": ["page"],
    "context-inspect": BASE,
    "context-inspect-a11y": BASE,
    "inspect-separator": BASE,
    "context-ask-chat": BASE,
    "context-selectall": ["page", "selection", "editable"],
    "context-sep-selectall": ["page", "selection", "editable"],
    "context-viewpartialsource-selection": ["selection"],
    "context-print-selection": ["selection"],
    "context-searchselect": ["selection"],
    "context-searchselect-private": ["selection"],
    "context-translate-selection": ["selection"],
    "context-openlinkintab": ["link"],
    "context-openlink": ["link"],
    "context-openlinkprivate": ["link"],
    "context-previewlink": ["link"],
    "context-sep-open": ["link"],
    "context-bookmarklink": ["link"],
    "context-savelink": ["link", "selection"],
    "context-copylink": ["link"],
    "context-stripOnShareLink": ["link", "selection"],
    "context-openlinkincurrent": ["selection"],
    "context-sep-copylink": ["link"],
    "context-openlinkinusercontext-menu": ["link"],
    "context-openlinkinsplitview": ["link"],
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
    "context-video-saveimage": ["video"],
    "context-savevideo": ["video"],
    "context-saveaudio": ["video"],
    "context-copyvideourl": ["video"],
    "context-copyaudiourl": ["video"],
    "context-sendvideo": ["video"],
    "context-sendaudio": ["video"],
    "context-media-sep-commands": ["image", "video"],
    "context-media-eme-separator": ["video"],
    "context-media-eme-learnmore": ["video"],
    "context-reloadimage": ["image"],
    "context-viewimage": ["image"],
    "context-saveimage": ["image"],
    "context-copyimage-contents": ["image"],
    "context-copyimage": ["image"],
    "context-imagetext": ["image"],
    "context-visual-search": ["image"],
    "context-viewimagedesc": ["image"],
    "context-sendimage": ["image"],
    "context-sep-setbackground": ["image"],
    "context-setDesktopBackground": ["image"],
    "context-undo": ["editable"],
    "context-redo": ["editable"],
    "context-sep-redo": ["editable"],
    "context-cut": ["editable"],
    "context-copy": ["editable", "selection"],
    "context-paste": ["editable"],
    "context-delete": ["editable"],
    "spell-suggestions-separator": ["editable"],
    "spell-no-suggestions": ["editable"],
    "spell-add-to-dictionary": ["editable"],
    "spell-undo-add-to-dictionary": ["editable"],
    "spell-separator": ["editable"],
    "spell-check-enabled": ["editable"],
    "spell-add-dictionaries-main": ["editable"],
    "spell-dictionaries": ["editable"],
    "spell-add-dictionaries": ["editable"],
    "fill-login": ["editable"],
    "fill-login-generated-password": ["editable"],
    "use-relay-mask": ["editable"],
    "manage-saved-logins": ["editable"],
    "passwordmgr-items-separator": ["editable"],
    "context-reveal-password": ["editable"],
    "context-copy-link-to-highlight": ["selection"],
    "context-copy-clean-link-to-highlight": ["selection"],
}

NAV_IDS = {
    "context-back",
    "context-forward",
    "context-reload",
    "context-stop",
    "context-bookmarkpage",
}

# ---------------------------------------------------------------------------
# Tab context menu (#tabContextMenu) and the empty tab strip menu
# (#toolbar-context-menu as shown when right-clicking the vertical tabs strip).
#
# Which preview scenarios show each top-level item mirrors
# TabContextMenu.updateContextMenu() in tabbrowser/tab-context-menu.js for the
# default prefs (classic layout, vertical tabs, no tab groups, no sync, tab
# notes off, content sharing off, container tabs + split view + unload on).
# Scenarios: "tab" (one tab), "tab-multi" (multiple tabs selected),
# "tab-all" (everything, including runtime/pref-gated items and submenu pages).
# ---------------------------------------------------------------------------

TAB_SCENARIOS = [
    {"id": "tab", "label": "Single tab"},
    {"id": "tab-multi", "label": "Multiple tabs"},
    {"id": "tab-all", "label": "All items", "all": True},
]

TAB_CONTEXTS = {
    "context_openANewTab": ["tab", "tab-multi"],
    "context_moveTabToNewGroup": ["tab", "tab-multi"],
    "context_moveTabToSplitView": ["tab", "tab-multi"],
    "context_openAndOrganizeSeparator": ["tab", "tab-multi"],
    "context_reloadTab": ["tab"],
    "context_reloadSelectedTabs": ["tab-multi"],
    "context_toggleMuteTab": ["tab"],
    "context_toggleMuteSelectedTabs": ["tab-multi"],
    "context_pinTab": ["tab"],
    "context_pinSelectedTabs": ["tab-multi"],
    "context_unloadTab": ["tab", "tab-multi"],
    "context_duplicateTab": ["tab"],
    "context_duplicateTabs": ["tab-multi"],
    "context_tabStateSeparator": ["tab", "tab-multi"],
    "context_bookmarkSelectedTabs": ["tab-multi"],
    "context_bookmarkTab": ["tab"],
    "context_moveTabOptions": ["tab", "tab-multi"],
    "context_reopenInContainer": ["tab", "tab-multi"],
    "context_selectAllTabs": ["tab", "tab-multi"],
    "context_tabToolsSeparator": ["tab", "tab-multi"],
    "context_closeTab": ["tab", "tab-multi"],
    "context_closeDuplicateTabs": ["tab", "tab-multi"],
    "context_closeTabOptions": ["tab", "tab-multi"],
    "context_undoCloseTab": ["tab", "tab-multi"],
}

# Labels that TabContextMenu sets at runtime instead of static markup
# (vertical-tabs wording + classic layout wording).
TAB_L10N_OVERRIDES = {
    "context_openANewTab": "tab-context-new-tab-open-vertical",
    "context_toggleMuteTab": "tabbrowser-context-mute-tab",
    "context_toggleMuteSelectedTabs": "tabbrowser-context-mute-selected-tabs",
    "context_moveTabToSplitView": "tab-context-add-split-view",
    "context_moveTabToGroup": "tab-context-move-tab-to-group",
    "context_closeTabsToTheStart": "close-tabs-to-the-start-vertical",
    "context_closeTabsToTheEnd": "close-tabs-to-the-end-vertical",
    "context_askChat": None,  # built dynamically by GenAI; manual label below
    "context_askChatSummarize": None,
}
TAB_L10N_MULTI_OVERRIDES = {
    "context_moveTabToSplitView": "tab-context-open-in-split-view",
}
# Items whose label changes with the number of selected tabs.
TAB_MULTI_COUNT_IDS = {
    "context_closeTab",
    "context_moveTabOptions",
    "context_moveTabToNewGroup",
    "context_moveTabToGroup",
    "context_unloadTab",
}

# The vertical tab strip's empty-area menu is #toolbar-context-menu with only
# the tabbar-context items + sidebar customization items visible.
TOOLBAR_SCENARIOS = [
    {"id": "tabstrip", "label": "Empty tab strip (single tab)"},
    {"id": "tabstrip-multi", "label": "Empty tab strip (multiple tabs)"},
]

TOOLBAR_STRIP_CONTEXTS = {
    "toolbar-context-openANewTab": ["tabstrip", "tabstrip-multi"],
    "toolbarNavigatorItemsMenuSeparator": ["tabstrip", "tabstrip-multi"],
    "toolbar-context-reloadSelectedTab": ["tabstrip"],
    "toolbar-context-reloadSelectedTabs": ["tabstrip-multi"],
    "toolbar-context-bookmarkSelectedTab": ["tabstrip"],
    "toolbar-context-bookmarkSelectedTabs": ["tabstrip-multi"],
    "toolbar-context-selectAllTabs": ["tabstrip", "tabstrip-multi"],
    "toolbar-context-undoCloseTab": ["tabstrip", "tabstrip-multi"],
    "tabbarItemsMenuSeparator": ["tabstrip", "tabstrip-multi"],
    "toolbar-context-customize-sidebar": ["tabstrip", "tabstrip-multi"],
    "toolbar-context-toggle-vertical-tabs": ["tabstrip", "tabstrip-multi"],
}

TOOLBAR_L10N_OVERRIDES = {
    "toolbar-context-toggle-vertical-tabs": "toolbar-context-turn-off-vertical-tabs",
}

# Extra runtime-created items that live in one of the managed menus and can be
# targeted by a CSS selector instead of an id (inserted in document order
# relative to the given node id).
EXTRA_NODES = {
    "tabContextMenu": [
        {
            "after": "context_moveTabOptions",
            "node": {
                "type": "menu",
                "id": "context_shareTab",
                "selector": ".share-tab-url-item",
                "label": "Share",
                "contexts": ["tab", "tab-multi"],
                "dynamic": True,
            },
        }
    ]
}

# Default FTL arguments used when resolving labels (single selection).
DEFAULT_FTL_ARGS = {
    "tabCount": 1,
    "splitViewCount": 1,
    "groupCount": 1,
    "containerName": "Container",
    "profileName": "Profile",
}
MULTI_FTL_ARGS = {**DEFAULT_FTL_ARGS, "tabCount": 2}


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
                # Attribute definitions sit at 4-space indentation; deeper
                # indented lines (e.g. a multiline attribute value) are
                # continuations of the current value/attribute instead.
                if m and not line.startswith("        "):
                    mode = m.group(1)
                    cur["attrs"][mode] = m.group(2).strip()
                elif line.startswith("    ") and mode == "value":
                    cur["value"] = (cur["value"] + " " + stripped).strip()
                elif line.startswith("    ") and mode:
                    cur["attrs"][mode] = (cur["attrs"][mode] + " " + stripped).strip()
    return entries


MANUAL_TERMS = {
    "-brand-short-name": "Firefox",
    "-relay-brand-short-name": "Firefox Relay",
}


def _eval_placeable(inner, args):
    text = inner.strip()
    if "->" in text:
        head, body = text.split("->", 1)
        var = head.strip().lstrip("$").strip()
        wanted = str(args.get(var, ""))
        tokens = list(re.finditer(r"(\*?)\[([A-Za-z0-9_-]+)\]", body))
        chosen = None
        fallback = None
        for idx, match in enumerate(tokens):
            start = match.end()
            end = tokens[idx + 1].start() if idx + 1 < len(tokens) else len(body)
            variant = body[start:end].strip()
            token = match.group(2)
            is_default = match.group(1) == "*" or token == "*"
            if is_default:
                fallback = variant
            elif token == wanted and chosen is None:
                chosen = variant
        return _resolve_ftl(chosen if chosen is not None else (fallback or ""), args)
    if text.startswith("$"):
        return str(args.get(text[1:].strip(), ""))
    return MANUAL_TERMS.get(text, "")


def _resolve_ftl(text, args):
    if not text:
        return ""
    out = []
    i = 0
    while i < len(text):
        ch = text[i]
        if ch != "{":
            out.append(ch)
            i += 1
            continue
        depth = 0
        j = i
        while j < len(text):
            if text[j] == "{":
                depth += 1
            elif text[j] == "}":
                depth -= 1
                if depth == 0:
                    break
            j += 1
        if j >= len(text):
            out.append(text[i:])
            break
        out.append(_eval_placeable(text[i + 1 : j], args))
        i = j + 1
    return "".join(out).strip()


def ftl_label(l10n_id, entries, args=DEFAULT_FTL_ARGS):
    if not l10n_id:
        return ""
    entry = entries.get(l10n_id)
    if not entry:
        return ""
    raw = entry["attrs"].get("label") or entry["attrs"].get("aria-label") or entry["value"] or ""
    label = _resolve_ftl(raw, args)
    return re.sub(r"\{[^}]*\}", "", label).strip()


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
    # Explicit rules win: context-stop swaps with Reload depending on load
    # state, so on an idle page only Reload shows and Stop stays in "All items".
    if node_id in CONTEXT_RULES:
        return CONTEXT_RULES[node_id]
    # The navigation group (and Bookmark Page) only shows on a plain page.
    if node_id == "context-navigation" or node_id in NAV_IDS:
        return ["page"]
    return CONTEXT_RULES.get(node_id, ["all"])


def get_label(el, entries):
    attrs = el.attrib
    node_id = attrs.get("id", "")
    if node_id in MANUAL_LABELS_PRIORITY:
        return MANUAL_LABELS[node_id]
    l10n_id = attrs.get("data-l10n-id") or attrs.get("data-lazy-l10n-id")
    label = ftl_label(l10n_id, entries)
    if not label:
        label = MANUAL_LABELS.get(node_id, l10n_id or "")
    return label


def tab_contexts(node_id):
    return TAB_CONTEXTS.get(node_id, ["tab-all"])


def tab_label(el, entries, multi=False):
    attrs = el.attrib
    node_id = attrs.get("id", "")
    if node_id == "context_askChat":
        return "Ask an AI Chatbot"
    if node_id == "context_askChatSummarize":
        return "Summarize Page"
    if node_id == "context_createAITab":
        return "New AI Tab"
    if multi and node_id in TAB_L10N_MULTI_OVERRIDES:
        l10n_id = TAB_L10N_MULTI_OVERRIDES[node_id]
    elif node_id in TAB_L10N_OVERRIDES and TAB_L10N_OVERRIDES[node_id]:
        l10n_id = TAB_L10N_OVERRIDES[node_id]
    else:
        l10n_id = attrs.get("data-l10n-id") or attrs.get("data-lazy-l10n-id") or ""
    args = MULTI_FTL_ARGS if (multi and node_id in TAB_MULTI_COUNT_IDS) else DEFAULT_FTL_ARGS
    label = ftl_label(l10n_id, entries, args)
    if not label:
        label = MANUAL_LABELS.get(node_id, l10n_id or "")
    return label


def tab_label_multi(el, entries):
    single = tab_label(el, entries, False)
    multi = tab_label(el, entries, True)
    return multi if multi and multi != single else ""


def strip_label(el, entries):
    node_id = el.attrib.get("id", "")
    l10n_id = TOOLBAR_L10N_OVERRIDES.get(node_id) or el.attrib.get("data-l10n-id") or el.attrib.get("data-lazy-l10n-id") or ""
    label = ftl_label(l10n_id, entries)
    if not label:
        label = MANUAL_LABELS.get(node_id, l10n_id or "")
    return label


def convert(el, entries, options=None):
    options = options or {}
    contexts_fn = options.get("contexts", contexts_for)
    label_fn = options.get("label") or (lambda e, multi=False: get_label(e, entries))
    multi_fn = options.get("multi_label")

    tag = el.tag.split("}")[-1]
    if tag == "script" or tag not in ("menuitem", "menu", "menuseparator", "menugroup"):
        return None
    attrs = el.attrib
    node_id = attrs.get("id") or None

    if tag == "menuseparator":
        return {"type": "separator", "id": node_id, "contexts": contexts_fn(node_id)}

    if tag == "menugroup":
        children = [c for c in (convert(ch, entries, options) for ch in list(el)) if c]
        return {"type": "group", "id": node_id, "contexts": contexts_fn(node_id), "children": children}

    node = {
        "type": "menu" if tag == "menu" else "item",
        "id": node_id,
        "label": label_fn(el, False),
        "contexts": contexts_fn(node_id),
    }
    if multi_fn:
        multi = multi_fn(el)
        if multi:
            node["labelMulti"] = multi
    if attrs.get("type") in ("checkbox", "radio"):
        node["kind"] = attrs["type"]
    cls = attrs.get("class", "")
    if "menuitem-iconic" in cls or "menu-iconic" in cls:
        node["iconic"] = True
    if node_id in NAV_IDS:
        node["builtinIcon"] = node_id.replace("context-", "")
    if node_id in BADGE_RULES:
        node["badge"] = BADGE_RULES[node_id]
    children = []
    for ch in list(el):
        ch_tag = ch.tag.split("}")[-1]
        if ch_tag == "menupopup":
            for sub in list(ch):
                converted = convert(sub, entries, options)
                if converted:
                    children.append(converted)
        else:
            converted = convert(ch, entries, options)
            if converted:
                children.append(converted)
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
    ftl_texts = []
    for archive, prefix in (
        (browser_archive, "localization/en-US/browser/"),
        (toolkit_archive, "localization/en-US/toolkit/global/"),
    ):
        names = archive.namelist() if isinstance(archive, zipfile.ZipFile) else archive.names()
        for name in sorted(names):
            if name.startswith(prefix) and name.endswith(".ftl"):
                ftl_texts.append(read_zip_text(archive, name))
    entries = parse_ftl(ftl_texts)

    root = ET.fromstring(xhtml_text)

    def popup_children(popup_id):
        popup = root.find(f'.//*[@id="{popup_id}"]')
        if popup is None:
            sys.exit(f"{popup_id} not found in browser.xhtml")
        return list(popup)

    page_nodes = [c for c in (convert(ch, entries) for ch in popup_children("contentAreaContextMenu")) if c]
    fill_missing_labels(page_nodes)

    tab_options = {
        "contexts": tab_contexts,
        "label": lambda el, multi=False: tab_label(el, entries, multi),
        "multi_label": lambda el: tab_label_multi(el, entries),
    }
    tab_nodes = [c for c in (convert(ch, entries, tab_options) for ch in popup_children("tabContextMenu")) if c]
    for extra in EXTRA_NODES.get("tabContextMenu", []):
        anchor = extra["after"]
        index = next((i + 1 for i, n in enumerate(tab_nodes) if n.get("id") == anchor), len(tab_nodes))
        tab_nodes.insert(index, extra["node"])
    fill_missing_labels(tab_nodes)

    strip_options = {
        "contexts": lambda node_id: TOOLBAR_STRIP_CONTEXTS.get(node_id, ["tabstrip"]),
        "label": lambda el, multi=False: strip_label(el, entries),
    }
    strip_nodes = [
        c
        for c in (
            convert(ch, entries, strip_options)
            for ch in popup_children("toolbar-context-menu")
            if ch.attrib.get("id") in TOOLBAR_STRIP_CONTEXTS
        )
        if c
    ]
    fill_missing_labels(strip_nodes)

    page_scenarios = [
        {"id": "page", "label": "Page"},
        {"id": "link", "label": "Link"},
        {"id": "image", "label": "Image"},
        {"id": "video", "label": "Video / Audio"},
        {"id": "selection", "label": "Text selection"},
        {"id": "editable", "label": "Text input"},
        {"id": "all", "label": "All items", "all": True},
    ]
    menus = [
        {
            "id": "page",
            "label": "Page context menu",
            "rootId": "contentAreaContextMenu",
            "selector": "#contentAreaContextMenu",
            "scenarios": page_scenarios,
            "nodes": page_nodes,
        },
        {
            "id": "tab",
            "label": "Tab context menu",
            "rootId": "tabContextMenu",
            "selector": "#tabContextMenu",
            "scenarios": TAB_SCENARIOS,
            "nodes": tab_nodes,
        },
        {
            "id": "tabstrip",
            "label": "Tab strip menu",
            "rootId": "toolbar-context-menu",
            "selector": "#toolbar-context-menu",
            "scenarios": TOOLBAR_SCENARIOS,
            "nodes": strip_nodes,
        },
    ]

    version = detect_version(firefox_dir)
    output = args.output or Path(__file__).resolve().parent.parent / "src" / "data" / "menu.js"
    scenarios = []
    for menu in menus:
        for sc in menu["scenarios"]:
            flat = {"id": sc["id"], "label": sc["label"], "menu": menu["id"]}
            if sc.get("all"):
                flat["all"] = True
            scenarios.append(flat)
    data = {"firefox": version, "menus": menus, "scenarios": scenarios}

    js = (
        f"// Generated from Firefox {version} browser.xhtml + en-US FTL strings.\n"
        "// Regenerate with: python scripts/extract-menu-data.py\n"
        "export const MENU_DATA = " + json.dumps(data, ensure_ascii=False, indent=2) + ";\n"
    )
    output.parent.mkdir(parents=True, exist_ok=True)
    output.write_text(js, encoding="utf-8", newline="\n")
    summary = ", ".join(f"{m['label']}: {len(m['nodes'])}" for m in menus)
    print(f"Wrote {output} (Firefox {version}; {summary} top-level nodes)")


if __name__ == "__main__":
    main()
