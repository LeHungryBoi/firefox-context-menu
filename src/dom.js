/* Small DOM helpers shared by preview and inspector modules. */

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

export function el(tag, attrs = {}, children = []) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) {
    if (value === null || value === undefined || value === false) continue;
    if (key === "class") node.className = value;
    else if (key === "text") node.textContent = value;
    else if (key.startsWith("data-")) node.setAttribute(key, value);
    else if (key === "style" && typeof value === "object") Object.assign(node.style, value);
    else node.setAttribute(key, value);
  }
  for (const child of children) {
    if (child === null || child === undefined) continue;
    node.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
  }
  return node;
}

export function svgForPreview(raw) {
  return String(raw).replace(/context-fill/g, "currentColor").replace(/context-stroke/g, "currentColor");
}

/* Renders a raw SVG string, data URI, or image URL into a safe preview element. */
export function renderIconElement(value, forSeparator = false) {
  const trimmed = (value || "").trim();
  if (!trimmed) return null;

  const buildSvg = (markup) => {
    const holder = document.createElement("span");
    holder.innerHTML = svgForPreview(markup);
    const svg = holder.querySelector("svg");
    if (!svg) return null;
    if (forSeparator && !svg.hasAttribute("width")) svg.setAttribute("width", "12");
    if (forSeparator && !svg.hasAttribute("height")) svg.setAttribute("height", "12");
    return svg;
  };

  if (trimmed.startsWith("<")) {
    const svg = buildSvg(trimmed);
    if (svg) return svg;
  }

  if (/^data:image\/svg\+xml/i.test(trimmed)) {
    try {
      const comma = trimmed.indexOf(",");
      const meta = trimmed.slice(0, comma);
      const payload = trimmed.slice(comma + 1);
      const decoded = /;base64/i.test(meta)
        ? decodeURIComponent(escape(atob(payload)))
        : decodeURIComponent(payload);
      if (/<svg/i.test(decoded)) {
        const svg = buildSvg(decoded);
        if (svg) return svg;
      }
    } catch (err) {
      /* fall through to img */
    }
  }

  const img = document.createElement("img");
  img.src = trimmed;
  img.alt = "";
  return img;
}
