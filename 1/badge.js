class EventBadge extends HTMLElement {
  connectedCallback() {
    //basically when kunai custom is attache to the dom
    // we can also implement the disconnecteCallback similar fashion
    const root = this.attachShadow({ mode: "open" });
    const label = this.getAttribute("label") || "Event";
    root.innerHTML = `
      <style>
        span{display:inline-block;padding:.25rem .8rem;border:1px solid #1f4d3a;
          border-radius:999px;color:#1f4d3a;background:#e8efe9;
          font:600 .8rem system-ui,sans-serif;letter-spacing:.04em}
      </style>
      <span></span>`;
    root.querySelector("span").textContent = label;
  }
}
customElements.define("event-badge", EventBadge);
