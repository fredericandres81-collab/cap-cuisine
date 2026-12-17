// Cours de technologie cuisine : un onglet par partie (données dans cours-data.js).
(function () {
  const PARTIES = window.COURS || [];
  const $ = s => document.querySelector(s);
  const el = (tag, attrs = {}, ...enfants) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") e.className = v; else if (k === "text") e.textContent = v; else e.setAttribute(k, v);
    }
    for (const c of enfants) if (c != null) e.append(c);
    return e;
  };
  const onglets = $("#cours-onglets"), zone = $("#cours-partie"), suite = $("#cours-suite");

  PARTIES.forEach((p, i) => {
    onglets.append(el("a", { class: "chip", href: "#" + p.id, role: "tab", "data-id": p.id },
      el("span", { class: "chip-n", text: String(i + 1) }), " " + p.titre));
  });

  function bloc(b) {
    const box = el("section", { class: b.a ? "card cours-retenir" : "cours-bloc" });
    if (b.a) { box.append(el("h3", { text: "À retenir" }), el("p", { text: b.a })); return box; }
    if (b.h) box.append(el("h3", { text: b.h }));
    if (b.p) box.append(el("p", { text: b.p }));
    if (b.l) box.append(el("ul", {}, ...b.l.map(x => el("li", { text: x }))));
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
    onglets.querySelectorAll(".chip").forEach(c => c.setAttribute("aria-pressed", String(c.dataset.id === p.id)));
    const actif = onglets.querySelector('[aria-pressed="true"]');
    if (actif) actif.scrollIntoView({ block: "nearest", inline: "center" });
    zone.replaceChildren(
      el("p", { class: "eyebrow-cours", text: "Partie " + (i + 1) + " sur " + PARTIES.length }),
      el("h2", { text: p.titre }),
      el("p", { class: "cours-intro", text: p.intro }),
      ...p.blocs.map(bloc));
    suite.replaceChildren(
      i > 0 ? el("a", { class: "btn btn-light", href: "#" + PARTIES[i - 1].id, text: "← " + PARTIES[i - 1].titre }) : el("span"),
      i < PARTIES.length - 1 ? el("a", { class: "btn", href: "#" + PARTIES[i + 1].id, text: PARTIES[i + 1].titre + " →" }) : el("span"));
    document.title = p.titre + " – Cours de technologie cuisine";
  }

  window.addEventListener("hashchange", () => { afficher(); window.scrollTo(0, 0); });
  afficher();
})();
