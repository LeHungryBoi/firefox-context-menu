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

    // Tab context menu (#tabContextMenu)
    "context_openANewTab": P("plus"), // New Tab Below
    "context_moveTabToNewGroup": P("tab-group"), // Add Tab(s) to New Group
    "context_moveSplitViewToNewGroup": P("tab-group"), // Add Split View(s) to New Group
    "context_moveTabToGroup": P("tab-group"), // Add Tab(s) to Group
    "context_addTabToGroup": P("tab-group"), // Add to Group
    "context_moveTabToSplitView": P("split-view"), // Add Split View / Open in Split View
    "context_separateSplitView": P("split-view"), // Separate Split View
    "context_reloadTab": P("reload"), // Reload Tab
    "context_reloadSelectedTabs": P("reload"), // Reload Tabs
    "context_playTab": P("play"), // Play Tab
    "context_playSelectedTabs": P("play"), // Play Tabs
    "context_toggleMuteTab": P("volume-x"), // Mute / Unmute Tab
    "context_toggleMuteSelectedTabs": P("volume-x"), // Mute / Unmute Tabs
    "context_pinTab": P("pin"), // Pin Tab
    "context_pinSelectedTabs": P("pin"), // Pin Tabs
    "context_unpinTab": P("pin"), // Unpin Tab
    "context_unpinSelectedTabs": P("pin"), // Unpin Tabs
    "context_unloadTab": P("save"), // Unload Tab
    "context_duplicateTab": P("copy"), // Duplicate Tab
    "context_duplicateTabs": P("copy"), // Duplicate Tabs
    "context_bookmarkTab": P("bookmark"), // Bookmark Tab…
    "context_bookmarkSelectedTabs": P("bookmark"), // Bookmark Tabs…
    "context_moveTabOptions": P("move"), // Move Tab / Move Tabs
    "context_shareTab": P("share"), // Share
    "context_reopenInContainer": P("container"), // Open in New Container Tab
    "context_selectAllTabs": P("select-all"), // Select All Tabs
    "context_shareSelectedTabs": P("share"), // Create Shareable Link
    "context_closeTab": P("close"), // Close Tab
    "context_closeDuplicateTabs": P("trash"), // Close Duplicate Tabs
    "context_closeTabOptions": P("close"), // Close Multiple Tabs
    "context_closeTabsToTheStart": P("close"), // Close Tabs Above
    "context_closeTabsToTheEnd": P("close"), // Close Tabs Below
    "context_closeOtherTabs": P("trash"), // Close Other Tabs
    "context_undoCloseTab": P("undo"), // Reopen Closed Tab

    // Tab strip menu (#toolbar-context-menu, empty vertical-tabs sidebar)
    "toolbar-context-openANewTab": P("plus"), // New Tab
    "toolbar-context-reloadSelectedTab": P("reload"), // Reload Selected Tab
    "toolbar-context-reloadSelectedTabs": P("reload"), // Reload Selected Tabs
    "toolbar-context-bookmarkSelectedTab": P("bookmark"), // Bookmark Selected Tab…
    "toolbar-context-bookmarkSelectedTabs": P("bookmark"), // Bookmark Selected Tabs…
    "toolbar-context-selectAllTabs": P("select-all"), // Select All Tabs
    "toolbar-context-undoCloseTab": P("undo"), // Reopen Closed Tab
    "toolbar-context-customize-sidebar": P("sidebar"), // Customize Sidebar
    "toolbar-context-toggle-vertical-tabs": P("tabs"), // Turn off Vertical Tabs
  },
  sepLabels: {},
  sepStyle: { gap: 8, thickness: 1, paddingBlock: null, fontSize: 10, uppercase: true },
};
