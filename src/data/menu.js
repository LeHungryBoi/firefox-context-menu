// Generated from Firefox 162.0.2 browser.xhtml + en-US FTL strings.
// Regenerate with: python scripts/extract-menu-data.py
export const MENU_DATA = {
  "firefox": "162.0.2",
  "scenarios": [
    {
      "id": "page",
      "label": "Page"
    },
    {
      "id": "link",
      "label": "Link"
    },
    {
      "id": "image",
      "label": "Image"
    },
    {
      "id": "video",
      "label": "Video / Audio"
    },
    {
      "id": "selection",
      "label": "Text selection"
    },
    {
      "id": "editable",
      "label": "Text input"
    },
    {
      "id": "all",
      "label": "All items"
    }
  ],
  "nodes": [
    {
      "type": "group",
      "id": "context-navigation",
      "contexts": [
        "page",
        "link",
        "image",
        "video",
        "selection",
        "editable"
      ],
      "children": [
        {
          "type": "item",
          "id": "context-back",
          "label": "Back",
          "contexts": [
            "page",
            "link",
            "image",
            "video",
            "selection",
            "editable"
          ],
          "iconic": true,
          "builtinIcon": "back"
        },
        {
          "type": "item",
          "id": "context-forward",
          "label": "Forward",
          "contexts": [
            "page",
            "link",
            "image",
            "video",
            "selection",
            "editable"
          ],
          "iconic": true,
          "builtinIcon": "forward"
        },
        {
          "type": "item",
          "id": "context-reload",
          "label": "Reload",
          "contexts": [
            "page",
            "link",
            "image",
            "video",
            "selection",
            "editable"
          ],
          "iconic": true,
          "builtinIcon": "reload"
        },
        {
          "type": "item",
          "id": "context-stop",
          "label": "Stop",
          "contexts": [
            "page",
            "link",
            "image",
            "video",
            "selection",
            "editable"
          ],
          "iconic": true,
          "builtinIcon": "stop"
        },
        {
          "type": "item",
          "id": "context-bookmarkpage",
          "label": "Bookmark Page…",
          "contexts": [
            "page",
            "link",
            "image",
            "video",
            "selection",
            "editable"
          ],
          "iconic": true,
          "builtinIcon": "bookmarkpage"
        }
      ]
    },
    {
      "type": "separator",
      "id": "context-sep-navigation",
      "contexts": [
        "page",
        "link",
        "image",
        "video",
        "selection",
        "editable"
      ]
    },
    {
      "type": "item",
      "id": "context-viewsource-goToLine",
      "label": "Go to Line…",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "context-viewsource-wrapLongLines",
      "label": "Wrap Long Lines",
      "contexts": [
        "all"
      ],
      "kind": "checkbox"
    },
    {
      "type": "item",
      "id": "context-viewsource-highlightSyntax",
      "label": "Highlight Syntax",
      "contexts": [
        "all"
      ],
      "kind": "checkbox"
    },
    {
      "type": "separator",
      "id": "context-sep-viewsource-commands",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "spell-no-suggestions",
      "label": "No Spelling Suggestions",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "spell-add-to-dictionary",
      "label": "Add to Dictionary",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "spell-undo-add-to-dictionary",
      "label": "Undo Add To Dictionary",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "separator",
      "id": "spell-suggestions-separator",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "context-openlinkincurrent",
      "label": "Open Link",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "context-openlinkincontainertab",
      "label": "Open Link in New Container Tab",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "context-openlinkintab",
      "label": "Open Link in New Tab",
      "contexts": [
        "link"
      ]
    },
    {
      "type": "item",
      "id": "context-openlinkinsplitview",
      "label": "Open Link in Split View",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "menu",
      "id": "context-openlinkinusercontext-menu",
      "label": "Open Link in New Container Tab",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "context-openlink",
      "label": "Open Link in New Window",
      "contexts": [
        "link"
      ]
    },
    {
      "type": "item",
      "id": "context-openlinkprivate",
      "label": "Open Link in New Private Window",
      "contexts": [
        "link"
      ]
    },
    {
      "type": "item",
      "id": "context-openlinksmartwindow",
      "label": "Open Link in New",
      "contexts": [
        "link"
      ]
    },
    {
      "type": "item",
      "id": "context-previewlink",
      "label": "Preview Link",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "separator",
      "id": "context-sep-open",
      "contexts": [
        "link"
      ]
    },
    {
      "type": "item",
      "id": "context-bookmarklink",
      "label": "Bookmark Link…",
      "contexts": [
        "link"
      ]
    },
    {
      "type": "item",
      "id": "context-savelink",
      "label": "Save Link As…",
      "contexts": [
        "link"
      ]
    },
    {
      "type": "item",
      "id": "context-copyemail",
      "label": "Copy Email Address",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "context-copyphone",
      "label": "Copy Phone Number",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "context-copylink",
      "label": "Copy Link",
      "contexts": [
        "link"
      ]
    },
    {
      "type": "item",
      "id": "context-stripOnShareLink",
      "label": "Copy Clean Link",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "separator",
      "id": "context-sep-copylink",
      "contexts": [
        "link"
      ]
    },
    {
      "type": "menu",
      "id": "context-sendlinktodevice",
      "label": "Send Link to Device",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "separator",
      "id": "context-sep-sendlinktodevice",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "context-media-play",
      "label": "Play",
      "contexts": [
        "video"
      ]
    },
    {
      "type": "item",
      "id": "context-media-pause",
      "label": "Pause",
      "contexts": [
        "video"
      ]
    },
    {
      "type": "item",
      "id": "context-media-mute",
      "label": "Mute",
      "contexts": [
        "video"
      ]
    },
    {
      "type": "item",
      "id": "context-media-unmute",
      "label": "Unmute",
      "contexts": [
        "video"
      ]
    },
    {
      "type": "menu",
      "id": "context-media-playbackrate",
      "label": "Speed",
      "contexts": [
        "video"
      ]
    },
    {
      "type": "item",
      "id": "context-media-loop",
      "label": "Loop",
      "contexts": [
        "video"
      ],
      "kind": "checkbox"
    },
    {
      "type": "item",
      "id": "context-leave-dom-fullscreen",
      "label": "Exit Full Screen",
      "contexts": [
        "video"
      ]
    },
    {
      "type": "item",
      "id": "context-video-fullscreen",
      "label": "Full Screen",
      "contexts": [
        "video"
      ]
    },
    {
      "type": "item",
      "id": "context-media-hidecontrols",
      "label": "Hide Controls",
      "contexts": [
        "video"
      ]
    },
    {
      "type": "item",
      "id": "context-media-showcontrols",
      "label": "Show Controls",
      "contexts": [
        "video"
      ]
    },
    {
      "type": "separator",
      "id": "context-media-sep-video-commands",
      "contexts": [
        "video"
      ]
    },
    {
      "type": "item",
      "id": "context-viewvideo",
      "label": "Open Video in New Tab",
      "contexts": [
        "video"
      ]
    },
    {
      "type": "item",
      "id": "context-video-pictureinpicture",
      "label": "Watch in Picture-in-Picture",
      "contexts": [
        "video"
      ],
      "kind": "checkbox"
    },
    {
      "type": "separator",
      "id": "context-media-sep-commands",
      "contexts": [
        "image",
        "video"
      ]
    },
    {
      "type": "item",
      "id": "context-reloadimage",
      "label": "Reload Image",
      "contexts": [
        "image"
      ]
    },
    {
      "type": "item",
      "id": "context-viewimage",
      "label": "Open Image in New Tab",
      "contexts": [
        "image"
      ]
    },
    {
      "type": "item",
      "id": "context-saveimage",
      "label": "Save Image As…",
      "contexts": [
        "image"
      ]
    },
    {
      "type": "item",
      "id": "context-video-saveimage",
      "label": "Take Snapshot…",
      "contexts": [
        "video"
      ]
    },
    {
      "type": "item",
      "id": "context-savevideo",
      "label": "Save Video As…",
      "contexts": [
        "video"
      ]
    },
    {
      "type": "item",
      "id": "context-saveaudio",
      "label": "Save Audio As…",
      "contexts": [
        "video"
      ]
    },
    {
      "type": "item",
      "id": "context-copyimage-contents",
      "label": "Copy Image",
      "contexts": [
        "image"
      ]
    },
    {
      "type": "item",
      "id": "context-copyimage",
      "label": "Copy Image Link",
      "contexts": [
        "image"
      ]
    },
    {
      "type": "item",
      "id": "context-copyvideourl",
      "label": "Copy Video Link",
      "contexts": [
        "video"
      ]
    },
    {
      "type": "item",
      "id": "context-copyaudiourl",
      "label": "Copy Audio Link",
      "contexts": [
        "video"
      ]
    },
    {
      "type": "item",
      "id": "context-sendimage",
      "label": "Email Image…",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "context-sendvideo",
      "label": "Email Video…",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "context-sendaudio",
      "label": "Email Audio…",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "context-imagetext",
      "label": "Copy Text From Image",
      "contexts": [
        "image"
      ]
    },
    {
      "type": "item",
      "id": "context-viewimageinfo",
      "label": "View Image Info",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "context-viewimagedesc",
      "label": "View Description",
      "contexts": [
        "image"
      ]
    },
    {
      "type": "item",
      "id": "context-visual-search",
      "label": "Search Image",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "separator",
      "id": "context-sep-setbackground",
      "contexts": [
        "image"
      ]
    },
    {
      "type": "item",
      "id": "context-setDesktopBackground",
      "label": "Set Image as Desktop Background…",
      "contexts": [
        "image"
      ]
    },
    {
      "type": "separator",
      "id": "context-sep-sharing",
      "contexts": [
        "page",
        "link",
        "image",
        "video",
        "selection",
        "editable"
      ]
    },
    {
      "type": "item",
      "id": "context-savepage",
      "label": "Save Page As…",
      "contexts": [
        "page",
        "link",
        "image",
        "video",
        "selection",
        "editable"
      ]
    },
    {
      "type": "menu",
      "id": "fill-login",
      "label": "fill-login",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "fill-login-generated-password",
      "label": "Suggest Strong Password…",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "use-relay-mask",
      "label": "Use Firefox Relay Email Mask",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "manage-saved-logins",
      "label": "Manage Passwords",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "separator",
      "id": "passwordmgr-items-separator",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "context-undo",
      "label": "Undo",
      "contexts": [
        "editable"
      ]
    },
    {
      "type": "item",
      "id": "context-redo",
      "label": "Redo",
      "contexts": [
        "editable"
      ]
    },
    {
      "type": "separator",
      "id": "context-sep-redo",
      "contexts": [
        "editable"
      ]
    },
    {
      "type": "item",
      "id": "context-cut",
      "label": "Cut",
      "contexts": [
        "editable"
      ]
    },
    {
      "type": "item",
      "id": "context-copy",
      "label": "Copy",
      "contexts": [
        "editable",
        "selection"
      ]
    },
    {
      "type": "item",
      "id": "context-paste",
      "label": "Paste",
      "contexts": [
        "editable"
      ]
    },
    {
      "type": "item",
      "id": "context-paste-no-formatting",
      "label": "Paste Without Formatting",
      "contexts": [
        "editable"
      ]
    },
    {
      "type": "item",
      "id": "context-delete",
      "label": "Delete",
      "contexts": [
        "editable"
      ]
    },
    {
      "type": "item",
      "id": "context-selectall",
      "label": "Select All",
      "contexts": [
        "page",
        "link",
        "image",
        "video",
        "selection",
        "editable"
      ]
    },
    {
      "type": "item",
      "id": "context-pdfjs-comment-selection",
      "label": "Add Comment to Selection",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "context-pdfjs-highlight-selection",
      "label": "Highlight Selection",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "context-reveal-password",
      "label": "Reveal Password",
      "contexts": [
        "all"
      ],
      "kind": "checkbox"
    },
    {
      "type": "item",
      "id": "context-print-selection",
      "label": "Print Selection…",
      "contexts": [
        "selection"
      ]
    },
    {
      "type": "separator",
      "id": "context-sep-selectall",
      "contexts": [
        "page",
        "link",
        "image",
        "video",
        "selection",
        "editable"
      ]
    },
    {
      "type": "item",
      "id": "context-copy-link-to-highlight",
      "label": "Copy Link to Highlight",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "context-copy-clean-link-to-highlight",
      "label": "Copy Clean Link to Highlight",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "context-remove-highlight",
      "label": "Remove Highlight",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "separator",
      "id": "context-sep-highlights",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "context-pdfjs-undo",
      "label": "Undo",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "context-pdfjs-redo",
      "label": "Redo",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "separator",
      "id": "context-sep-pdfjs-redo",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "context-pdfjs-cut",
      "label": "Cut",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "context-pdfjs-copy",
      "label": "Copy",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "context-pdfjs-paste",
      "label": "Paste",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "context-pdfjs-delete",
      "label": "Delete",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "context-pdfjs-select-all",
      "label": "Select All",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "separator",
      "id": "context-sep-pdfjs-select-all",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "context-pdfjs-copy-page",
      "label": "Copy page",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "context-pdfjs-cut-page",
      "label": "Cut page",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "context-pdfjs-delete-page",
      "label": "Delete page",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "context-pdfjs-save-page",
      "label": "Save selection as…",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "separator",
      "id": "context-sep-pdfjs-save-page",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "context-take-screenshot",
      "label": "Take Screenshot",
      "contexts": [
        "page",
        "link",
        "image",
        "video",
        "selection",
        "editable"
      ]
    },
    {
      "type": "item",
      "id": "context-use-mini-window",
      "label": "Move Section to Mini Window",
      "contexts": [
        "page",
        "link",
        "image",
        "video",
        "selection",
        "editable"
      ]
    },
    {
      "type": "separator",
      "id": "context-sep-screenshots",
      "contexts": [
        "page",
        "link",
        "image",
        "video",
        "selection",
        "editable"
      ]
    },
    {
      "type": "item",
      "id": "context-add-engine",
      "label": "Add Search Engine",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "context-searchselect",
      "label": "Search Google for “selection”",
      "contexts": [
        "selection"
      ]
    },
    {
      "type": "item",
      "id": "context-searchselect-private",
      "label": "Search Google in Private Window for “selection”",
      "contexts": [
        "selection"
      ]
    },
    {
      "type": "item",
      "id": "context-translate-selection",
      "label": "Translate Selection…",
      "contexts": [
        "selection"
      ]
    },
    {
      "type": "item",
      "id": "context-turn-on-highlight-menu",
      "label": "Turn On Actions Menu",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "menu",
      "id": "context-ask-chat",
      "label": "Ask an AI Chatbot",
      "contexts": [
        "page",
        "link",
        "image",
        "video",
        "selection",
        "editable"
      ]
    },
    {
      "type": "item",
      "id": "context-create-aitab",
      "label": "New AI Tab",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "separator",
      "id": "frame-sep",
      "contexts": [
        "page",
        "link",
        "image",
        "video",
        "selection",
        "editable"
      ]
    },
    {
      "type": "menu",
      "id": "frame",
      "label": "This Frame",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "separator",
      "id": "spell-separator",
      "contexts": [
        "editable"
      ]
    },
    {
      "type": "item",
      "id": "spell-check-enabled",
      "label": "Check Spelling",
      "contexts": [
        "editable"
      ],
      "kind": "checkbox"
    },
    {
      "type": "item",
      "id": "spell-add-dictionaries-main",
      "label": "Add Dictionaries…",
      "contexts": [
        "editable"
      ]
    },
    {
      "type": "menu",
      "id": "spell-dictionaries",
      "label": "Languages",
      "contexts": [
        "editable"
      ]
    },
    {
      "type": "separator",
      "id": "context-sep-bidi",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "context-bidi-text-direction-toggle",
      "label": "Switch Text Direction",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "context-bidi-page-direction-toggle",
      "label": "Switch Page Direction",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "separator",
      "id": "inspect-separator",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "context-viewpartialsource-selection",
      "label": "View Selection Source",
      "contexts": [
        "selection"
      ]
    },
    {
      "type": "item",
      "id": "context-viewsource",
      "label": "View Page Source",
      "contexts": [
        "page",
        "link",
        "image",
        "video",
        "selection",
        "editable"
      ]
    },
    {
      "type": "item",
      "id": "context-inspect-a11y",
      "label": "Inspect Accessibility Properties",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "context-inspect",
      "label": "Inspect",
      "contexts": [
        "page",
        "link",
        "image",
        "video",
        "selection",
        "editable"
      ]
    },
    {
      "type": "separator",
      "id": "context-sep-sendpagetodevice",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "menu",
      "id": "context-sendpagetodevice",
      "label": "Send to Device",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "separator",
      "id": "context-media-eme-separator",
      "contexts": [
        "all"
      ]
    },
    {
      "type": "item",
      "id": "context-media-eme-learnmore",
      "label": "Learn more about DRM…",
      "contexts": [
        "all"
      ],
      "iconic": true
    }
  ]
};
