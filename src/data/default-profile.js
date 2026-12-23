/* Personal default configuration, imported by state.js as the editor's
   initial state — "Reset changes" also restores this. Same shape as the
   `state` object in an Export JSON file, so an exported file can be
   pasted in here to make it the new default. */

import { PRESETS } from "../icons.js";

/* Reuse a preset icon by id (see PRESETS in icons.js). */
const P = (id) => PRESETS.find((preset) => preset.id === id).svg;

export const DEFAULT_PROFILE = {
  scenario: "page",
  hidden: {
    // Page context
    "context-ask-chat": true, // Ask an AI Chatbot
    "context-selectall": true, // Select All
    "context-viewsource": true, // View Page Source
    "context-inspect-a11y": true, // Inspect Accessibility Properties
    "context-inspect": true, // Inspect
    // Source items in the other contexts ("inspect sources from all the stuff")
    "context-viewpartialsource-selection": true, // View Selection Source
    // Email / media / DRM options
    "context-sendimage": true, // Email Image…
    "context-sendvideo": true, // Email Video…
    "context-sendaudio": true, // Email Audio…
    "context-media-eme-learnmore": true, // Learn more about DRM…
  },
  icons: {
    // Link context: "Open Link in …" items get the Link icon.
    "context-openlinkintab": P("link"), // Open Link in New Tab
    "context-openlink": P("link"), // Open Link in New Window
    "context-openlinkprivate": P("link"), // Open Link in New Private Window
    "context-openlinkinusercontext-menu": P("link"), // Open Link in New Container Tab
    "context-openlinkinsplitview": P("link"), // Open Link in Split View

    // Editing commons (selection + editable fields)
    "context-copy": P("copy"), // Copy
    "context-cut": P("cut"), // Cut
    "context-paste": P("paste"), // Paste
    "context-undo": P("undo"), // Undo
    "context-redo": P("redo"), // Redo
    "context-delete": P("trash"), // Delete

    // Save family
    "context-savepage": P("save"), // Save Page As…
    "context-savelink": P("save"), // Save Link As…
    "context-saveimage": P("save"), // Save Image As…
    "context-savevideo": P("save"), // Save Video As…
    "context-saveaudio": P("save"), // Save Audio As…

    // Screenshot family
    "context-take-screenshot": P("screenshot"), // Take Screenshot
    "context-video-saveimage": P("screenshot"), // Take Snapshot…

    // Copy-a-link variants
    "context-copylink": P("link"), // Copy Link
    "context-copy-link-to-highlight": P("link"), // Copy Link to Highlight
    "context-copy-clean-link-to-highlight": P("link"), // Copy Clean Link to Highlight
    "context-copyvideourl": P("link"), // Copy Video Link
    "context-copyaudiourl": P("link"), // Copy Audio Link
    "context-bookmarklink": P("bookmark"), // Bookmark Link…

    // Open / view media
    "context-viewimage": P("image"), // Open Image in New Tab
    "context-viewvideo": P("video"), // Open Video in New Tab
    "context-copyimage": P("copy"), // Copy Image

    // Search / translate / print
    "context-searchselect": P("search"), // Search Google for “…”
    "context-translate-selection": P("translate"), // Translate Selection…
    "context-print-selection": P("print"), // Print Selection…

    // Media playback (loop / PiP are checkbox items — CSS skips their icons)
    "context-media-play": P("play"), // Play
    "context-media-pause": P("pause"), // Pause
    "context-media-mute": P("volume-x"), // Mute
    "context-media-unmute": P("volume"), // Unmute
    "context-video-fullscreen": P("fullscreen"), // Full Screen
  },
  sepLabels: {},
  sepStyle: { gap: 8, thickness: 1, paddingBlock: null, fontSize: 10, uppercase: true },
};
