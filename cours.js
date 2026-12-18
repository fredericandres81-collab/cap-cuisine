// Page Cours : trois CAP (Cuisine, CSHCR, PSR). Chaque CAP a une ou plusieurs matières,
// chaque matière ses parties (un onglet par partie), plus les fiches de révision (#revision, #cshcr, #psr).
// Les cours de gestion et de sciences appliquées (séquençage du formateur) servent au CAP Cuisine et au CAP CSHCR.
(function () {
  const $ = s => document.querySelector(s);
  const el = (tag, attrs = {}, ...enfants) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") e.className = v; else if (k === "text") e.textContent = v; else e.setAttribute(k, v);
    }
    for (const c of enfants) if (c != null) e.append(c);
    return e;
  };
  const avecPrefixe = (liste, pre) => (liste || []).map(p => Object.assign({}, p, { id: pre + p.id }));
  const groupe = (m, parties) => ({ m, parties: parties || [] });
  const CAPS = {
    cuisine: { nom: "CAP Cuisine", revision: "revision", titreRev: "Fiches de révision CAP Cuisine", groupes: [
      groupe("Technologie cuisine", window.COURS_TECHNO),
      groupe("Gestion appliquée", window.COURS_GESTION),
      groupe("Sciences appliquées", window.COURS_SCIENCES),
      groupe("Bases culinaires", window.COURS)] },
    cshcr: { nom: "CAP CSHCR", revision: "cshcr", titreRev: "Fiches de révision CAP CSHCR", groupes: [
      groupe("Culture professionnelle", window.COURS_CSHCR),
      groupe("Gestion appliquée", avecPrefixe(window.COURS_GESTION, "cshcr-")),
      groupe("Sciences appliquées", avecPrefixe(window.COURS_SCIENCES, "cshcr-"))] },
    psr: { nom: "CAP PSR", revision: "psr", titreRev: "Fiches de révision CAP PSR", groupes: [
      groupe("Cours CAP PSR", window.COURS_PSR)] }
  };
  for (const c of Object.values(CAPS)) c.groupes = c.groupes.filter(g => g.parties.length);

  const onglets = $("#cours-onglets"), zone = $("#cours-partie"), suite = $("#cours-suite");
  const SECTIONS = { revision: $("#revision"), cshcr: $("#cshcr"), psr: $("#psr") };
  const caps = document.querySelectorAll(".cours-cap .sous-onglet");
  const premier = c => c.groupes[0] && c.groupes[0].parties[0];
  caps.forEach(a => { const c = CAPS[a.dataset.cap]; if (c && premier(c)) a.href = "#" + premier(c).id; });

  function trouver(id) {
    for (const [cle, c] of Object.entries(CAPS)) {
      if (c.revision === id) return { cle, g: -1, i: -1 };
      for (let g = 0; g < c.groupes.length; g++) {
        const i = c.groupes[g].parties.findIndex(p => p.id === id);
        if (i >= 0) return { cle, g, i };
      }
    }
    return { cle: "cuisine", g: 0, i: 0 };
  }

  function chips(cle, g, actif) {
    const c = CAPS[cle], enfants = [];
    if (c.groupes.length > 1) {
      enfants.push(el("div", { class: "chips cours-matieres", role: "tablist", "aria-label": "Matière" },
        ...c.groupes.map((gr, k) => el("a", { class: "chip chip-matiere", href: "#" + gr.parties[0].id, role: "tab",
          "aria-pressed": String(k === g) }, gr.m + " (" + gr.parties.length + ")"))));
    }
    const gr = c.groupes[Math.max(g, 0)];
    enfants.push(el("div", { class: "chips cours-parties", role: "tablist", "aria-label": "Parties du cours" },
      ...(g >= 0 ? gr.parties.map((p, i) =>
        el("a", { class: "chip", href: "#" + p.id, role: "tab", "aria-pressed": String(p.id === actif) },
          el("span", { class: "chip-n", text: String(i + 1) }), " " + p.titre)) : []),
      el("a", { class: "chip", href: "#" + c.revision, role: "tab", "aria-pressed": String(c.revision === actif) },
        el("span", { class: "chip-n", text: "★" }), " Fiches de révision")));
    onglets.replaceChildren(...enfants);
    onglets.querySelectorAll('[aria-pressed="true"]').forEach(a => a.scrollIntoView({ block: "nearest", inline: "center" }));
  }

  function liste(items) { return el("ul", {}, ...items.map(x => el("li", { text: x }))); }

  function bloc(b) {
    if (b.s) return window.coursSchema ? window.coursSchema(b.s) : null;
    if (b.a) return el("section", { class: "card cours-retenir" }, el("h3", { text: "À retenir" }), el("p", { text: b.a }));
    if (b.o) return el("section", { class: "card cours-objectifs" }, el("h3", { text: "Ce que tu dois savoir faire" }), liste(b.o));
    if (b.ex) return el("section", { class: "cours-encadre cours-exemple" },
      el("h3", { text: b.tx || "Exemple en cuisine" }), el("p", { text: b.ex }));
    if (b.at) return el("section", { class: "cours-encadre cours-attention" },
      el("h3", { text: b.ta || "Attention, piège" }), el("p", { text: b.at }));
    const box = el("section", { class: "cours-bloc" });
    if (b.h) box.append(el("h3", { text: b.h }));
    if (b.p) box.append(el("p", { text: b.p }));
    if (b.l) box.append(liste(b.l));
    if (b.n) box.append(el("ol", { class: "cours-etapes" }, ...b.n.map(x => el("li", { text: x }))));
    if (b.t) {
      const t = el("table");
      t.append(el("thead", {}, el("tr", {}, ...b.t.c.map(c => el("th", { text: c })))));
      t.append(el("tbody", {}, ...b.t.r.map(r => el("tr", {}, ...r.map(v => el("td", { text: v }))))));
      box.append(el("div", { class: "card cours-table" }, t));
    }
    if (b.p2) box.append(el("p", { text: b.p2 }));
    return box;
  }

  function afficher() {
    const id = decodeURIComponent(location.hash.slice(1));
    const { cle, g, i } = trouver(id);
    const c = CAPS[cle];
    caps.forEach(a => a.dataset.cap === cle ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    for (const [k, sec] of Object.entries(SECTIONS)) if (sec) sec.hidden = !(i < 0 && k === c.revision);
    const gr = g >= 0 ? c.groupes[g] : null;
    const p = gr ? gr.parties[i] : null;
    chips(cle, g, p ? p.id : c.revision);
    if (!p) {
      zone.replaceChildren(); suite.replaceChildren();
      document.title = c.titreRev + " – Cours";
      return;
    }
    const n = gr.parties.length;
    const repere = gr.m + " · " + (p.seance ? p.seance : "partie " + (i + 1) + " sur " + n);
    zone.replaceChildren(
      el("p", { class: "eyebrow-cours", text: repere }),
      el("h2", { text: p.titre }),
      el("p", { class: "cours-intro", text: p.intro }),
      ...p.blocs.map(bloc));
    const suivant = i < n - 1 ? gr.parties[i + 1] : (c.groupes[g + 1] ? c.groupes[g + 1].parties[0] : null);
    suite.replaceChildren(
      i > 0 ? el("a", { class: "btn btn-light", href: "#" + gr.parties[i - 1].id, text: "← " + gr.parties[i - 1].titre }) : el("span"),
      suivant ? el("a", { class: "btn", href: "#" + suivant.id, text: suivant.titre + " →" })
        : el("a", { class: "btn", href: "#" + c.revision, text: "Fiches de révision →" }));
    document.title = p.titre + " – " + gr.m;
  }

  window.addEventListener("hashchange", () => { afficher(); window.scrollTo(0, 0); });
  afficher();
})();
