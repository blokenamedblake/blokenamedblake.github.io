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
    /* homepage words. **two stars** = gold text in the spiel */
    home: {
      tagline: "computers… and stuff",
      spiel: "I do computers… and stuff. **Apps, automation and other useful mischief.** All for the betterment of mankind (I hope). Made in Australia.",
      ticker: ["BESPOKE APPS", "PYTHON AUTOMATION", "RETRO GAMING", "HOME LAB TINKERING", "ALTERNATIVE GARDENING", "UNIVERSE PONDERING", "PRO BASKETBALL WATCHING", "A LISTENING EAR"],
      heading: "The Workshop",
      intro: "Everything b.seven has built, is building, or is keeping under a sheet. Tap one for the details."
    },
    /* Workshop tiles, in order. Drawn art is matched by id in index.html (ART).
       access: browser (link = play it) | store (no link = not there yet) | request (button = contact) | private
       status: ready | testing | building | secret */
    tiles: {
      maudeos: { name: "MaudeOS", feature: true, colour: "blue", status: "testing", genre: "AI OPS", access: "private",
        tagline: "A chief of staff that never sleeps.",
        about: "Maude runs the whole b.seven workshop. She is a team of Claude agents with one rule book, one to-do list and a crew of house maids that keep every folder tidy. MaudeOS is the method underneath: every project gets a home, a manager, a PROGRESS file and a TODO file, so nothing gets lost and any agent can pick up where the last one stopped.",
        features: ["One rule book for every agent", "A manager for each department", "House maids tidy and archive folders", "Morning briefing, every weekday", "Desk screen with voice and a waving Maude", "Restructure tool: folders sorted, nothing deleted"],
        runs: "Windows PC + a tablet on the desk", made: "Python, Claude Code, a lot of Markdown" },
      dirthell: { name: "Dirt Hell", colour: "amber", status: "testing", genre: "GAMES", access: "browser",
        tagline: "Two minutes. One BMX. Outer suburbs.",
        about: "An old-school BMX trick game set in the Australian outer suburbs. You get two minutes to pull tricks, tick off goals and dodge the magpies.",
        features: ["Three spots, from sunset servo to night quarry", "Four riders", "10 goals per spot", "Five original songs"],
        runs: "Browser on a computer", made: "JavaScript, three.js, Blender", link: "/play/dirthell/",
        needs: "Computer with a keyboard or controller. 32 MB download." },
      walklatham: { name: "Walk Latham", colour: "mint", status: "testing", genre: "GAMES", access: "browser",
        tagline: "A real street, in your browser.",
        about: "A walk through a real Australian suburb. In the detailed part, the ground, roofs, trees and hedges come from nine dates of public aerial photos, blended so parked cars and shadows drop out. Wall colours, windows and doors are guesses. The rest of the suburb is simpler.",
        features: ["Real streets, kerbs and tree positions", "Sun shadows", "Auto-walk", "Map", "Keyboard + mouse or touch"],
        runs: "Any modern browser", made: "three.js, Python, open data", link: "/walk-latham/",
        needs: "About 8 MB to download. A computer is best." },
      allans: { name: "Allan's Railway", colour: "coral", status: "ready", genre: "GAMES", access: "browser",
        tagline: "A model railway you can run from an armchair.",
        about: "A big HO-style layout on an iPad: double-track main line, a branch line, a tunnel, a truss bridge, a roundhouse and Goulburn station. Sixteen real NSW engines, steam to XPT, up to nine trains at once, and they never collide.",
        features: ["16 real NSW engines", "Up to 9 trains at once", "Auto driver or drive by hand", "Live train sounds", "No app, no account"],
        runs: "iPad (Safari) or any browser", made: "three.js, Web Audio", link: "/allans-trains/",
        needs: "Made for an iPad. Works in any browser." },
      tinlocusts: { name: "Tin Locusts", colour: "amber", status: "ready", genre: "GAMES", access: "browser",
        tagline: "Old arcade rules. One finger.",
        about: "Wind-up locusts march on the rail yard, and they speed up as you thin them out. One shot at a time, three coal wagons to hide behind. Slide one finger to move. Your engine fires by itself.",
        features: ["One-finger control", "10 waves", "Cover that gets chewed away", "Three speeds, starting at Gentle", "Works with no internet after the first visit"],
        runs: "iPad (Safari) or any browser", made: "JavaScript, Canvas, Web Audio", link: "/tin-locusts/",
        needs: "Made for an iPad. Works in any browser. No app, no account." },
      mothlight: { name: "Mothlight Junction", colour: "gold", status: "ready", genre: "GAMES", access: "browser",
        tagline: "Giant moths. One finger. No hurry.",
        about: "Moon-moths want the lamps at a little railway station. Slide one finger to move the lamp trolley. It fires by itself, helps with the aim and stops if you nod off.",
        features: ["One-finger control", "12 nights and a Duchess", "Three speeds, starting at Gentle", "Saves your place", "Works with no internet after the first visit"],
        runs: "iPad (Safari) or any browser", made: "JavaScript, Canvas, Web Audio", link: "/mothlight-junction/",
        needs: "Made for an iPad. Works in any browser. No app, no account." },
      tapcard: { name: "Hologram Tap Card", colour: "mint", status: "ready", genre: "B.SEVEN", access: "request",
        tagline: "Tap a phone. Meet b.seven.",
        about: "An NFC business card that opens an arcade-style page. Edit it from your phone with no code.",
        features: ["Five designs", "Edit from your phone", "Music and voice clips"],
        runs: "Any phone with NFC", made: "HTML, CSS, JavaScript" },
      dust: { name: "Dirty Bastards", colour: "coral", status: "testing", genre: "GAMES", access: "browser",
        tagline: "Adult rally racing. Easy to slide.",
        about: "Arcade rally for adults. Slide through bush, outback and alpine stages with a co-driver who does not like you.",
        features: ["Two looks: cel shaded or arcade", "Three stages: bush, outback and alpine", "Race the clock or race the locals", "A three-stage cup", "Four cars"],
        runs: "Browser on a computer", made: "JavaScript, three.js, Blender", link: "/play/dirty-bastards/",
        needs: "Computer with a keyboard or controller. 37 MB download. Adult humour." },
      ragdolls: { name: "Ragdolls Revenge", colour: "gold", status: "testing", genre: "GAMES", access: "browser",
        tagline: "One big bloke against a whole street.",
        about: "A big bearded bloke is having a bad day on a crowded street. Slapstick, dark jokes, no gore. The ones you punch come back for you.",
        features: ["One street with 298 townsfolk", "Ragdoll physics", "14 goals", "Four powers, including yell and burp"],
        runs: "Browser on a computer", made: "JavaScript, three.js, Rapier physics", link: "/play/ragdolls-revenge/",
        needs: "Computer with a keyboard or controller. 37 MB download. For adults." },
      lazyriver: { name: "Turbo Lazy River", colour: "blue", status: "testing", genre: "GAMES", access: "browser",
        tagline: "The less you do, the more you score.",
        about: "Sit in a rubber ring and go down the river. Doing nothing scores. Paddling is the panic button.",
        features: ["Seven stages with forks and whirlpools", "Crocs and sharks", "Four riders", "Nod off for double points"],
        runs: "Browser on a computer", made: "JavaScript, three.js, Blender", link: "/play/lazy-river/",
        needs: "Computer with a keyboard or controller. 13 MB download." },
      halogen: { name: "Halogen", colour: "amber", status: "testing", genre: "GAMES", access: "browser",
        tagline: "Top-down kart battles, with friends.",
        about: "Top-down battle karting in a dark hall. Up to 8 karts, on your own or online with friends.",
        features: ["Up to 8 karts", "Item slots and drift boosts", "Online rooms", "Several tracks, one of them wet"],
        runs: "Browser on a computer", made: "JavaScript, three.js, PeerJS", link: "/play/halogen/",
        needs: "Computer with a keyboard or controller. 9 MB download." },
      skydrift: { name: "Skydrift", colour: "pink", status: "testing", genre: "GAMES", access: "browser",
        tagline: "A calm paper plane over 24 places.",
        about: "An endless, gentle flight in a cut-paper world. Fly in any direction, find 24 places, ride the breezes. Nothing can go wrong.",
        features: ["24 places to find", "Breezes that lift and carry", "No way to lose", "Works with most controllers"],
        runs: "Browser on a computer", made: "three.js, Web Audio, Gamepad API", link: "/play/skydrift/",
        needs: "Computer with a keyboard or controller. 4 MB download." },
      handforest: { name: "Hand Forest", colour: "mint", status: "testing", genre: "GAMES", access: "browser",
        tagline: "Hunt magical creatures with your bare hands.",
        about: "A magic forest you play with hand shapes. Make a finger gun, scissors or a spell, and your webcam does the rest. Your camera picture stays on your computer.",
        features: ["Finger gun, scissors and spells", "Six levels", "Blood or flowers: you choose", "Keyboard and mouse also work"],
        runs: "Chrome or Edge on a computer", made: "three.js, MediaPipe", link: "/play/hand-forest/",
        needs: "Computer with a webcam, or a keyboard and mouse. 27 MB download." },
      sprocket: { name: "Sprocket", colour: "blue", status: "testing", genre: "DESK TOY", access: "browser",
        tagline: "A useless robot for your desk.",
        about: "An 8-bit robot that potters about on a spare tablet. It waters a plastic plant. It has no useful features, on purpose.",
        features: ["8-bit pixel robot", "Full screen on a spare tablet", "Useful features: 0"],
        runs: "Any browser", made: "One web page", link: "/play/sprocket/",
        needs: "Any phone, tablet or computer." },
      grass: { name: "Get Off My Grass", colour: "mint", status: "testing", genre: "GAMES", access: "request",
        tagline: "A card game for mates. Dry, adult humour.",
        about: "A back-room card game for 2 to 6 adults. A guided first game teaches the rules, then you play the bots or your friends.",
        features: ["Guided first game", "Six bots", "Online rooms with voice chat", "Phone, tablet, computer or controller"],
        runs: "Browser", made: "JavaScript, three.js, PeerJS",
        needs: "Adults only. Ask and I will send you a link." },
      redactor: { name: "Redactor", colour: "coral", status: "secret", genre: "PRIVACY", access: "private",
        tagline: "Black bars, on demand.",
        about: "Finds the private bits in a document and blacks them out before anything leaves the building. It runs on your own machine, so the private bits never travel.",
        features: ["Runs locally", "Check every redaction before release", "Keeps the original untouched"],
        runs: "Windows PC", made: "Python" },
      pinball: { name: "Virtual Pinball Tune-up", colour: "gold", status: "testing", genre: "GAMES", access: "private",
        tagline: "A home pinball cabinet, tuned for speed.",
        about: "A full-size virtual pinball cabinet, tuned up. Sharper 1080p playfield and backglass, faster table loads, a cleaner menu, and every fix is one click to apply and one click to undo.",
        features: ["One-click apply and undo", "Run the cabinet's menus from the PC", "Load times tested one change at a time", "Start button mapped properly"],
        runs: "Pinball cabinet PC", made: "Batch, PowerShell, patience" },
      firestick: { name: "Fire Stick Tune-up", colour: "amber", status: "testing", genre: "HOME TECH", access: "request",
        tagline: "Less tracking. Fewer ads. Faster stick.",
        about: "A push-button kit that tunes a streaming stick over adb. It turns off tracking, trims the bloat, blocks ads with private DNS and keeps a log of every change, so all of it can be undone.",
        features: ["One .bat, simple menus", "Full undo log", "Re-check after updates", "Custom home screen and wallpaper"],
        runs: "Windows PC + Fire TV Stick", made: "Python, adb" },
      mypc: { name: "MyPC Tools", colour: "mint", status: "ready", genre: "HOME TECH", access: "request",
        tagline: "Know your PC. Map your network.",
        about: "Double-click tools that audit a Windows PC and map the home network. Health report, a picture of every device on the network and a safe debloat, all saved as plain reports you can read.",
        features: ["PC health audit", "Network map", "Safe debloat", "Plain-English reports"],
        runs: "Windows 11", made: "PowerShell, Python" },
      fitcoach: { name: "FitCoach", colour: "pink", status: "testing", genre: "ANDROID", access: "request",
        tagline: "A personal trainer in your pocket.",
        about: "An Android app for training at home. The camera counts your reps, the rest timer runs itself and your weekly goal sits up front. Black, Miami blue and pink, as all things should be.",
        features: ["Camera rep counter", "Auto rest timer", "Weekly goal up front", "Trainer-day log", "Import a plan", "Body check-ins"],
        runs: "Android", made: "Kotlin, on-device pose detection" },
      hoarder: { name: "Hoarder Seller", colour: "gold", status: "testing", genre: "DESKTOP", access: "request",
        tagline: "Turn a pile of stuff into sale listings.",
        about: "Drop in a zip of photos. The desktop app works out what each item is and writes the sale listing for you: title, description and a price guide. It runs on a free local model, so your photos stay on your PC.",
        features: ["Photo zip in, listings out", "Reads each item from its photos", "Free local model", "Windows installer"],
        runs: "Windows PC", made: "Python, Ollama" },
      memodrop: { name: "Memo Drop", colour: "blue", status: "testing", genre: "ANDROID", access: "request",
        tagline: "Say it once. It lands in the right list.",
        about: "Speak or type a memo on your phone. It syncs to the PC, where a local AI files it into the right project's to-do or ideas list. No cloud inbox, no reply needed. One log line comes back.",
        features: ["Phone app has no internet permission", "Sorted by a local model", "Syncs with Syncthing", "Twice-daily tidy-up"],
        runs: "Android + Windows PC", made: "Java, Python, Ollama" },
      nightflip: { name: "Night Flip Clock", colour: "coral", status: "testing", genre: "ANDROID", access: "store",
        tagline: "StandBy mode, for Android.",
        about: "An ultra-dim bedside clock for an Android phone on a charging stand. Flip-clock faces, a red night look, weather and music controls, and the phone never has to leave portrait lock.",
        features: ["Seven clock faces", "Red night look", "Weather + media", "Quick Settings tile", "Material You, Cupertino or Retro settings"],
        runs: "Android 14+", made: "Kotlin, Jetpack Compose" },
      emoji: { name: "Insert Emoji", colour: "mint", status: "testing", genre: "ANDROID", access: "store",
        tagline: "Emoji in. Words out.",
        about: "An Android text action. Select text in any app, tap Emoji → Brackets, and every emoji turns into plain words like [Grinning Face Emoji]. Handy for screen readers, logs and systems that choke on emoji.",
        features: ["Works in any app", "Custom tags too", "Read-only fields go to the clipboard", "Tiny and offline"],
        runs: "Android", made: "Kotlin" }
    },
    tileOrder: [],                           // set by admin.html when Blake moves a tile
    /* hud, coin, games, footer, music and projects are only used by flight.html and project.html */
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
  /* tiles as an ordered list. A tile missing from tileOrder (new in the code) lands after its neighbour. */
  function tiles(site) {
    const ids = Object.keys(site.tiles), order = site.tileOrder.filter(id => ids.includes(id));
    ids.forEach((id, i) => { if (!order.includes(id)) order.splice(i ? order.indexOf(ids[i - 1]) + 1 : 0, 0, id); });
    return order.map(id => ({ ...site.tiles[id], id }));
  }
  window.B7 = { DEFAULTS, THEMES, merge, tiles, load, applyTheme, esc, safeUrl };
})();
