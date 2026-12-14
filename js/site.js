/* =====================================================================
   B.SEVEN SITE SETTINGS – code defaults + Blake's site.json
   ---------------------------------------------------------------------
   site.json belongs to Blake. Only admin.html writes it.
   New features add their defaults HERE. site.json always wins.
   ===================================================================== */
(function () {
  const DEFAULTS = {
    theme: "arcade",                         // arcade | sunrise | paper (see b7-tokens.css)
    title: "B.SEVEN",
    hud: { left: "1UP", score: "0000007", hiLabel: "HI-SCORE", hiScore: "999999", stage: "STAGE" },   // stage = word in the flash when the time of day changes
    contact: {
      url: "/card/?public=1",                // the card, without phone or Save contact
      hover: "ENTER INITIALS",               // shows on the HI-SCORE when you point at it
      tease: "NEW CHALLENGER?",              // flashes there now and then
      teaseEvery: 20,                        // seconds, 0 = never
      p2Label: "2UP",                        // top right: player 2 joins = say hi
      p2Text: "PRESS START"
    },
    coin: { label: "INSERT COIN", playing: "PLAYER 1 READY", paused: "CONTINUE?" },
    games: { label: "SELECT GAME", heading: "SELECT GAME", back: "BACK" },
    footer: "GAME OVER? NEVER.",
    music: true,
    projects: [
      {
        slug: "tap-card", show: true, name: "Hologram Tap Card", tagline: "Tap a phone. Meet b.seven.",
        status: "LIVE", hero: { type: "image", src: "" },
        about: "An NFC business card that opens an arcade-style page. Edit it from your phone with no code.",
        features: ["Five designs", "Edit from your phone", "Music and voice clips"],
        links: [{ label: "OPEN THE CARD", url: "/card/?public=1" }]
      }
    ]
  };
  const THEMES = [
    { id: "arcade",  name: "Arcade – night CRT, neon (default)" },
    { id: "sunrise", name: "Sunrise – soft 90s anime pastels" },
    { id: "paper",   name: "Paper – light, for reading" }
  ];
  const isObj = v => v && typeof v === "object" && !Array.isArray(v);
  function merge(base, over) {
    const out = Array.isArray(base) ? base.slice() : { ...base };
    for (const k in over) out[k] = isObj(over[k]) && isObj(base && base[k]) ? merge(base[k], over[k]) : over[k];
    return out;
  }
  function applyTheme(id) {
    const r = document.documentElement;
    if (!id || id === "arcade") r.removeAttribute("data-b7-theme"); else r.setAttribute("data-b7-theme", id);
  }
  async function load() {
    let mine = {};
    const preview = /[?&]preview=1/.test(location.search);
    if (preview) { try { mine = JSON.parse(localStorage.getItem("siteDraft")) || {}; } catch (e) {} }
    else {
      try { const r = await fetch("/site.json?t=" + Date.now(), { cache: "no-store" }); if (r.ok) mine = await r.json(); } catch (e) {}
    }
    const site = merge(DEFAULTS, mine);
    applyTheme(site.theme);
    return site;
  }
  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  /* only allow normal web links and site paths */
  const safeUrl = u => { u = String(u || "").trim(); return /^(https?:\/\/|\/(?!\/)|mailto:)/i.test(u) ? u : "#"; };
  window.B7 = { DEFAULTS, THEMES, merge, load, applyTheme, esc, safeUrl };
})();
