// Page Hygiène : résumé du guide de bonnes pratiques d'hygiène (hygiene-data.js), une partie par onglet (#id).
// Même présentation que la page Cours (mêmes blocs et mêmes classes CSS).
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
  const PARTIES = window.HYGIENE || [];
  const onglets = $("#cours-onglets"), zone = $("#cours-partie"), suite = $("#cours-suite");
  const liste = items => el("ul", {}, ...items.map(x => el("li", { text: x })));

  function bloc(b) {
    if (b.s) return window.coursSchema ? window.coursSchema(b.s) : null;
    if (b.o) return el("section", { class: "card cours-objectifs" }, el("h3", { text: "Ce que tu dois savoir faire" }), liste(b.o));
    if (b.ex) return el("section", { class: "cours-encadre cours-exemple" }, el("h3", { text: b.tx || "Exemple en cuisine" }), el("p", { text: b.ex }));
    if (b.at) return el("section", { class: "cours-encadre cours-attention" }, el("h3", { text: b.ta || "Attention, piège" }), el("p", { text: b.at }));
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
    return box;
  }

  function afficher() {
    const id = decodeURIComponent(location.hash.slice(1));
    let i = PARTIES.findIndex(p => p.id === id);
    if (i < 0) i = 0;
    const p = PARTIES[i];
    if (!p) return;
    onglets.replaceChildren(el("div", { class: "chips cours-parties", role: "tablist", "aria-label": "Parties du guide" },
      ...PARTIES.map((q, k) => el("a", { class: "chip", href: "#" + q.id, role: "tab", "aria-pressed": String(k === i) },
        el("span", { class: "chip-n", text: String(k + 1) }), " " + q.titre))));
    onglets.querySelectorAll('[aria-pressed="true"]').forEach(a => a.scrollIntoView({ block: "nearest", inline: "center" }));
    zone.replaceChildren(
      el("p", { class: "eyebrow-cours", text: "Guide de bonnes pratiques · partie " + (i + 1) + " sur " + PARTIES.length }),
      el("h2", { text: p.titre }),
      el("p", { class: "cours-intro", text: p.intro }),
      ...p.blocs.map(bloc));
    suite.replaceChildren(
      i > 0 ? el("a", { class: "btn btn-light", href: "#" + PARTIES[i - 1].id, text: "← " + PARTIES[i - 1].titre }) : el("span"),
      i < PARTIES.length - 1 ? el("a", { class: "btn", href: "#" + PARTIES[i + 1].id, text: PARTIES[i + 1].titre + " →" }) : el("span"));
    document.title = p.titre + " – Guide HACCP";
  }

  window.addEventListener("hashchange", () => { afficher(); window.scrollTo(0, 0); });
  afficher();
})();
