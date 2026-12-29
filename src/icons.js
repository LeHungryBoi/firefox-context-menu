/* Built-in preset vector icons and the preview icons for the navigation row.
   All use context-fill so they follow Firefox's menu text color. */

export const PRESETS = [
  {
    id: "copy",
    name: "Copy",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="context-fill" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="5.5" y="5.5" width="8" height="8" rx="1.5"/><path d="M10.5 5.5v-2A1.5 1.5 0 0 0 9 2H4a1.5 1.5 0 0 0-1.5 1.5V9A1.5 1.5 0 0 0 4 10.5h1.5"/></svg>`,
  },
  {
    id: "save",
    name: "Save / Download",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="context-fill" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M8 2.25v7.5M4.75 6.75 8 10l3.25-3.25M2.5 11.5v1A1.5 1.5 0 0 0 4 14h8a1.5 1.5 0 0 0 1.5-1.5v-1"/></svg>`,
  },
  {
    id: "screenshot",
    name: "Screenshot",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="context-fill" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="2.25" y="4.5" width="11.5" height="8.75" rx="1.6"/><circle cx="8" cy="8.75" r="2.3"/><path d="M5.75 4.5 6.5 3h3l.75 1.5"/></svg>`,
  },
  {
    id: "code",
    name: "Code",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="context-fill" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 4.5 2.5 8l3 3.5M10.5 4.5l3 3.5-3 3.5M9.25 2.75 6.75 13.25"/></svg>`,
  },
  {
    id: "search",
    name: "Search",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="context-fill" stroke-width="1.6" stroke-linecap="round"><circle cx="6.75" cy="6.75" r="4.25"/><path d="m10 10 3.75 3.75"/></svg>`,
  },
  {
    id: "link",
    name: "Link",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="context-fill" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 9.5 9.5 6.5"/><path d="M5.2 7.2 3.9 8.5a2.4 2.4 0 0 0 3.4 3.4l1.3-1.3M10.8 8.8l1.3-1.3a2.4 2.4 0 0 0-3.4-3.4L7.4 5.4"/></svg>`,
  },
  {
    id: "star",
    name: "Star",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="context-fill" stroke-width="1.4" stroke-linejoin="round"><path d="M8 1.8 9.9 5.7l4.3.6-3.1 3 .7 4.3L8 11.6l-3.8 2 .7-4.3-3.1-3 4.3-.6z"/></svg>`,
  },
  {
    id: "trash",
    name: "Delete",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="context-fill" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 4.5h11M6 4.5V2.8h4v1.7M4 4.5l.7 9h6.6l.7-9M6.7 7v4M9.3 7v4"/></svg>`,
  },
  {
    id: "paste",
    name: "Paste",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="context-fill" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="3.5" y="3" width="9" height="11.5" rx="1.5"/><rect x="5.5" y="1.5" width="5" height="3" rx="1"/><path d="M6 8.5h4M6 11h4"/></svg>`,
  },
  {
    id: "cut",
    name: "Cut",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="context-fill" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="4.6" cy="4.6" r="1.9"/><circle cx="4.6" cy="11.4" r="1.9"/><path d="M6.3 5.9 13.5 12.8M6.3 10.1 13.5 3.2"/></svg>`,
  },
  {
    id: "undo",
    name: "Undo",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="context-fill" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3.5 7.5h6.5a3.5 3.5 0 0 1 0 7H7"/><path d="m6.5 4.5-3 3 3 3"/></svg>`,
  },
  {
    id: "redo",
    name: "Redo",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="context-fill" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12.5 7.5H6a3.5 3.5 0 0 0 0 7h3"/><path d="m9.5 4.5 3 3-3 3"/></svg>`,
  },
  {
    id: "print",
    name: "Print",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="context-fill" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 5.5V2.5h7v3"/><rect x="2.5" y="5.5" width="11" height="5.5" rx="1.5"/><path d="M4.5 9.5v4h7v-4"/></svg>`,
  },
  {
    id: "translate",
    name: "Translate",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="context-fill" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 12.5 5.75 3.5l3.25 9"/><path d="M3.75 9h4"/><path d="M9.5 4.5H14"/><path d="M11.75 4.5V12"/></svg>`,
  },
  {
    id: "bookmark",
    name: "Bookmark",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="context-fill" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 2.5h6A1.5 1.5 0 0 1 12.5 4v9.5L8 10.75 3.5 13.5V4A1.5 1.5 0 0 1 5 2.5z"/></svg>`,
  },
  {
    id: "image",
    name: "Image",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="context-fill" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="3" width="11" height="10" rx="1.5"/><circle cx="6" cy="6.5" r="1.1"/><path d="M3.5 11.5 6 9l2 1.75L10.5 8l2.5 3"/></svg>`,
  },
  {
    id: "video",
    name: "Video",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="context-fill" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="3" width="11" height="10" rx="1.5"/><path d="M6.5 5.5v5l4-2.5z"/></svg>`,
  },
  {
    id: "play",
    name: "Play",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="context-fill" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5.5 3.5v9L12.5 8z"/></svg>`,
  },
  {
    id: "pause",
    name: "Pause",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="context-fill" stroke-width="2" stroke-linecap="round"><path d="M5.5 3.5v9M10.5 3.5v9"/></svg>`,
  },
  {
    id: "volume",
    name: "Volume",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="context-fill" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6.5v3h2.5L8.5 12.5v-9L5.5 6.5H3z"/><path d="M11 6a3 3 0 0 1 0 4"/></svg>`,
  },
  {
    id: "volume-x",
    name: "Muted",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="context-fill" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6.5v3h2.5L8.5 12.5v-9L5.5 6.5H3z"/><path d="m10.75 6.5 3.5 3.5M14.25 6.5l-3.5 3.5"/></svg>`,
  },
  {
    id: "fullscreen",
    name: "Fullscreen",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="context-fill" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M6 2.5H4A1.5 1.5 0 0 0 2.5 4v2M10 2.5h2A1.5 1.5 0 0 1 13.5 4v2M13.5 10v2a1.5 1.5 0 0 1-1.5 1.5h-2M6 13.5H4A1.5 1.5 0 0 1 2.5 12v-2"/></svg>`,
  },
  {
    id: "plus",
    name: "Add / New",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="context-fill" stroke-width="1.6" stroke-linecap="round"><path d="M8 3v10M3 8h10"/></svg>`,
  },
  {
    id: "close",
    name: "Close",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="context-fill" stroke-width="1.6" stroke-linecap="round"><path d="M3.5 3.5l9 9M12.5 3.5l-9 9"/></svg>`,
  },
  {
    id: "pin",
    name: "Pin",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="context-fill" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 2.5 13.5 6.5 11 7l-3 3 .5 2.5-1 1-3.2-3.2L2 13.5l3.2-3.2L2 8l1-1 2.5.5 3-3z"/></svg>`,
  },
  {
    id: "reload",
    name: "Reload",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="context-fill" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M13 8a5 5 0 1 1-1.5-3.6"/><path d="M13 2.5V5h-2.5"/></svg>`,
  },
  {
    id: "share",
    name: "Share",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="context-fill" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="3.5" r="1.75"/><circle cx="4" cy="8" r="1.75"/><circle cx="12" cy="12.5" r="1.75"/><path d="m5.6 7.1 4.8-2.7M5.6 8.9l4.8 2.7"/></svg>`,
  },
  {
    id: "tab-group",
    name: "Tab Group",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="context-fill" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4.2A1.2 1.2 0 0 1 3.2 3h3L7.5 4.5h5.3A1.2 1.2 0 0 1 14 5.7v6.1a1.2 1.2 0 0 1-1.2 1.2H3.2A1.2 1.2 0 0 1 2 11.8z"/><path d="M8 7v3.2M6.4 8.6h3.2"/></svg>`,
  },
  {
    id: "split-view",
    name: "Split View",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="context-fill" stroke-width="1.4" stroke-linejoin="round"><rect x="2" y="3" width="5" height="10" rx="1.2"/><rect x="9" y="3" width="5" height="10" rx="1.2"/></svg>`,
  },
  {
    id: "move",
    name: "Move",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="context-fill" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 8h11M5 5.5 2.5 8 5 10.5M11 5.5 13.5 8 11 10.5"/></svg>`,
  },
  {
    id: "container",
    name: "Container",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="context-fill" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M8 1.8 13.5 4.8v6.4L8 14.2 2.5 11.2V4.8z"/><path d="M2.5 4.8 8 7.8l5.5-3M8 7.8v6.4"/></svg>`,
  },
  {
    id: "select-all",
    name: "Select All",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="context-fill" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="2.5" width="11" height="11" rx="2"/><path d="m5.2 8.2 2 2 3.8-4.2"/></svg>`,
  },
  {
    id: "sidebar",
    name: "Sidebar",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="context-fill" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2.5" width="12" height="11" rx="1.6"/><path d="M6.25 2.5v11"/></svg>`,
  },
  {
    id: "tabs",
    name: "Tabs",
    svg: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16" fill="none" stroke="context-fill" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="12" height="10" rx="1.5"/><path d="M6.5 3v3.5H2"/></svg>`,
  },
];

export const NAV_ICONS = {
  back: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M10 3 5 8l5 5"/></svg>`,
  forward: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M6 3l5 5-5 5"/></svg>`,
  reload: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M13 8a5 5 0 1 1-1.5-3.6"/><path d="M13 2.5V5h-2.5"/></svg>`,
  stop: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4.2 4.2l7.6 7.6M11.8 4.2l-7.6 7.6"/></svg>`,
  bookmarkpage: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round"><path d="M8 2.2l1.8 3.7 4 .6-2.9 2.8.7 4-3.6-1.9-3.6 1.9.7-4L2.2 6.5l4-.6z"/></svg>`,
};
