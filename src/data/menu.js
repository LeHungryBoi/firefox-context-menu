// Generated from Firefox 162.0.2 browser.xhtml + en-US FTL strings.
// Regenerate with: python scripts/extract-menu-data.py
export const MENU_DATA = {
  "firefox": "162.0.2",
  "menus": [
    {
      "id": "page",
      "label": "Page context menu",
      "rootId": "contentAreaContextMenu",
      "selector": "#contentAreaContextMenu",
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
          "label": "All items",
          "all": true
        }
      ],
      "nodes": [
        {
          "type": "group",
          "id": "context-navigation",
          "contexts": [
            "page"
          ],
          "children": [
            {
              "type": "item",
              "id": "context-back",
              "label": "Back",
              "contexts": [
                "page"
              ],
              "iconic": true,
              "builtinIcon": "back"
            },
            {
              "type": "item",
              "id": "context-forward",
              "label": "Forward",
              "contexts": [
                "page"
              ],
              "iconic": true,
              "builtinIcon": "forward"
            },
            {
              "type": "item",
              "id": "context-reload",
              "label": "Reload",
              "contexts": [
                "page"
              ],
              "iconic": true,
              "builtinIcon": "reload"
            },
            {
              "type": "item",
              "id": "context-stop",
              "label": "Stop",
              "contexts": [],
              "iconic": true,
              "builtinIcon": "stop"
            },
            {
              "type": "item",
              "id": "context-bookmarkpage",
              "label": "Bookmark Page…",
              "contexts": [
                "page"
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
            "page"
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
          "label": "Syntax Highlighting",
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
            "editable"
          ]
        },
        {
          "type": "item",
          "id": "spell-add-to-dictionary",
          "label": "Add to Dictionary",
          "contexts": [
            "editable"
          ]
        },
        {
          "type": "item",
          "id": "spell-undo-add-to-dictionary",
          "label": "Undo Add To Dictionary",
          "contexts": [
            "editable"
          ]
        },
        {
          "type": "separator",
          "id": "spell-suggestions-separator",
          "contexts": [
            "editable"
          ]
        },
        {
          "type": "item",
          "id": "context-openlinkincurrent",
          "label": "Open Link",
          "contexts": [
            "selection"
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
            "link"
          ]
        },
        {
          "type": "menu",
          "id": "context-openlinkinusercontext-menu",
          "label": "Open Link in New Container Tab",
          "contexts": [
            "link"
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
          "label": "Open Link in New Smart Window",
          "contexts": [
            "all"
          ]
        },
        {
          "type": "item",
          "id": "context-previewlink",
          "label": "Preview Link",
          "contexts": [
            "link"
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
            "link",
            "selection"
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
            "link",
            "selection"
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
          ],
          "children": [
            {
              "type": "item",
              "id": "context-media-playbackrate-050x",
              "label": "0.5×",
              "contexts": [
                "all"
              ],
              "kind": "radio"
            },
            {
              "type": "item",
              "id": "context-media-playbackrate-100x",
              "label": "1.0×",
              "contexts": [
                "all"
              ],
              "kind": "radio"
            },
            {
              "type": "item",
              "id": "context-media-playbackrate-125x",
              "label": "1.25×",
              "contexts": [
                "all"
              ],
              "kind": "radio"
            },
            {
              "type": "item",
              "id": "context-media-playbackrate-150x",
              "label": "1.5×",
              "contexts": [
                "all"
              ],
              "kind": "radio"
            },
            {
              "type": "item",
              "id": "context-media-playbackrate-200x",
              "label": "2×",
              "contexts": [
                "all"
              ],
              "kind": "radio"
            }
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
            "image"
          ]
        },
        {
          "type": "item",
          "id": "context-sendvideo",
          "label": "Email Video…",
          "contexts": [
            "video"
          ]
        },
        {
          "type": "item",
          "id": "context-sendaudio",
          "label": "Email Audio…",
          "contexts": [
            "video"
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
            "image"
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
            "page"
          ]
        },
        {
          "type": "item",
          "id": "context-savepage",
          "label": "Save Page As…",
          "contexts": [
            "page"
          ]
        },
        {
          "type": "menu",
          "id": "fill-login",
          "label": "fill-login",
          "contexts": [
            "editable"
          ]
        },
        {
          "type": "item",
          "id": "fill-login-generated-password",
          "label": "Suggest Strong Password…",
          "contexts": [
            "editable"
          ]
        },
        {
          "type": "item",
          "id": "use-relay-mask",
          "label": "Use Firefox Relay Email Mask",
          "contexts": [
            "editable"
          ]
        },
        {
          "type": "item",
          "id": "manage-saved-logins",
          "label": "Manage Passwords",
          "contexts": [
            "editable"
          ]
        },
        {
          "type": "separator",
          "id": "passwordmgr-items-separator",
          "contexts": [
            "editable"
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
            "all"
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
            "editable"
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
            "selection",
            "editable"
          ]
        },
        {
          "type": "item",
          "id": "context-copy-link-to-highlight",
          "label": "Copy Link to Highlight",
          "contexts": [
            "selection"
          ]
        },
        {
          "type": "item",
          "id": "context-copy-clean-link-to-highlight",
          "label": "Copy Clean Link to Highlight",
          "contexts": [
            "selection"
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
            "image",
            "video",
            "selection"
          ]
        },
        {
          "type": "item",
          "id": "context-use-mini-window",
          "label": "Move Section to Mini Window",
          "contexts": [
            "page",
            "image",
            "video",
            "selection"
          ],
          "badge": "beta"
        },
        {
          "type": "separator",
          "id": "context-sep-screenshots",
          "contexts": [
            "page",
            "image",
            "video",
            "selection"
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
            "all"
          ]
        },
        {
          "type": "menu",
          "id": "frame",
          "label": "This Frame",
          "contexts": [
            "all"
          ],
          "children": [
            {
              "type": "item",
              "id": "context-showonlythisframe",
              "label": "Show Only This Frame",
              "contexts": [
                "all"
              ]
            },
            {
              "type": "item",
              "id": "context-openframeintab",
              "label": "Open Frame in New Tab",
              "contexts": [
                "all"
              ]
            },
            {
              "type": "item",
              "id": "context-openframe",
              "label": "Open Frame in New Window",
              "contexts": [
                "all"
              ]
            },
            {
              "type": "separator",
              "id": "open-frame-sep",
              "contexts": [
                "all"
              ]
            },
            {
              "type": "item",
              "id": "context-reloadframe",
              "label": "Reload Frame",
              "contexts": [
                "all"
              ]
            },
            {
              "type": "separator",
              "id": null,
              "contexts": [
                "all"
              ]
            },
            {
              "type": "item",
              "id": "context-bookmarkframe",
              "label": "Bookmark Frame…",
              "contexts": [
                "all"
              ]
            },
            {
              "type": "item",
              "id": "context-saveframe",
              "label": "Save Frame As…",
              "contexts": [
                "all"
              ]
            },
            {
              "type": "separator",
              "id": null,
              "contexts": [
                "all"
              ]
            },
            {
              "type": "item",
              "id": "context-printframe",
              "label": "Print Frame…",
              "contexts": [
                "all"
              ]
            },
            {
              "type": "separator",
              "id": "print-frame-sep",
              "contexts": [
                "all"
              ]
            },
            {
              "type": "item",
              "id": "context-viewframesource",
              "label": "View Frame Source",
              "contexts": [
                "all"
              ]
            },
            {
              "type": "item",
              "id": "context-viewframeinfo",
              "label": "View Frame Info",
              "contexts": [
                "all"
              ]
            }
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
          ],
          "children": [
            {
              "type": "separator",
              "id": "spell-language-separator",
              "contexts": [
                "all"
              ]
            },
            {
              "type": "item",
              "id": "spell-add-dictionaries",
              "label": "Add Dictionaries…",
              "contexts": [
                "editable"
              ]
            }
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
            "page"
          ]
        },
        {
          "type": "item",
          "id": "context-inspect-a11y",
          "label": "Inspect Accessibility Properties",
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
            "video"
          ]
        },
        {
          "type": "item",
          "id": "context-media-eme-learnmore",
          "label": "Learn more about DRM…",
          "contexts": [
            "video"
          ],
          "iconic": true
        }
      ]
    },
    {
      "id": "tab",
      "label": "Tab context menu",
      "rootId": "tabContextMenu",
      "selector": "#tabContextMenu",
      "scenarios": [
        {
          "id": "tab",
          "label": "Single tab"
        },
        {
          "id": "tab-multi",
          "label": "Multiple tabs"
        },
        {
          "id": "tab-all",
          "label": "All items",
          "all": true
        }
      ],
      "nodes": [
        {
          "type": "item",
          "id": "context_openANewTab",
          "label": "New Tab Below",
          "contexts": [
            "tab",
            "tab-multi"
          ]
        },
        {
          "type": "item",
          "id": "context_moveTabToNewGroup",
          "label": "Add Tab to New Group",
          "contexts": [
            "tab",
            "tab-multi"
          ],
          "labelMulti": "Add Tabs to New Group"
        },
        {
          "type": "item",
          "id": "context_moveSplitViewToNewGroup",
          "label": "Add Split View to New Group",
          "contexts": [
            "tab-all"
          ]
        },
        {
          "type": "menu",
          "id": "context_moveTabToGroup",
          "label": "Add Tab to Group",
          "contexts": [
            "tab-all"
          ],
          "labelMulti": "Add Tabs to Group",
          "children": [
            {
              "type": "item",
              "id": "context_moveTabToGroupNewGroup",
              "label": "New Group",
              "contexts": [
                "tab-all"
              ]
            },
            {
              "type": "separator",
              "id": "open-tab-groups-separator-upper",
              "contexts": [
                "tab-all"
              ]
            },
            {
              "type": "separator",
              "id": "open-tab-groups-separator-lower",
              "contexts": [
                "tab-all"
              ]
            },
            {
              "type": "menu",
              "id": "context_moveTabToSavedGroup",
              "label": "Closed Groups",
              "contexts": [
                "tab-all"
              ]
            }
          ]
        },
        {
          "type": "menu",
          "id": "context_addTabToGroup",
          "label": "Add to Group",
          "contexts": [
            "tab-all"
          ],
          "children": [
            {
              "type": "item",
              "id": "context_addTabToGroupNewGroup",
              "label": "New Group",
              "contexts": [
                "tab-all"
              ]
            },
            {
              "type": "separator",
              "id": "add-tab-to-group-separator",
              "contexts": [
                "tab-all"
              ]
            },
            {
              "type": "menu",
              "id": "context_addTabToSavedGroup",
              "label": "Closed Groups",
              "contexts": [
                "tab-all"
              ]
            }
          ]
        },
        {
          "type": "item",
          "id": "context_ungroupTab",
          "label": "Remove from Group",
          "contexts": [
            "tab-all"
          ]
        },
        {
          "type": "item",
          "id": "context_ungroupSplitView",
          "label": "Remove from Group",
          "contexts": [
            "tab-all"
          ]
        },
        {
          "type": "item",
          "id": "context_moveTabToSplitView",
          "label": "Add Split View",
          "contexts": [
            "tab",
            "tab-multi"
          ],
          "labelMulti": "Open in Split View"
        },
        {
          "type": "item",
          "id": "context_separateSplitView",
          "label": "Separate Split View",
          "contexts": [
            "tab-all"
          ]
        },
        {
          "type": "item",
          "id": "context_reverseSplitView",
          "label": "Reverse Tabs",
          "contexts": [
            "tab-all"
          ]
        },
        {
          "type": "separator",
          "id": "context_openAndOrganizeSeparator",
          "contexts": [
            "tab",
            "tab-multi"
          ]
        },
        {
          "type": "item",
          "id": "context_reloadTab",
          "label": "Reload Tab",
          "contexts": [
            "tab"
          ]
        },
        {
          "type": "item",
          "id": "context_reloadSelectedTabs",
          "label": "Reload Tabs",
          "contexts": [
            "tab-multi"
          ]
        },
        {
          "type": "item",
          "id": "context_playTab",
          "label": "Play Tab",
          "contexts": [
            "tab-all"
          ]
        },
        {
          "type": "item",
          "id": "context_playSelectedTabs",
          "label": "Play Tabs",
          "contexts": [
            "tab-all"
          ]
        },
        {
          "type": "item",
          "id": "context_toggleMuteTab",
          "label": "Mute Tab",
          "contexts": [
            "tab"
          ]
        },
        {
          "type": "item",
          "id": "context_toggleMuteSelectedTabs",
          "label": "Mute Tabs",
          "contexts": [
            "tab-multi"
          ]
        },
        {
          "type": "item",
          "id": "context_pinTab",
          "label": "Pin Tab",
          "contexts": [
            "tab"
          ]
        },
        {
          "type": "item",
          "id": "context_unpinTab",
          "label": "Unpin Tab",
          "contexts": [
            "tab-all"
          ]
        },
        {
          "type": "item",
          "id": "context_pinSelectedTabs",
          "label": "Pin Tabs",
          "contexts": [
            "tab-multi"
          ]
        },
        {
          "type": "item",
          "id": "context_unpinSelectedTabs",
          "label": "Unpin Tabs",
          "contexts": [
            "tab-all"
          ]
        },
        {
          "type": "item",
          "id": "context_unloadTab",
          "label": "Unload Tab",
          "contexts": [
            "tab",
            "tab-multi"
          ],
          "labelMulti": "Unload 2 Tabs"
        },
        {
          "type": "item",
          "id": "context_duplicateTab",
          "label": "Duplicate Tab",
          "contexts": [
            "tab"
          ]
        },
        {
          "type": "item",
          "id": "context_duplicateTabs",
          "label": "Duplicate Tabs",
          "contexts": [
            "tab-multi"
          ]
        },
        {
          "type": "separator",
          "id": "context_tabStateSeparator",
          "contexts": [
            "tab",
            "tab-multi"
          ]
        },
        {
          "type": "menu",
          "id": "context_askChat",
          "label": "Ask an AI Chatbot",
          "contexts": [
            "tab-all"
          ]
        },
        {
          "type": "item",
          "id": "context_askChatSummarize",
          "label": "Summarize Page",
          "contexts": [
            "tab-all"
          ]
        },
        {
          "type": "item",
          "id": "context_createAITab",
          "label": "New AI Tab",
          "contexts": [
            "tab-all"
          ]
        },
        {
          "type": "separator",
          "id": "context_aiSeparator",
          "contexts": [
            "tab-all"
          ]
        },
        {
          "type": "item",
          "id": "context_bookmarkSelectedTabs",
          "label": "Bookmark Tabs…",
          "contexts": [
            "tab-multi"
          ]
        },
        {
          "type": "item",
          "id": "context_bookmarkTab",
          "label": "Bookmark Tab…",
          "contexts": [
            "tab"
          ]
        },
        {
          "type": "item",
          "id": "context_addNote",
          "label": "Add Note",
          "contexts": [
            "tab-all"
          ]
        },
        {
          "type": "item",
          "id": "context_editNote",
          "label": "Edit Note",
          "contexts": [
            "tab-all"
          ]
        },
        {
          "type": "menu",
          "id": "context_moveTabOptions",
          "label": "Move Tab",
          "contexts": [
            "tab",
            "tab-multi"
          ],
          "labelMulti": "Move Tabs",
          "children": [
            {
              "type": "item",
              "id": "context_moveToStart",
              "label": "Move to Start",
              "contexts": [
                "tab-all"
              ]
            },
            {
              "type": "item",
              "id": "context_moveToEnd",
              "label": "Move to End",
              "contexts": [
                "tab-all"
              ]
            },
            {
              "type": "item",
              "id": "context_openTabInWindow",
              "label": "Move to New Window",
              "contexts": [
                "tab-all"
              ]
            },
            {
              "type": "item",
              "id": "context_openTabInMiniWindow",
              "label": "Move to Mini Window",
              "contexts": [
                "tab-all"
              ]
            },
            {
              "type": "separator",
              "id": "moveTabSeparator",
              "contexts": [
                "tab-all"
              ]
            },
            {
              "type": "separator",
              "id": "context_moveTabToGroupSeparator",
              "contexts": [
                "tab-all"
              ]
            },
            {
              "type": "separator",
              "id": "context_selectAllSeparator",
              "contexts": [
                "tab-all"
              ]
            },
            {
              "type": "separator",
              "id": "context_moveTabPositionsSeparator",
              "contexts": [
                "tab-all"
              ]
            }
          ]
        },
        {
          "type": "menu",
          "id": "context_shareTab",
          "selector": ".share-tab-url-item",
          "label": "Share",
          "contexts": [
            "tab",
            "tab-multi"
          ],
          "dynamic": true
        },
        {
          "type": "menu",
          "id": "context_reopenInContainer",
          "label": "Open in New Container Tab",
          "contexts": [
            "tab",
            "tab-multi"
          ]
        },
        {
          "type": "item",
          "id": "context_selectAllTabs",
          "label": "Select All Tabs",
          "contexts": [
            "tab",
            "tab-multi"
          ]
        },
        {
          "type": "separator",
          "id": "context_tabToolsSeparator",
          "contexts": [
            "tab",
            "tab-multi"
          ]
        },
        {
          "type": "item",
          "id": "context_shareSelectedTabs",
          "label": "Create Shareable Link",
          "contexts": [
            "tab-all"
          ]
        },
        {
          "type": "separator",
          "id": "context_shareSelectedTabsSeparator",
          "contexts": [
            "tab-all"
          ]
        },
        {
          "type": "menu",
          "id": "context_sendTabToDevice",
          "label": "Send to Device",
          "contexts": [
            "tab-all"
          ]
        },
        {
          "type": "separator",
          "id": "context_sendTabToDeviceSeparator",
          "contexts": [
            "tab-all"
          ]
        },
        {
          "type": "item",
          "id": "context_closeTab",
          "label": "Close Tab",
          "contexts": [
            "tab",
            "tab-multi"
          ],
          "labelMulti": "Close 2 Tabs"
        },
        {
          "type": "item",
          "id": "context_closeDuplicateTabs",
          "label": "Close Duplicate Tabs",
          "contexts": [
            "tab",
            "tab-multi"
          ]
        },
        {
          "type": "menu",
          "id": "context_closeTabOptions",
          "label": "Close Multiple Tabs",
          "contexts": [
            "tab",
            "tab-multi"
          ],
          "children": [
            {
              "type": "item",
              "id": "context_closeTabsToTheStart",
              "label": "Close Tabs Above",
              "contexts": [
                "tab-all"
              ]
            },
            {
              "type": "item",
              "id": "context_closeTabsToTheEnd",
              "label": "Close Tabs Below",
              "contexts": [
                "tab-all"
              ]
            },
            {
              "type": "separator",
              "id": "context_closeOtherTabsSeparator",
              "contexts": [
                "tab-all"
              ]
            },
            {
              "type": "item",
              "id": "context_closeOtherTabs",
              "label": "Close Other Tabs",
              "contexts": [
                "tab-all"
              ]
            }
          ]
        },
        {
          "type": "item",
          "id": "context_undoCloseTab",
          "label": "Reopen Closed Tab",
          "contexts": [
            "tab",
            "tab-multi"
          ]
        },
        {
          "type": "separator",
          "id": "context_fullscreenSeparator",
          "contexts": [
            "tab-all"
          ]
        },
        {
          "type": "item",
          "id": "context_fullscreenAutohide",
          "label": "Hide Toolbars",
          "contexts": [
            "tab-all"
          ],
          "kind": "checkbox"
        },
        {
          "type": "item",
          "id": "context_fullscreenExit",
          "label": "Exit Full Screen Mode",
          "contexts": [
            "tab-all"
          ]
        }
      ]
    },
    {
      "id": "tabstrip",
      "label": "Tab strip menu",
      "rootId": "toolbar-context-menu",
      "selector": "#toolbar-context-menu",
      "scenarios": [
        {
          "id": "tabstrip",
          "label": "Empty tab strip (single tab)"
        },
        {
          "id": "tabstrip-multi",
          "label": "Empty tab strip (multiple tabs)"
        }
      ],
      "nodes": [
        {
          "type": "item",
          "id": "toolbar-context-openANewTab",
          "label": "New Tab",
          "contexts": [
            "tabstrip",
            "tabstrip-multi"
          ]
        },
        {
          "type": "separator",
          "id": "toolbarNavigatorItemsMenuSeparator",
          "contexts": [
            "tabstrip",
            "tabstrip-multi"
          ]
        },
        {
          "type": "item",
          "id": "toolbar-context-reloadSelectedTab",
          "label": "Reload Selected Tab",
          "contexts": [
            "tabstrip"
          ]
        },
        {
          "type": "item",
          "id": "toolbar-context-reloadSelectedTabs",
          "label": "Reload Selected Tabs",
          "contexts": [
            "tabstrip-multi"
          ]
        },
        {
          "type": "item",
          "id": "toolbar-context-bookmarkSelectedTab",
          "label": "Bookmark Selected Tab…",
          "contexts": [
            "tabstrip"
          ]
        },
        {
          "type": "item",
          "id": "toolbar-context-bookmarkSelectedTabs",
          "label": "Bookmark Selected Tabs…",
          "contexts": [
            "tabstrip-multi"
          ]
        },
        {
          "type": "item",
          "id": "toolbar-context-selectAllTabs",
          "label": "Select All Tabs",
          "contexts": [
            "tabstrip",
            "tabstrip-multi"
          ]
        },
        {
          "type": "item",
          "id": "toolbar-context-undoCloseTab",
          "label": "Reopen Closed Tab",
          "contexts": [
            "tabstrip",
            "tabstrip-multi"
          ]
        },
        {
          "type": "separator",
          "id": "tabbarItemsMenuSeparator",
          "contexts": [
            "tabstrip",
            "tabstrip-multi"
          ]
        },
        {
          "type": "item",
          "id": "toolbar-context-customize-sidebar",
          "label": "Customize Sidebar",
          "contexts": [
            "tabstrip",
            "tabstrip-multi"
          ]
        },
        {
          "type": "item",
          "id": "toolbar-context-toggle-vertical-tabs",
          "label": "Turn off Vertical Tabs",
          "contexts": [
            "tabstrip",
            "tabstrip-multi"
          ]
        }
      ]
    }
  ],
  "scenarios": [
    {
      "id": "page",
      "label": "Page",
      "menu": "page"
    },
    {
      "id": "link",
      "label": "Link",
      "menu": "page"
    },
    {
      "id": "image",
      "label": "Image",
      "menu": "page"
    },
    {
      "id": "video",
      "label": "Video / Audio",
      "menu": "page"
    },
    {
      "id": "selection",
      "label": "Text selection",
      "menu": "page"
    },
    {
      "id": "editable",
      "label": "Text input",
      "menu": "page"
    },
    {
      "id": "all",
      "label": "All items",
      "menu": "page",
      "all": true
    },
    {
      "id": "tab",
      "label": "Single tab",
      "menu": "tab"
    },
    {
      "id": "tab-multi",
      "label": "Multiple tabs",
      "menu": "tab"
    },
    {
      "id": "tab-all",
      "label": "All items",
      "menu": "tab",
      "all": true
    },
    {
      "id": "tabstrip",
      "label": "Empty tab strip (single tab)",
      "menu": "tabstrip"
    },
    {
      "id": "tabstrip-multi",
      "label": "Empty tab strip (multiple tabs)",
      "menu": "tabstrip"
    }
  ]
};
