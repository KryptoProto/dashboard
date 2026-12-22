/* The look of the tab bar. It holds no list of sites: the list is a note (cookie)
   that is saved after sign-in, and without it nothing is drawn.
   The note reads  id:Name:icon:other addresses:colour|id:Name:icon...
     other addresses  optional, comma separated, for pages that share a button
     colour           optional, if the top of the page isn't its background colour */
(() => {
  const ICONS = {
    chart: '<rect width="28" height="28" rx="7" fill="#0a0c11"/><path d="M5 20.5l5.5-5 4 3L21 9.5" fill="none" stroke="#5bcefa" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="21.5" cy="8.7" r="3" fill="#f5a9b8"/>',
    camera: '<rect width="28" height="28" rx="7" fill="#f1edea"/><g fill="none" stroke="#0a090b" stroke-width="1.9" stroke-linejoin="round"><circle cx="14" cy="14" r="9"/><path d="M11.4 9.5h10.3M16.6 9.5l5.2 9M19.2 14l-5.2 9M16.6 18.5H6.3M11.4 18.5l-5.2-9M8.8 14L14 5"/></g>',
    chain: '<rect width="28" height="28" rx="7" fill="#ac66cc"/><g fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round"><path d="M12.2 15.8a4.2 4.2 0 0 0 6 0l3-3a4.2 4.2 0 0 0-6-6l-1.2 1.2"/><path d="M15.8 12.2a4.2 4.2 0 0 0-6 0l-3 3a4.2 4.2 0 0 0 6 6l1.2-1.2"/></g>',
    weights: '<rect width="28" height="28" rx="7" fill="#c2553a"/><g fill="#fff"><rect x="8" y="12.6" width="12" height="2.8"/><rect x="6.6" y="7.5" width="4" height="13" rx="1.6"/><rect x="17.4" y="7.5" width="4" height="13" rx="1.6"/><rect x="3.6" y="10" width="2.6" height="8" rx="1.3"/><rect x="21.8" y="10" width="2.6" height="8" rx="1.3"/></g>',
    sparkle: '<rect width="28" height="28" rx="7" fill="#f5a9b8"/><path d="M12.5 5.5c.9 5.2 2.8 7.1 8 8-5.2.9-7.1 2.8-8 8-.9-5.2-2.8-7.1-8-8 5.2-.9 7.1-2.8 8-8z" fill="#a8124b"/><path d="M21 17c.4 2.2 1.2 3 3.4 3.4-2.2.4-3 1.2-3.4 3.4-.4-2.2-1.2-3-3.4-3.4 2.2-.4 3-1.2 3.4-3.4z" fill="#a8124b"/>',
    route: '<rect width="28" height="28" rx="7" fill="#fff"/><path d="M7 22.5h9.5a3.8 3.8 0 0 0 0-7.6H11" fill="none" stroke="#2fa9dc" stroke-width="3" stroke-linecap="round"/><path d="M11 4a5 5 0 0 1 5 5c0 3.2-5 7.2-5 7.2S6 12.2 6 9a5 5 0 0 1 5-5z" fill="#b3175a"/><circle cx="11" cy="9" r="1.9" fill="#fff"/>',
    download: '<defs><linearGradient id="s" x2="0" y2="1"><stop offset=".1" stop-color="#5bcefa"/><stop offset=".5" stop-color="#fff"/><stop offset=".9" stop-color="#f5a9b8"/></linearGradient></defs><rect width="28" height="28" rx="7" fill="#6a3f83"/><circle cx="14" cy="14" r="9.5" fill="url(#s)"/><path d="M14 8v9M9.8 13.6L14 17.8l4.2-4.2" fill="none" stroke="#2b1a55" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>',
  };

  const COOKIE = "tabs";
  const read = () => {
    const m = document.cookie.match(new RegExp("(?:^|; )" + COOKIE + "=([^;]*)"));
    try { return m ? decodeURIComponent(m[1]) : ""; } catch { return ""; }
  };
  const parse = (text) => text.split("|").map((part) => {
    const [id, name = "", icon, also = "", top = ""] = part.split(":");
    return { id, name: name.replace(/[&<>"]/g, ""), icon: ICONS[icon] || "", also: also.split(","), top: /^[0-9a-f]{6}$/i.test(top) ? "#" + top : "" };
  }).filter((s) => /^[a-z0-9-]+$/.test(s.id));

  const CSS = `
:host{display:block;container-type:inline-size;--strip:#312a5e;--label:#e4e0f7;
  font:600 15px/1 "Site Tabs",system-ui,sans-serif;-webkit-text-size-adjust:100%}
:host([hidden]){display:none!important}
nav{display:flex;align-items:flex-end;height:50px;padding:0 14px;background:var(--strip);
  padding-left:max(14px,env(safe-area-inset-left));padding-top:env(safe-area-inset-top);box-sizing:content-box;
  overflow-x:auto;scrollbar-width:none}
nav::-webkit-scrollbar{display:none}
a{position:relative;flex:none;display:flex;align-items:center;gap:9px;height:44px;padding:0 16px 0 10px;box-sizing:border-box;
  border-radius:12px 12px 0 0;color:var(--label);text-decoration:none;white-space:nowrap;-webkit-tap-highlight-color:transparent}
svg{width:28px;height:28px;flex:none;transition:transform .18s cubic-bezier(.3,1.6,.5,1)}
a:active svg{transform:scale(.88)}
a:focus-visible{outline:3px solid #fff;outline-offset:-4px}
a[aria-current]{background:var(--page);color:var(--ink)}
a[aria-current]:focus-visible{outline-color:var(--ink)}
a[aria-current]::before,a[aria-current]::after{content:"";position:absolute;bottom:0;width:12px;height:12px;pointer-events:none}
a[aria-current]::before{right:100%;background:radial-gradient(circle at 0 0,#0000 11.5px,var(--page) 12px)}
a[aria-current]::after{left:100%;background:radial-gradient(circle at 100% 0,#0000 11.5px,var(--page) 12px)}
@media(hover:hover){a:not([aria-current]):hover{background:#4b4285;color:#fff}a:not([aria-current]):hover svg{transform:translateY(-2px)}}
@container(max-width:860px){
  nav{height:62px;font-size:11px;padding-left:4px;padding-right:4px}
  a{flex:1 0 50px;min-width:max-content;flex-direction:column;justify-content:center;gap:5px;height:57px;padding:0;letter-spacing:-.01em}
  svg{width:26px;height:26px}
  a:last-child::after{display:none}
}
@media(prefers-reduced-motion:reduce){svg{transition:none}}`;

  const script = document.currentScript;
  const font = new FontFace("Site Tabs", `url(${new URL("mona-sans.woff2", script.src)})`, { weight: "200 900" });
  document.fonts.add(font);
  font.load().catch(() => {});

  const isDark = (rgb) => {
    const [r, g, b] = rgb.match(/[\d.]+/g).map(Number);
    return r * 0.299 + g * 0.587 + b * 0.114 < 150;
  };

  class SiteTabs extends HTMLElement {
    static observedAttributes = ["site", "page"];

    connectedCallback() {
      if (!this.shadowRoot) this.attachShadow({ mode: "open" });
      this.draw();
      this.recolour = () => this.paint();
      this.scheme = matchMedia("(prefers-color-scheme: dark)");
      this.scheme.addEventListener("change", this.recolour);
      this.watch = new MutationObserver(this.recolour);
      const look = { attributes: true, attributeFilter: ["class", "data-theme", "style"] };
      this.watch.observe(document.documentElement, { ...look, childList: true });
      if (document.body) this.watch.observe(document.body, look);
      else addEventListener("DOMContentLoaded", () => {
        if (this.isConnected) this.watch.observe(document.body, look);
        this.paint();
      }, { once: true });
    }

    disconnectedCallback() {
      this.scheme.removeEventListener("change", this.recolour);
      this.watch.disconnect();
    }

    attributeChangedCallback() { if (this.shadowRoot) this.draw(); }

    draw() {
      const here = this.getAttribute("site");
      const sites = parse(read());
      this.hidden = !sites.length;
      this.current = sites.find((s) => s.id === here || s.also.includes(here));
      this.shadowRoot.innerHTML = `<style>${CSS}</style><nav aria-label="My sites">` + sites.map((s) =>
        `<a href="https://${s.id}.alyxyeen.com/"${s === this.current ? ' aria-current="page"' : ""}>` +
        `<svg viewBox="0 0 28 28" aria-hidden="true">${s.icon}</svg>${s.name}</a>`).join("") + "</nav>";
      this.paint();
      const nav = this.shadowRoot.querySelector("nav"), on = nav.querySelector("[aria-current]");
      if (on) nav.scrollLeft = on.offsetLeft - (nav.clientWidth - on.offsetWidth) / 2;
    }

    /* The current tab takes the page's own colour, so the two join up. */
    paint() {
      const clear = (c) => c === "rgba(0, 0, 0, 0)";
      let page = this.getAttribute("page") || (this.current && this.current.top);
      if (!page) {
        page = getComputedStyle(document.body || document.documentElement).backgroundColor;
        if (clear(page)) page = getComputedStyle(document.documentElement).backgroundColor;
        if (clear(page)) page = "#fff";
      }
      this.style.setProperty("--page", page);
      this.style.color = page;
      this.style.setProperty("--ink", isDark(getComputedStyle(this).color) ? "#fff" : "#17131f");
      this.style.color = "";
    }
  }
  // A sign-in page that turns into the real page can load this file twice.
  if (!customElements.get("site-tabs")) customElements.define("site-tabs", SiteTabs);

  /* save(list) keeps the list for as long as a sign-in lasts and draws the bar.
     clear() removes it. The list gives no access to anything. */
  const store = (value, age) => {
    document.cookie = `${COOKIE}=${value}; domain=alyxyeen.com; path=/; max-age=${age}; secure; samesite=lax`;
    document.querySelectorAll("site-tabs").forEach((bar) => bar.draw());
  };
  window.SiteTabs = {
    save: (list) => store(encodeURIComponent(list), 604800),
    clear: () => store("", 0),
  };

  /* Placed ahead of <body>, so a page's own padding and layout don't move it.
     Added at once, even before <body> exists, so nothing jumps while a page loads. */
  if (!script.hasAttribute("data-manual") && read() && !document.querySelector("site-tabs")) {
    const bar = document.createElement("site-tabs");
    bar.setAttribute("site", script.dataset.site || location.hostname.split(".")[0]);
    if (document.body) document.body.before(bar); else document.documentElement.append(bar);
  }
})();
