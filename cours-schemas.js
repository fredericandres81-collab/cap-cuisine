// Schémas des cours (18/12/2026) : dessinés dans la page, aux couleurs MFR, nets sur téléphone.
// Un bloc de cours { s: { type, titre, ... } } est transformé en <figure class="schema"> par window.coursSchema.
// Types : frise (étapes), thermo (échelle de températures), croissance (bactéries), assiette (repas équilibré),
// cycle (circuit en boucle), arbre (organigramme), cartes (familles avec pictogramme).
(function () {
  const NS = "http://www.w3.org/2000/svg";
  const COUL = {
    sale: "#7C2529", propre: "#4A5A1C", chaud: "#9C5221", froid: "#6A9FB5", neutre: "#1F2A44",
    dore: "#CBA052", vert: "#737B2C", jaune: "#F3D03E", brun: "#5B2B21", gris: "#C1C6C8"
  };
  const el = (tag, attrs = {}, ...enfants) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") e.className = v; else if (k === "text") e.textContent = v; else e.setAttribute(k, v);
    }
    for (const c of enfants) if (c != null) e.append(c);
    return e;
  };
  const svg = (tag, attrs = {}, ...enfants) => {
    const e = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) if (k === "text") e.textContent = v; else e.setAttribute(k, v);
    for (const c of enfants) if (c != null) e.append(c);
    return e;
  };
  const toile = (l, h, titre) => svg("svg", { viewBox: `0 0 ${l} ${h}`, role: "img", "aria-label": titre || "" });
  // Coupe un texte en lignes d'environ n caractères (le SVG ne revient pas à la ligne tout seul).
  function couper(txt, n) {
    const lignes = []; let l = "";
    for (const mot of String(txt).split(" ")) {
      if (l && (l + " " + mot).length > n) { lignes.push(l); l = mot; } else l = l ? l + " " + mot : mot;
    }
    if (l) lignes.push(l);
    return lignes;
  }
  function texte(x, y, txt, n, attrs = {}) {
    const lignes = couper(txt, n), h = attrs.lh || 13, a = Object.assign({}, attrs);
    delete a.lh;
    const t = svg("text", Object.assign({ x, y: y - (lignes.length - 1) * h / 2, "text-anchor": "middle" }, a));
    lignes.forEach((li, i) => t.append(svg("tspan", { x, dy: i ? h : 0, text: li })));
    return t;
  }

  // 1. Frise : étapes numérotées, flèches. Option barre: [début, fin] pour une flèche de sens (ex. sale → propre).
  function frise(s) {
    const ol = el("ol", { class: "schema-frise" + (s.vertical ? " schema-frise-v" : "") });
    s.items.forEach((it, i) => ol.append(el("li", { class: "schema-etape", "data-ton": it.ton || "neutre" },
      el("span", { class: "schema-num", text: it.num || String(i + 1) }),
      el("span", { class: "schema-txt" }, el("strong", { text: it.t }), it.d ? el("span", { text: it.d.replace(/ (?=€|%|°C)/g, "\u00a0") }) : null))));
    const box = el("div", {}, ol);
    if (s.barre) box.append(el("div", { class: "schema-sens", "aria-hidden": "true" },
      el("span", { text: s.barre[0] }), el("span", { text: s.barre[1] })));
    return box;
  }

  // 2. Échelle de températures : du plus chaud (en haut) au plus froid (en bas).
  function thermo(s) {
    const box = el("div", { class: "schema-thermo" });
    for (const z of s.zones) box.append(el("div", { class: "schema-zone", "data-ton": z.ton || "neutre" },
      el("span", { class: "schema-temp", text: z.temp.replace(/ (?=°C)/g, "\u00a0").replace(/([+−]) /g, "$1\u00a0") }),
      el("span", { class: "schema-zone-txt" }, el("strong", { text: z.t }), z.d ? el("span", { text: z.d }) : null)));
    return box;
  }

  // 3. Croissance bactérienne : une bactérie qui se divise toutes les 20 minutes.
  function croissance(s) {
    const n = s.etapes || 10, L = 360, H = 220, bas = 180, haut = 30, gauche = 16, pas = (L - gauche - 10) / n;
    const max = Math.pow(2, n - 1);
    const g = toile(L, H, s.titre);
    g.append(svg("line", { x1: gauche, y1: bas, x2: L - 6, y2: bas, stroke: COUL.neutre, "stroke-width": 1.5 }));
    for (let i = 0; i < n; i++) {
      const v = Math.pow(2, i), h = Math.max(2, (bas - haut) * v / max), x = gauche + i * pas + 4;
      const danger = v >= (s.seuil || 64);
      g.append(svg("rect", { x, y: bas - h, width: pas - 8, height: h, rx: 2, fill: danger ? COUL.sale : COUL.dore }));
      g.append(svg("text", { x: x + (pas - 8) / 2, y: bas - h - 5, "text-anchor": "middle", class: "schema-petit", text: String(v) }));
      const min = i * 20;
      if (min % 60 === 0) g.append(svg("text", { x: x + (pas - 8) / 2, y: bas + 16, "text-anchor": "middle", class: "schema-petit", text: min ? (min / 60) + " h" : "0" }));
      else g.append(svg("line", { x1: x + (pas - 8) / 2, y1: bas, x2: x + (pas - 8) / 2, y2: bas + 5, stroke: COUL.neutre }));
    }
    g.append(svg("text", { x: gauche, y: H - 6, class: "schema-petit", text: s.legende || "Temps passé à température ambiante" }));
    return g;
  }

  // 4. Assiette : camembert des parts + ce qui accompagne le repas.
  function assiette(s) {
    const L = 360, H = 230, cx = 120, cy = 115, r = 100;
    const g = toile(L, H, s.titre);
    g.append(svg("circle", { cx, cy, r: r + 8, fill: "#fff", stroke: COUL.gris, "stroke-width": 3 }));
    let a = -Math.PI / 2;
    for (const p of s.parts) {
      const b = a + 2 * Math.PI * p.pct / 100, grand = b - a > Math.PI ? 1 : 0;
      const x1 = cx + r * Math.cos(a), y1 = cy + r * Math.sin(a), x2 = cx + r * Math.cos(b), y2 = cy + r * Math.sin(b);
      g.append(svg("path", { d: `M${cx},${cy} L${x1},${y1} A${r},${r} 0 ${grand} 1 ${x2},${y2} Z`, fill: COUL[p.ton] || p.ton, stroke: "#fff", "stroke-width": 3 }));
      const m = (a + b) / 2, tx = cx + r * 0.55 * Math.cos(m), ty = cy + r * 0.55 * Math.sin(m);
      g.append(texte(tx, ty - 6, p.t, 11, { class: "schema-blanc" }));
      g.append(svg("text", { x: tx, y: ty + 18, "text-anchor": "middle", class: "schema-blanc schema-petit", text: p.pct + " %" }));
      a = b;
    }
    (s.aussi || []).forEach((t, i) => {
      const y = 40 + i * 52;
      g.append(svg("circle", { cx: 262, cy: y, r: 20, fill: COUL[t.ton] || COUL.froid }));
      g.append(svg("text", { x: 262, y: y + 5, "text-anchor": "middle", class: "schema-blanc", text: "+" }));
      g.append(texte(318, y + 4, t.t, 9, { class: "schema-petit", lh: 12 }));
    });
    return g;
  }

  // 5. Cycle : quatre étapes en boucle (sens des aiguilles d'une montre).
  function cycle(s) {
    const L = 360, H = 300, w = 124, h = 58;
    const pos = [[180, 40], [280, 150], [180, 260], [80, 150]];
    const g = toile(L, H, s.titre);
    const id = "fl" + Math.random().toString(36).slice(2, 7);
    g.append(svg("defs", {}, svg("marker", { id, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto" },
      svg("path", { d: "M0,0 L10,5 L0,10 Z", fill: COUL.neutre }))));
    if (s.centre) g.append(texte(180, 150, s.centre, 9, { class: "schema-centre", lh: 14 }));
    const arcs = [[242, 40, 280, 40, 280, 121], [280, 179, 280, 260, 242, 260], [118, 260, 80, 260, 80, 179], [80, 121, 80, 40, 118, 40]];
    for (const [x1, y1, cx, cy, x2, y2] of arcs) g.append(svg("path", {
      d: `M${x1},${y1} Q${cx},${cy} ${x2},${y2}`, fill: "none", stroke: COUL.neutre, "stroke-width": 2, "marker-end": `url(#${id})`
    }));
    s.items.slice(0, 4).forEach((it, i) => {
      const [x, y] = pos[i], c = COUL[it.ton] || COUL.neutre;
      g.append(svg("rect", { x: x - w / 2, y: y - h / 2, width: w, height: h, rx: 8, fill: "#fff", stroke: c, "stroke-width": 2.5 }));
      g.append(svg("text", { x, y: y - 9, "text-anchor": "middle", class: "schema-gras", fill: c, text: it.t }));
      if (it.d) g.append(texte(x, y + 12, it.d, 19, { class: "schema-petit", lh: 12 }));
    });
    return g;
  }

  // 6. Arbre : organigramme, un niveau par ligne (pointillés = lien fonctionnel).
  function arbre(s) {
    const box = el("div", { class: "schema-arbre" });
    s.niveaux.forEach((niv, i) => {
      if (i) box.append(el("div", { class: "schema-lien", "aria-hidden": "true" }));
      box.append(el("div", { class: "schema-niveau" }, ...niv.map(n => typeof n === "string" ? { t: n } : n).map(n =>
        el("div", { class: "schema-poste" + (n.f ? " schema-fonctionnel" : ""), "data-ton": n.ton || (i === 0 ? "neutre" : "") },
          el("strong", { text: n.t }), n.d ? el("span", { text: n.d }) : null))));
    });
    return box;
  }

  // 7. Cartes avec pictogramme (familles de cuisson, transferts de chaleur…).
  const PICTOS = {
    concentration: g => { aliment(g); fleches(g, true); },
    expansion: g => { liquide(g); aliment(g); fleches(g, false); },
    mixte: g => { liquide(g); aliment(g); fl(g, 40, 6, 40, 22); fl(g, 62, 46, 76, 46); fl(g, 18, 46, 4, 46); },
    conduction: g => { flamme(g); g.append(svg("rect", { x: 14, y: 40, width: 52, height: 10, rx: 2, fill: COUL.neutre }), svg("rect", { x: 22, y: 30, width: 36, height: 10, rx: 4, fill: COUL.chaud })); },
    convection: g => { g.append(svg("rect", { x: 6, y: 8, width: 68, height: 60, rx: 6, fill: "none", stroke: COUL.neutre, "stroke-width": 3 }),
      svg("rect", { x: 26, y: 36, width: 28, height: 12, rx: 4, fill: COUL.chaud }),
      svg("path", { d: "M18,56 C6,30 30,14 40,18 M62,20 C76,40 58,62 44,58", fill: "none", stroke: COUL.sale, "stroke-width": 2.5, "stroke-dasharray": "5 3" })); },
    rayonnement: g => { g.append(svg("rect", { x: 10, y: 6, width: 60, height: 10, rx: 3, fill: COUL.sale }));
      for (const x of [20, 32, 44, 56]) g.append(svg("path", { d: `M${x},20 l-3,6 l6,4 l-3,6`, fill: "none", stroke: COUL.dore, "stroke-width": 2.5 }));
      g.append(svg("rect", { x: 20, y: 48, width: 40, height: 12, rx: 4, fill: COUL.chaud }), svg("rect", { x: 12, y: 60, width: 56, height: 6, rx: 2, fill: COUL.neutre })); }
  };
  function aliment(g) { g.append(svg("rect", { x: 26, y: 28, width: 28, height: 24, rx: 6, fill: COUL.chaud })); }
  function liquide(g) { g.append(svg("rect", { x: 4, y: 20, width: 72, height: 54, rx: 6, fill: "#dcebf2" })); }
  function flamme(g) { g.append(svg("path", { d: "M40,74 C26,72 26,60 34,54 C34,62 40,60 40,54 C44,60 52,62 46,74 Z", fill: COUL.sale })); }
  function fl(g, x1, y1, x2, y2) {
    const a = Math.atan2(y2 - y1, x2 - x1), p = (d, s) => `${x2 - 7 * Math.cos(a + s * 0.5)},${y2 - 7 * Math.sin(a + s * 0.5)}`;
    g.append(svg("path", { d: `M${x1},${y1} L${x2},${y2} M${p(0, 1)} L${x2},${y2} L${p(0, -1)}`, fill: "none", stroke: COUL.neutre, "stroke-width": 2.5, "stroke-linecap": "round" }));
  }
  function fleches(g, dedans) {
    const f = dedans ? [[40, 4, 40, 22], [40, 76, 40, 58], [4, 40, 20, 40], [76, 40, 60, 40]] : [[40, 24, 40, 6], [40, 56, 40, 74], [22, 40, 6, 40], [58, 40, 74, 40]];
    f.forEach(c => fl(g, ...c));
  }
  function cartes(s) {
    const box = el("div", { class: "schema-cartes" });
    for (const c of s.items) {
      let ico = null;
      if (c.lettre) ico = el("span", { class: "schema-lettre", "aria-hidden": "true", text: c.lettre });
      else if (PICTOS[c.ico]) { ico = svg("svg", { viewBox: "0 0 80 80", "aria-hidden": "true", class: "schema-picto" }); PICTOS[c.ico](ico); }
      box.append(el("div", { class: "schema-carte", "data-ton": c.ton || "neutre" }, ico,
        el("strong", { text: c.t }), c.d ? el("span", { text: c.d }) : null, c.e ? el("em", { text: c.e }) : null));
    }
    return box;
  }

  // 8. Couvert de base vu du dessus (CSHCR).
  function couvert(s) {
    const g = toile(360, 230, s.titre), N = COUL.neutre, B = COUL.brun;
    const leg = (x, y, t) => g.append(texte(x, y, t, 12, { class: "schema-petit", lh: 12 }));
    g.append(svg("circle", { cx: 180, cy: 130, r: 56, fill: "#fff", stroke: COUL.gris, "stroke-width": 4 }),
      svg("circle", { cx: 180, cy: 130, r: 40, fill: "none", stroke: COUL.gris, "stroke-width": 1.5 }),
      svg("rect", { x: 164, y: 112, width: 32, height: 36, rx: 3, fill: COUL.froid, transform: "rotate(-8 180 130)" }));
    leg(180, 166, "Serviette");
    // Fourchette (dents vers le haut)
    for (const x of [98, 102, 106, 110]) g.append(svg("line", { x1: x, y1: 78, x2: x, y2: 98, stroke: N, "stroke-width": 2, "stroke-linecap": "round" }));
    g.append(svg("rect", { x: 96, y: 96, width: 16, height: 8, rx: 4, fill: N }), svg("rect", { x: 101, y: 102, width: 6, height: 82, rx: 3, fill: N }));
    leg(104, 202, "Fourchette");
    // Couteau (tranchant vers l'assiette, à gauche)
    g.append(svg("path", { d: "M256,138 L256,82 Q248,84 246,104 L246,138 Z", fill: COUL.gris, stroke: N, "stroke-width": 1.5 }),
      svg("rect", { x: 246, y: 136, width: 10, height: 50, rx: 4, fill: N }));
    leg(251, 202, "Couteau");
    // Cuillère à soupe
    g.append(svg("ellipse", { cx: 284, cy: 94, rx: 9, ry: 13, fill: N }), svg("rect", { x: 281, y: 104, width: 6, height: 80, rx: 3, fill: N }));
    leg(300, 216, "Cuillère");
    // Verres au-dessus du couteau
    g.append(svg("circle", { cx: 251, cy: 42, r: 15, fill: "#e9f1f5", stroke: COUL.froid, "stroke-width": 2.5 }),
      svg("circle", { cx: 287, cy: 52, r: 12, fill: "#f6e9ea", stroke: COUL.sale, "stroke-width": 2.5 }));
    leg(214, 22, "Verre à eau");
    leg(320, 24, "Verre à vin");
    g.append(svg("text", { x: 180, y: 206, "text-anchor": "middle", class: "schema-petit", fill: B, text: "Assiette" }));
    return g;
  }

  const TYPES = { frise, thermo, croissance, assiette, cycle, arbre, cartes, couvert };
  window.coursSchema = function (s) {
    const f = TYPES[s.type];
    if (!f) return null;
    const fig = el("figure", { class: "schema schema--" + s.type });
    if (s.titre) fig.append(el("figcaption", { text: s.titre }));
    fig.append(f(s));
    if (s.note) fig.append(el("p", { class: "schema-note", text: s.note }));
    return fig;
  };
})();
