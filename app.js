/**
 * WINJO Digital — Landscaping template · app.js
 * Reads window.SITE_CONFIG (site-config.js) and renders the page.
 * You shouldn't need to edit this file to rebrand the template.
 */
(function () {
  "use strict";
  var C = window.SITE_CONFIG || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };
  var features = C.features || {};
  var contact = C.contact || {};
  var telHref = "tel:" + (contact.phoneLink || String(contact.phone || "").replace(/\s/g, ""));

  /* ---------------------------------------------------------------- Icons */
  var S = 'fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"';
  var ICONS = {
    phone: '<svg viewBox="0 0 24 24" ' + S + ' aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z"/></svg>',
    whatsapp: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.5l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.8-1.2 2.2 2.2 0 0 0 .1-1.2c0-.1-.2-.2-.5-.3z"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" ' + S + ' aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
    check: '<svg viewBox="0 0 24 24" ' + S + ' aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
    menu: '<svg viewBox="0 0 24 24" ' + S + ' aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
    close: '<svg viewBox="0 0 24 24" ' + S + ' aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>',
    plan: '<svg viewBox="0 0 24 24" ' + S + ' aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 14h8v7M11 9h10M15 3v6"/></svg>',
    shield: '<svg viewBox="0 0 24 24" ' + S + ' aria-hidden="true"><path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6l8-3z"/><path d="M8.5 12l2.5 2.5 4.5-5"/></svg>',
    award: '<svg viewBox="0 0 24 24" ' + S + ' aria-hidden="true"><circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 22l5-2.5L17 22l-1.5-8"/></svg>',
    ruler: '<svg viewBox="0 0 24 24" ' + S + ' aria-hidden="true"><path d="M3 17L17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/></svg>',
    leaf: '<svg viewBox="0 0 24 24" ' + S + ' aria-hidden="true"><path d="M5 19c0-8 5-14 15-14 0 10-6 15-14 15"/><path d="M5 19c3-4 6-7 10-9"/></svg>',
    patio: '<svg viewBox="0 0 24 24" ' + S + ' aria-hidden="true"><path d="M3 8l9-4 9 4-9 4z"/><path d="M3 13l9 4 9-4M3 17.5l9 4 9-4"/></svg>',
    driveway: '<svg viewBox="0 0 24 24" ' + S + ' aria-hidden="true"><path d="M6 21L9 3h6l3 18z"/><path d="M12 6v2M12 11v2M12 16v2"/></svg>',
    garden: '<svg viewBox="0 0 24 24" ' + S + ' aria-hidden="true"><path d="M12 21v-7"/><circle cx="12" cy="9" r="5"/><path d="M4 21h16M7 18c0-2 1-3 2-3M17 18c0-2-1-3-2-3"/></svg>',
    grass: '<svg viewBox="0 0 24 24" ' + S + ' aria-hidden="true"><path d="M3 20h18"/><path d="M6 20c0-4-1-6-3-8M9 20c0-5 0-8-1-11M12 20c0-6 1-9 2-12M15 20c0-4 1-7 3-9M18 20c0-3 2-5 3-6"/></svg>',
    fence: '<svg viewBox="0 0 24 24" ' + S + ' aria-hidden="true"><path d="M4 21V8l2-3 2 3v13M10 21V8l2-3 2 3v13M16 21V8l2-3 2 3v13"/><path d="M2 11h20M2 17h20"/></svg>',
    wall: '<svg viewBox="0 0 24 24" ' + S + ' aria-hidden="true"><rect x="3" y="5" width="18" height="15" rx="1"/><path d="M3 10h18M3 15h18M9 5v5M15 5v5M6 10v5M12 10v5M18 10v5M9 15v5M15 15v5"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" ' + S + ' aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>'
  };
  var icon = function (n) { return ICONS[n] || ICONS.leaf; };

  /* -------------------------------------------------- Plan illustrations */
  // Top-down garden / hardscape plans drawn as SVG (no external images).
  function tree(x, y, r, fill) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="' + fill + '"/>' +
      '<circle cx="' + (x - r * 0.25) + '" cy="' + (y - r * 0.25) + '" r="' + (r * 0.55) + '" fill="rgba(255,255,255,0.10)"/>';
  }
  function shrub(x, y, r) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + r + '" fill="#3E7355"/><circle cx="' + (x + r * 0.5) + '" cy="' + (y + r * 0.3) + '" r="' + (r * 0.7) + '" fill="#4C8463"/>';
  }
  function grid(x, y, w, h, cols, rows, stroke) {
    var s = "", i;
    for (i = 1; i < cols; i++) s += '<line x1="' + (x + (w / cols) * i) + '" y1="' + y + '" x2="' + (x + (w / cols) * i) + '" y2="' + (y + h) + '"/>';
    for (i = 1; i < rows; i++) s += '<line x1="' + x + '" y1="' + (y + (h / rows) * i) + '" x2="' + (x + w) + '" y2="' + (y + (h / rows) * i) + '"/>';
    return '<g stroke="' + stroke + '" stroke-width="1.2">' + s + "</g>";
  }
  function blocks(x, y, w, h, cols, rows) {
    var s = "", r, c, bw = w / cols, bh = h / rows;
    for (r = 0; r < rows; r++) {
      var off = r % 2 ? -bw / 2 : 0;
      for (c = -1; c <= cols; c++) {
        var bx = x + c * bw + off;
        if (bx + bw <= x || bx >= x + w) continue;
        var cx = Math.max(bx, x), cw = Math.min(bx + bw, x + w) - cx;
        s += '<rect x="' + (cx + 0.8) + '" y="' + (y + r * bh + 0.8) + '" width="' + Math.max(cw - 1.6, 0) + '" height="' + (bh - 1.6) + '" rx="1" fill="' + ((r + c) % 3 === 0 ? "#4A4F52" : "#3B4043") + '"/>';
      }
    }
    return s;
  }
  function speckles(x, y, w, h, n, seed) {
    var s = "", i, a = seed || 7;
    for (i = 0; i < n; i++) {
      a = (a * 9301 + 49297) % 233280; var rx = x + (a / 233280) * w;
      a = (a * 9301 + 49297) % 233280; var ry = y + (a / 233280) * h;
      a = (a * 9301 + 49297) % 233280; var col = ["#E8C98F", "#8C6A3E", "#F3E6CC", "#B98B52"][Math.floor((a / 233280) * 4)];
      s += '<circle cx="' + rx.toFixed(1) + '" cy="' + ry.toFixed(1) + '" r="1.6" fill="' + col + '" opacity="0.85"/>';
    }
    return s;
  }
  var GRASS = "#6E9A5B", GRASS_DK = "#5E8A4E", SOIL = "#8A6A4B", PATH = "#D9CBB0", PORC = "#CFC8BA", PORC_LINE = "#B3AB9C";

  var ART = {
    hero: function () {
      return '<svg viewBox="0 0 400 440" role="img" aria-label="Illustrated top-down garden plan with patio, lawn and planting">' +
        '<rect width="400" height="440" rx="14" fill="#22472F"/>' +
        '<g stroke="rgba(255,255,255,0.05)" stroke-width="1">' + gridLines(400, 440, 40) + "</g>" +
        // house
        '<rect x="30" y="22" width="340" height="70" rx="4" fill="#E9E2D2"/>' +
        '<text x="200" y="63" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="12" letter-spacing="3" fill="#6B7568">HOUSE</text>' +
        // patio
        '<rect x="30" y="100" width="210" height="120" fill="' + PORC + '"/>' + grid(30, 100, 210, 120, 3, 2, PORC_LINE) +
        // pergola lines
        '<g stroke="#9A7240" stroke-width="3" opacity="0.7"><line x1="40" y1="108" x2="40" y2="212"/><line x1="100" y1="108" x2="100" y2="212"/><line x1="160" y1="108" x2="160" y2="212"/><line x1="36" y1="112" x2="236" y2="112"/></g>' +
        // table
        '<rect x="95" y="140" width="70" height="40" rx="6" fill="#8B5E34"/><circle cx="80" cy="160" r="9" fill="#A8743F"/><circle cx="180" cy="160" r="9" fill="#A8743F"/><circle cx="130" cy="128" r="9" fill="#A8743F"/><circle cx="130" cy="192" r="9" fill="#A8743F"/>' +
        // side border
        '<rect x="250" y="100" width="120" height="120" rx="6" fill="' + SOIL + '"/>' +
        shrub(280, 130, 16) + shrub(330, 125, 20) + tree(310, 180, 24, "#2F5A43") + shrub(272, 190, 13) +
        // lawn
        '<path d="M30 232 H370 V360 Q370 372 358 372 H42 Q30 372 30 360 Z" fill="' + GRASS + '"/>' +
        '<g stroke="' + GRASS_DK + '" stroke-width="10" opacity="0.35"><line x1="30" y1="250" x2="370" y2="250"/><line x1="30" y1="280" x2="370" y2="280"/><line x1="30" y1="310" x2="370" y2="310"/><line x1="30" y1="340" x2="370" y2="340"/></g>' +
        // stepping path
        '<g fill="' + PATH + '"><rect x="112" y="222" width="26" height="18" rx="3"/><rect x="118" y="252" width="26" height="18" rx="3"/><rect x="112" y="282" width="26" height="18" rx="3"/></g>' +
        tree(330, 330, 28, "#2F5A43") +
        // bottom border
        '<rect x="30" y="382" width="340" height="38" rx="6" fill="' + SOIL + '"/>' +
        shrub(60, 400, 12) + shrub(110, 402, 10) + shrub(170, 400, 13) + shrub(230, 401, 11) + shrub(290, 400, 13) + shrub(345, 401, 10) +
        '<g fill="#E4B15E"><circle cx="85" cy="398" r="3"/><circle cx="140" cy="404" r="3"/><circle cx="200" cy="397" r="3"/><circle cx="260" cy="403" r="3"/><circle cx="318" cy="398" r="3"/></g>' +
        "</svg>";
    },
    patio: function () {
      return frame("Porcelain patio plan",
        '<rect x="0" y="0" width="400" height="60" fill="#E9E2D2"/>' +
        '<rect x="30" y="70" width="340" height="170" fill="' + PORC + '"/>' + grid(30, 70, 340, 170, 4, 2, PORC_LINE) +
        '<g stroke="#9A7240" stroke-width="4" opacity="0.75"><line x1="40" y1="76" x2="40" y2="236"/><line x1="125" y1="76" x2="125" y2="236"/><line x1="210" y1="76" x2="210" y2="236"/></g>' +
        '<rect x="250" y="110" width="80" height="80" rx="40" fill="#8B5E34"/><circle cx="236" cy="150" r="10" fill="#A8743F"/><circle cx="344" cy="150" r="10" fill="#A8743F"/>' +
        '<rect x="30" y="250" width="340" height="40" fill="' + GRASS + '"/>' +
        '<rect x="20" y="20" width="0" height="0" fill="none"/>');
    },
    terrace: function () {
      return frame("Sandstone terrace plan",
        '<rect x="0" y="0" width="400" height="50" fill="#E9E2D2"/>' +
        '<rect x="40" y="60" width="320" height="150" fill="#D8B98A"/>' +
        '<g stroke="#BE9C6C" stroke-width="1.4">' + randomPaving() + "</g>" +
        '<rect x="140" y="100" width="120" height="60" rx="8" fill="#6B4A2B"/>' +
        '<rect x="20" y="220" width="360" height="34" rx="5" fill="' + SOIL + '"/>' + shrub(60, 237, 12) + shrub(130, 237, 11) + shrub(270, 237, 12) + shrub(340, 237, 11) +
        '<rect x="20" y="262" width="360" height="28" fill="' + GRASS + '"/>');
    },
    resin: function () {
      return frame("Resin bound driveway plan",
        '<rect x="0" y="0" width="400" height="300" fill="#5E8A4E"/>' +
        '<rect x="0" y="0" width="400" height="46" fill="#CFC6B5"/>' +
        '<text x="200" y="29" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" letter-spacing="3" fill="#6B7568">ROAD</text>' +
        '<rect x="70" y="46" width="260" height="254" fill="#C9A46A"/>' + speckles(72, 48, 256, 250, 420, 11) +
        '<rect x="62" y="46" width="10" height="254" fill="#8E8B84"/>' + '<rect x="328" y="46" width="10" height="254" fill="#8E8B84"/>' +
        '<g fill="#6F6C66">' + settRow(62) + settRow(328) + "</g>" +
        '<rect x="150" y="0" width="100" height="46" fill="#E9E2D2" opacity="0"/>');
    },
    driveway: function () {
      return frame("Block paved driveway plan",
        '<rect x="0" y="0" width="400" height="300" fill="#5E8A4E"/>' +
        '<rect x="0" y="0" width="400" height="46" fill="#CFC6B5"/>' +
        '<text x="200" y="29" text-anchor="middle" font-family="Plus Jakarta Sans, sans-serif" font-size="11" letter-spacing="3" fill="#6B7568">ROAD</text>' +
        '<rect x="80" y="46" width="240" height="254" fill="#2F3336"/>' + blocks(84, 50, 232, 246, 8, 16) +
        '<rect x="80" y="46" width="8" height="254" fill="#B9B2A4"/><rect x="312" y="46" width="8" height="254" fill="#B9B2A4"/>' +
        '<rect x="80" y="270" width="240" height="8" fill="#B9B2A4"/>');
    },
    garden: function () {
      return frame("Full garden makeover plan",
        '<rect width="400" height="300" fill="#2A5238"/>' +
        '<rect x="0" y="0" width="400" height="44" fill="#E9E2D2"/>' +
        '<rect x="20" y="54" width="170" height="90" fill="' + PORC + '"/>' + grid(20, 54, 170, 90, 3, 2, PORC_LINE) +
        '<rect x="205" y="54" width="175" height="90" rx="6" fill="' + SOIL + '"/>' + shrub(235, 84, 15) + tree(320, 100, 26, "#35684A") + shrub(270, 120, 12) +
        '<rect x="20" y="156" width="360" height="100" rx="30" fill="' + GRASS + '"/>' +
        '<g fill="' + PATH + '"><rect x="90" y="146" width="24" height="16" rx="3"/><rect x="96" y="172" width="24" height="16" rx="3"/></g>' +
        '<circle cx="300" cy="206" r="22" fill="#3E7355"/>' +
        '<rect x="20" y="266" width="360" height="24" rx="5" fill="' + SOIL + '"/>' +
        '<g fill="#E4B15E"><circle cx="60" cy="278" r="3"/><circle cx="130" cy="278" r="3"/><circle cx="200" cy="278" r="3"/><circle cx="270" cy="278" r="3"/><circle cx="340" cy="278" r="3"/></g>');
    },
    grass: function () {
      return frame("Low-maintenance garden plan",
        '<rect width="400" height="300" fill="#2A5238"/>' +
        '<rect x="0" y="0" width="400" height="40" fill="#E9E2D2"/>' +
        '<g stroke="#A9824F" stroke-width="3"><line x1="10" y1="40" x2="10" y2="300"/><line x1="390" y1="40" x2="390" y2="300"/><line x1="10" y1="292" x2="390" y2="292"/></g>' +
        '<rect x="24" y="52" width="352" height="180" rx="14" fill="#7BA866"/>' +
        '<g stroke="#6C9A58" stroke-width="12" opacity="0.45"><line x1="24" y1="80" x2="376" y2="80"/><line x1="24" y1="120" x2="376" y2="120"/><line x1="24" y1="160" x2="376" y2="160"/><line x1="24" y1="200" x2="376" y2="200"/></g>' +
        '<path d="M150 232 L170 300 H230 L250 232 Z" fill="' + PORC + '"/>' +
        '<rect x="24" y="244" width="110" height="36" rx="5" fill="' + SOIL + '"/>' + shrub(50, 262, 12) + shrub(100, 262, 11) +
        '<rect x="266" y="244" width="110" height="36" rx="5" fill="' + SOIL + '"/>' + shrub(300, 262, 11) + shrub(350, 262, 12));
    },
    decking: function () {
      return frame("Decking plan",
        '<rect width="400" height="300" fill="' + GRASS + '"/>' +
        '<rect x="30" y="30" width="340" height="200" fill="#B98A55"/>' +
        '<g stroke="#9C7040" stroke-width="2">' + deckLines() + "</g>" +
        '<rect x="30" y="240" width="340" height="40" fill="' + SOIL + '"/>');
    }
  };
  function gridLines(w, h, step) {
    var s = "", i;
    for (i = step; i < w; i += step) s += '<line x1="' + i + '" y1="0" x2="' + i + '" y2="' + h + '"/>';
    for (i = step; i < h; i += step) s += '<line x1="0" y1="' + i + '" x2="' + w + '" y2="' + i + '"/>';
    return s;
  }
  function settRow(x) {
    var s = "", y;
    for (y = 50; y < 300; y += 12) s += '<rect x="' + (x + 1.5) + '" y="' + y + '" width="7" height="9" rx="1"/>';
    return s;
  }
  function randomPaving() {
    var s = "", y, x, a = 3;
    for (y = 60; y < 210; y += 30) s += '<line x1="40" y1="' + y + '" x2="360" y2="' + y + '"/>';
    for (y = 60; y < 210; y += 30) {
      for (x = 40; x < 360; x += 40 + ((a = (a * 7) % 23))) {
        s += '<line x1="' + x + '" y1="' + y + '" x2="' + x + '" y2="' + (y + 30) + '"/>';
      }
    }
    return s;
  }
  function deckLines() {
    var s = "", y;
    for (y = 40; y < 230; y += 12) s += '<line x1="30" y1="' + y + '" x2="370" y2="' + y + '"/>';
    return s;
  }
  function frame(label, inner) {
    return '<svg viewBox="0 0 400 300" role="img" aria-label="' + esc(label) + ' (illustration)"><rect width="400" height="300" fill="#24492F"/>' + inner + "</svg>";
  }

  /* ------------------------------------------------------------- Theme */
  function applyTheme() {
    var t = C.theme || {}, c = t.colors || {}, f = t.fonts || {}, r = document.documentElement.style;
    var map = { primary: "--primary", primaryDark: "--primary-dark", primarySoft: "--primary-soft", background: "--bg", surface: "--surface", accent: "--accent", accentSoft: "--accent-soft", text: "--text", muted: "--muted", line: "--line" };
    Object.keys(map).forEach(function (k) { if (c[k]) r.setProperty(map[k], c[k]); });
    if (f.heading) r.setProperty("--font-heading", f.heading);
    if (f.body) r.setProperty("--font-body", f.body);
    if (t.radius) r.setProperty("--radius", t.radius);
    if (f.googleFontsUrl && !$('link[data-fonts]')) {
      var l = document.createElement("link"); l.rel = "stylesheet"; l.href = f.googleFontsUrl; l.setAttribute("data-fonts", ""); document.head.appendChild(l);
    }
    if (c.primary) { var m = $('meta[name="theme-color"]'); if (m) m.setAttribute("content", c.primary); }
  }

  /* --------------------------------------------------------- Bindings */
  function get(path) {
    return path.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, C);
  }
  function bindText() {
    $$("[data-bind]").forEach(function (el) {
      var v = get(el.getAttribute("data-bind"));
      if (v !== undefined && v !== null) el.textContent = v;
    });
    $$("[data-bind-href]").forEach(function (el) {
      var k = el.getAttribute("data-bind-href");
      if (k === "tel") el.setAttribute("href", telHref);
      else if (k === "whatsapp") el.setAttribute("href", waLink("Hi, I'd like to book a free garden survey."));
      else if (k === "email") el.setAttribute("href", "mailto:" + (contact.email || ""));
    });
  }
  function waLink(text) {
    return "https://wa.me/" + (contact.whatsappLink || "") + "?text=" + encodeURIComponent(text);
  }

  /* ----------------------------------------------------------- Render */
  function renderChrome() {
    var b = C.brand || {}, t = C.template || {};
    document.title = (C.seo && C.seo.title) || document.title;
    var md = $('meta[name="description"]'); if (md && C.seo && C.seo.description) md.setAttribute("content", C.seo.description);
    var banner = $("#preview-banner");
    if (banner) { if (t.isPreview) { banner.hidden = false; banner.innerHTML = "<strong>Template preview:</strong> " + esc(String(t.bannerText || "").replace(/^WINJO Digital Template Preview\s*[—-]\s*/, "")); } else banner.hidden = true; }
    $$(".brand-mark").forEach(function (el) { el.textContent = b.logoInitials || ""; });
    var nav = $("#site-nav");
    if (nav) nav.innerHTML = (C.nav || []).map(function (n) { return '<a href="' + esc(n.href) + '">' + esc(n.label) + "</a>"; }).join("");

    var heroArt = $("#hero-art");
    var heroCfg = C.hero || {};
    if (heroArt) {
      if (heroCfg.image) {
        heroArt.innerHTML = '<img class="hero-photo" src="' + esc(heroCfg.image) + '" alt="' + esc(heroCfg.imageAlt || "") + '" width="1300" height="867" fetchpriority="high" decoding="async">';
        var cap = $(".plan-caption"); if (cap) cap.hidden = true;
        var pc = $(".plan-card"); if (pc) pc.classList.add("plan-card--photo");
      } else heroArt.innerHTML = ART.hero();
    }
    var hl = $("#hero-highlights");
    if (hl) hl.innerHTML = ((C.hero && C.hero.highlights) || []).map(function (h) { return "<div><strong>" + esc(h.value) + "</strong><span>" + esc(h.label) + "</span></div>"; }).join("");

    var tg = $("#trust-grid");
    if (tg) tg.innerHTML = (C.trust || []).map(function (x) {
      return '<div class="trust-item"><span class="trust-icon">' + icon(x.icon) + "</span><div><strong>" + esc(x.title) + "</strong><span>" + esc(x.text) + "</span></div></div>";
    }).join("");
  }

  function renderServices() {
    var g = $("#services-grid"); if (!g) return;
    g.innerHTML = (C.services || []).map(function (s) {
      return '<article class="service-card reveal"><span class="service-icon">' + icon(s.icon) + "</span><h3>" + esc(s.title) + "</h3><p>" + esc(s.text) + "</p>" +
        '<a class="service-link" href="' + esc(s.href || "#estimator") + '">Get a quote ' + icon("arrow") + "</a></article>";
    }).join("");
  }

  function renderPortfolio() {
    var sec = $("#portfolio"); if (!sec) return;
    if (features.portfolio === false) { sec.hidden = true; return; }
    var f = $("#filters"), g = $("#portfolio-grid");
    f.innerHTML = (C.portfolioFilters || []).map(function (x, i) {
      return '<button type="button" class="filter-btn" data-filter="' + esc(x.id) + '" aria-pressed="' + (i === 0) + '">' + esc(x.label) + "</button>";
    }).join("");
    var labels = {}; (C.portfolioFilters || []).forEach(function (x) { labels[x.id] = x.label; });
    g.innerHTML = (C.portfolio || []).map(function (p) {
      var art = p.image
        ? '<img src="' + esc(p.image) + '" alt="' + esc(p.alt || p.title) + '" loading="lazy" decoding="async" width="1200" height="800">'
        : (ART[p.art] || ART.garden)();
      return '<article class="project reveal" data-category="' + esc(p.category) + '"><div class="project-art">' + art + '</div><div class="project-body">' +
        '<div class="project-meta"><span>' + esc(labels[p.category] || p.category) + "</span><span>" + esc(p.location) + "</span></div>" +
        "<h3>" + esc(p.title) + "</h3><p>" + esc(p.detail) + "</p></div></article>";
    }).join("");
    f.addEventListener("click", function (e) {
      var btn = e.target.closest(".filter-btn"); if (!btn) return;
      $$(".filter-btn", f).forEach(function (b) { b.setAttribute("aria-pressed", String(b === btn)); });
      var id = btn.getAttribute("data-filter"), shown = 0;
      $$(".project", g).forEach(function (p) {
        var show = id === "all" || p.getAttribute("data-category") === id;
        p.hidden = !show; if (show) { shown++; p.classList.add("is-visible"); }
      });
      var empty = $("#portfolio-empty"); if (empty) empty.hidden = shown > 0;
    });
  }

  function renderProcess() {
    var g = $("#process-grid"); if (!g) return;
    g.innerHTML = (((C.process || {}).steps) || []).map(function (s, i) {
      return '<div class="process-step reveal"><div class="process-num">0' + (i + 1) + "</div><h3>" + esc(s.title) + "</h3><p>" + esc(s.text) + "</p></div>";
    }).join("");
  }

  function renderReviews() {
    var sec = $("#reviews"); if (!sec) return;
    if (features.reviews === false) { sec.hidden = true; return; }
    $("#reviews-grid").innerHTML = (C.reviews || []).map(function (r) {
      return '<figure class="review reveal"><div class="stars" aria-label="5 out of 5 stars">★★★★★</div><blockquote>“' + esc(r.text) + '”</blockquote>' +
        "<figcaption><strong>" + esc(r.name) + "</strong>" + esc(r.place) + "</figcaption></figure>";
    }).join("");
  }

  function renderAreas() {
    var sec = $("#areas"); if (!sec) return;
    if (features.areas === false) { sec.hidden = true; return; }
    $("#town-list").innerHTML = (((C.areas || {}).towns) || []).map(function (t) { return "<li>" + esc(t) + "</li>"; }).join("");
  }

  function renderFaq() {
    var sec = $("#faq"); if (!sec) return;
    if (features.faq === false) { sec.hidden = true; return; }
    $("#faq-list").innerHTML = (C.faqs || []).map(function (f, i) {
      return '<details class="faq-item"' + (i === 0 ? " open" : "") + "><summary>" + esc(f.q) + '</summary><div class="faq-a"><p>' + esc(f.a) + "</p></div></details>";
    }).join("");
  }

  function renderFooter() {
    var fl = $("#footer-links");
    if (fl) fl.innerHTML = (C.nav || []).map(function (n) { return '<li><a href="' + esc(n.href) + '">' + esc(n.label) + "</a></li>"; }).join("");
    var fc = $("#footer-contact");
    if (fc) {
      fc.innerHTML = '<li><a href="' + telHref + '">' + esc(contact.phone) + "</a></li>" +
        (features.whatsapp !== false ? '<li><a href="' + waLink("Hi, I'd like a landscaping quote.") + '" rel="noopener" target="_blank">WhatsApp ' + esc(contact.whatsapp) + "</a></li>" : "") +
        (contact.email ? '<li><a href="mailto:' + esc(contact.email) + '">' + esc(contact.email) + "</a></li>" : "") +
        "<li>" + esc(contact.addressLocality) + ", " + esc(contact.addressRegion) + "</li><li>" + esc(contact.hours) + "</li>";
    }
    $("#year").textContent = new Date().getFullYear();

    var mb = $("#mobile-bar");
    if (mb) {
      if (features.stickyMobileBar === false) { mb.remove(); }
      else {
        mb.innerHTML = '<a class="mb-call" href="' + telHref + '">' + icon("phone") + 'Call</a>' +
          (features.whatsapp !== false ? '<a class="mb-wa" href="' + waLink("Hi, I'd like a landscaping quote.") + '" target="_blank" rel="noopener">' + icon("whatsapp") + "WhatsApp</a>" : "") +
          '<a class="mb-cta" href="#estimator">' + icon("calendar") + "Free Survey</a>";
        document.body.classList.add("has-mobile-bar");
      }
    }
    if (features.whatsapp === false) $$("[data-whatsapp]").forEach(function (el) { el.hidden = true; });
  }

  /* --------------------------------------------------------- Estimator */
  function initEstimator() {
    var sec = $("#estimator"); if (!sec) return;
    if (features.estimator === false) { sec.hidden = true; return; }
    var E = C.estimator || {};
    var types = E.projectTypes || [];
    var state = { type: types[0], area: types[0] ? types[0].defaultArea : 0, access: (E.accessOptions || [])[0], prep: (E.prepOptions || [])[0], step: 1 };
    var form = $("#est-form");

    $("#est-types").innerHTML = types.map(function (t, i) {
      return '<div class="choice"><input type="radio" name="projectType" id="pt-' + esc(t.id) + '" value="' + esc(t.id) + '"' + (i === 0 ? " checked" : "") + '><label for="pt-' + esc(t.id) + '"><span class="choice-icon">' + icon(t.icon) + "</span><strong>" + esc(t.label) + "</strong></label></div>";
    }).join("");
    $("#est-access").innerHTML = (E.accessOptions || []).map(function (a, i) {
      return '<div class="choice"><input type="radio" name="access" id="ac-' + esc(a.id) + '" value="' + esc(a.id) + '"' + (i === 0 ? " checked" : "") + '><label for="ac-' + esc(a.id) + '"><strong>' + esc(a.label) + '</strong><span class="txt">' + esc(a.text) + "</span></label></div>";
    }).join("");
    $("#est-prep").innerHTML = (E.prepOptions || []).map(function (a, i) {
      return '<div class="choice"><input type="radio" name="prep" id="pp-' + esc(a.id) + '" value="' + esc(a.id) + '"' + (i === 0 ? " checked" : "") + '><label for="pp-' + esc(a.id) + '"><strong>' + esc(a.label) + '</strong><span class="txt">' + esc(a.text) + "</span></label></div>";
    }).join("");
    $("#est-timeframe").innerHTML = (E.timeframes || []).map(function (t) { return "<option>" + esc(t) + "</option>"; }).join("");

    var slider = $("#est-area");
    function setSliderForType() {
      var t = state.type;
      slider.min = t.min; slider.max = t.max; slider.step = t.step; slider.value = t.defaultArea; state.area = t.defaultArea;
      $("#range-min").textContent = t.min + " " + t.unit; $("#range-max").textContent = t.max + " " + t.unit;
      var presets = [0.2, 0.4, 0.65].map(function (p) { return Math.round((t.min + (t.max - t.min) * p) / t.step) * t.step; });
      var names = ["Small", "Medium", "Large"];
      $("#size-presets").innerHTML = presets.map(function (v, i) { return '<button type="button" class="chip" data-area="' + v + '">' + names[i] + " · ~" + v + " " + t.unit + "</button>"; }).join("");
      updateArea();
    }
    function updateArea() {
      state.area = Number(slider.value);
      var pct = ((state.area - Number(slider.min)) / (Number(slider.max) - Number(slider.min))) * 100;
      slider.style.setProperty("--fill", pct + "%");
      $("#area-output").textContent = state.area + " " + state.type.unit;
      slider.setAttribute("aria-valuetext", state.area + " square metres");
      $$("#size-presets .chip").forEach(function (c) { c.classList.toggle("is-active", Number(c.getAttribute("data-area")) === state.area); });
      updateSummary();
    }
    var gbp = function (n) { return "£" + Math.round(n / 50) * 50 >= 1000 ? "£" + (Math.round(n / 50) * 50).toLocaleString("en-GB") : "£" + (Math.round(n / 50) * 50).toLocaleString("en-GB"); };
    function guide() {
      var f = (state.access && state.access.factor) || 1;
      return gbp(state.type.low * state.area * f) + " – " + gbp(state.type.high * state.area * f);
    }
    function updateSummary() {
      $("#sum-type").textContent = state.type.label;
      $("#sum-area").textContent = state.area + " " + state.type.unit;
      $("#sum-access").textContent = state.access ? state.access.label : "—";
      $("#sum-prep").textContent = state.prep ? state.prep.label : "—";
      var g = $("#est-guide");
      if (E.showGuidePrice === false) g.hidden = true; else { g.hidden = false; $("#guide-value").textContent = guide(); $("#guide-note").textContent = E.guideNote || ""; }
    }
    setSliderForType();

    form.addEventListener("change", function (e) {
      var el = e.target;
      if (el.name === "projectType") { state.type = types.filter(function (t) { return t.id === el.value; })[0] || state.type; setSliderForType(); }
      if (el.name === "access") { state.access = (E.accessOptions || []).filter(function (a) { return a.id === el.value; })[0]; updateSummary(); }
      if (el.name === "prep") { state.prep = (E.prepOptions || []).filter(function (a) { return a.id === el.value; })[0]; updateSummary(); }
    });
    slider.addEventListener("input", updateArea);
    $("#size-presets").addEventListener("click", function (e) {
      var c = e.target.closest(".chip"); if (!c) return;
      slider.value = c.getAttribute("data-area"); updateArea();
    });

    var steps = $$(".est-step", form);
    var progress = $$(".est-progress span");
    function showStep(n, focus) {
      state.step = n;
      steps.forEach(function (s) { s.hidden = Number(s.getAttribute("data-step")) !== n; });
      progress.forEach(function (p, i) { p.classList.toggle("is-done", i < Math.min(n, 4)); });
      $("#est-progress").hidden = n > 4;
      $("#est-nav").hidden = n > 4;
      $("#est-back").hidden = n === 1;
      $("#est-next").hidden = n === 4;
      $("#est-submit").hidden = n !== 4;
      if (focus) { var h = $('.est-step[data-step="' + n + '"] h3'); if (h) { h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true }); } var top = sec.getBoundingClientRect().top; if (top < 0) sec.scrollIntoView({ behavior: "smooth" }); }
    }
    $("#est-next").addEventListener("click", function () { if (state.step < 4) showStep(state.step + 1, true); });
    $("#est-back").addEventListener("click", function () { if (state.step > 1) showStep(state.step - 1, true); });

    function summaryText(d) {
      var lines = [
        "Garden survey request — " + ((C.brand || {}).name || ""),
        "Project: " + state.type.label,
        "Approx. area: " + state.area + " " + state.type.unit,
        "Access: " + (state.access ? state.access.label : ""),
        "Site prep: " + (state.prep ? state.prep.label : "")
      ];
      if (d) {
        lines.push("Name: " + d.name, "Phone: " + d.phone);
        if (d.postcode) lines.push("Postcode: " + d.postcode);
        if (d.timeframe) lines.push("Timeframe: " + d.timeframe);
        if (d.notes) lines.push("Notes: " + d.notes);
      }
      return lines.join("\n");
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (state.step < 4) { showStep(state.step + 1, true); return; }
      var name = $("#est-name"), phone = $("#est-phone"), ok = true;
      [[name, function (v) { return v.trim().length >= 2; }, "Please enter your name."],
       [phone, function (v) { return /^[\d\s+()-]{7,}$/.test(v.trim()); }, "Please enter a phone number we can call you on."]].forEach(function (r) {
        var valid = r[1](r[0].value);
        r[0].setAttribute("aria-invalid", String(!valid));
        var err = $("#" + r[0].id + "-error"); if (err) err.textContent = valid ? "" : r[2];
        if (!valid && ok) { r[0].focus(); ok = false; }
      });
      if (!ok) return;
      var d = { name: name.value.trim(), phone: phone.value.trim(), postcode: $("#est-postcode").value.trim(), timeframe: $("#est-timeframe").value, notes: $("#est-notes").value.trim() };
      var text = summaryText(d);
      $("#result-name").textContent = d.name.split(" ")[0];
      $("#result-summary").textContent = text;
      var wa = $("#result-whatsapp");
      if (features.whatsapp === false) wa.hidden = true; else wa.href = waLink(text);
      $("#result-email").href = "mailto:" + (contact.email || "") + "?subject=" + encodeURIComponent("Garden survey request — " + d.name) + "&body=" + encodeURIComponent(text);
      showStep(5, true);
      sendEnquiry(d);
    });
    function sendEnquiry(d) {
      var status = $("#result-status");
      var phone = contact.phone || "";
      var payload = {
        name: d.name, phone: d.phone, postcode: d.postcode, timeframe: d.timeframe, notes: d.notes,
        projectType: state.type.label, area: state.area + " " + state.type.unit,
        access: state.access ? state.access.label : "", sitePrep: state.prep ? state.prep.label : "",
        business: (C.brand || {}).name || "", page: location.href,
        _hp: ($("#est-hp") || {}).value || ""
      };
      var fail = function () {
        if (status) status.textContent = "Sorry, we couldn't send your request automatically. Please send it on WhatsApp or call " + phone + ".";
      };
      if (!window.fetch) { fail(); return; }
      fetch(E.endpoint || "/api/enquiry", {
        method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload)
      }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, body: j }; }); })
        .then(function (res) {
          if (res.ok && res.body && res.body.ok) {
            if (status) status.textContent = "Your request has been sent. We'll be in touch soon to arrange your free garden survey. You can also send it on WhatsApp.";
          } else fail();
        }).catch(fail);
    }
    $("#est-restart").addEventListener("click", function () { form.reset(); state.type = types[0]; state.access = (E.accessOptions || [])[0]; state.prep = (E.prepOptions || [])[0]; setSliderForType(); showStep(1, true); });
    form.addEventListener("keydown", function (e) { if (e.key === "Enter" && e.target.tagName !== "TEXTAREA" && state.step < 4) { e.preventDefault(); showStep(state.step + 1, true); } });
    showStep(1, false);
  }

  /* ------------------------------------------------------------- Misc */
  function initHeader() {
    var header = $(".site-header"), toggle = $("#nav-toggle"), nav = $("#site-nav");
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    if (!toggle || !nav) return;
    var setOpen = function (open) {
      nav.classList.toggle("is-open", open); document.body.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", String(open)); toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      toggle.innerHTML = icon(open ? "close" : "menu");
    };
    toggle.innerHTML = icon("menu");
    toggle.addEventListener("click", function () { setOpen(!nav.classList.contains("is-open")); });
    nav.addEventListener("click", function (e) { if (e.target.closest("a")) setOpen(false); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") setOpen(false); });
  }

  function initReveal() {
    var els = $$(".reveal");
    if (!("IntersectionObserver" in window)) { els.forEach(function (el) { el.classList.add("is-visible"); }); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add("is-visible"); io.unobserve(en.target); } });
    }, { rootMargin: "0px 0px -8% 0px" });
    els.forEach(function (el) { io.observe(el); });
  }

  function initStructuredData() {
    var b = C.brand || {}, seo = C.seo || {};
    var biz = {
      "@context": "https://schema.org",
      "@type": "HomeAndConstructionBusiness",
      "@id": (seo.siteUrl || "") + "/#business",
      name: b.name,
      description: seo.description,
      url: seo.siteUrl,
      telephone: contact.phoneLink || contact.phone,
      email: contact.email,
      image: (seo.siteUrl || "") + "/og-image.png",
      priceRange: "££",
      address: { "@type": "PostalAddress", addressLocality: contact.addressLocality, addressRegion: contact.addressRegion, addressCountry: "GB" },
      areaServed: (((C.areas || {}).towns) || []).map(function (t) { return { "@type": "Place", name: t }; }),
      knowsAbout: (C.services || []).map(function (s) { return s.title; }),
      makesOffer: (C.services || []).map(function (s) { return { "@type": "Offer", itemOffered: { "@type": "Service", name: s.title, description: s.text } }; })
    };
    var faq = {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: (C.faqs || []).map(function (f) { return { "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } }; })
    };
    var put = function (id, data) { var el = document.getElementById(id); if (el) el.textContent = JSON.stringify(data); };
    put("ld-business", biz); put("ld-faq", faq);
  }

  function init() {
    applyTheme();
    renderChrome();
    bindText();
    renderServices();
    renderPortfolio();
    renderProcess();
    renderReviews();
    renderAreas();
    renderFaq();
    renderFooter();
    initEstimator();
    initHeader();
    initStructuredData();
    initReveal();
    document.documentElement.classList.add("js-ready");
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
