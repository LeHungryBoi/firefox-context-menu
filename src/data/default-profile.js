/* Personal default configuration, imported by state.js as the editor's
   initial state — "Reset changes" also restores this. Same shape as the
   `state` object in an Export JSON file, so an exported file can be
   pasted in here to make it the new default. */

// Preset "Link" icon (see PRESETS in icons.js).
const LINK_ICON =
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="context-fill" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 9.5 9.5 6.5"/><path d="M5.2 7.2 3.9 8.5a2.4 2.4 0 0 0 3.4 3.4l1.3-1.3M10.8 8.8l1.3-1.3a2.4 2.4 0 0 0-3.4-3.4L7.4 5.4"/></svg>`;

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
    "context-openlinkintab": LINK_ICON, // Open Link in New Tab
    "context-openlink": LINK_ICON, // Open Link in New Window
    "context-openlinkprivate": LINK_ICON, // Open Link in New Private Window
    "context-openlinkinusercontext-menu": LINK_ICON, // Open Link in New Container Tab
    "context-openlinkinsplitview": LINK_ICON, // Open Link in Split View
  },
  sepLabels: {},
  sepStyle: { gap: 8, thickness: 1, paddingBlock: null, fontSize: 10, uppercase: true },
};
