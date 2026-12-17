// Page Cours : trois CAP (Cuisine, CSHCR, PSR), chacun avec ses parties (un onglet par partie)
// et ses fiches de révision (sections #revision, #cshcr, #psr de cours.html).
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
  const CAPS = {
    cuisine: { nom: "Technologie cuisine", parties: window.COURS || [], revision: "revision", titreRev: "Fiches de révision CAP Cuisine" },
    cshcr: { nom: "Culture professionnelle CSHCR", parties: window.COURS_CSHCR || [], revision: "cshcr", titreRev: "Fiches de révision CAP CSHCR" },
    psr: { nom: "CAP PSR", parties: window.COURS_PSR || [], revision: "psr", titreRev: "Fiches de révision CAP PSR" }
  };
  const onglets = $("#cours-onglets"), zone = $("#cours-partie"), suite = $("#cours-suite");
  const SECTIONS = { revision: $("#revision"), cshcr: $("#cshcr"), psr: $("#psr") };
  const caps = document.querySelectorAll(".cours-cap .sous-onglet");
  // Lien de chaque grand onglet : première partie du CAP.
  caps.forEach(a => { const c = CAPS[a.dataset.cap]; if (c && c.parties[0]) a.href = "#" + c.parties[0].id; });

  function trouver(id) {
    for (const [cle, c] of Object.entries(CAPS)) {
      if (c.revision === id) return { cle, i: -1 };
      const i = c.parties.findIndex(p => p.id === id);
      if (i >= 0) return { cle, i };
    }
    return { cle: "cuisine", i: 0 };
  }

  function chips(cle, actif) {
    const c = CAPS[cle];
    onglets.replaceChildren(...c.parties.map((p, i) =>
      el("a", { class: "chip", href: "#" + p.id, role: "tab", "aria-pressed": String(p.id === actif) },
        el("span", { class: "chip-n", text: String(i + 1) }), " " + p.titre)),
      el("a", { class: "chip", href: "#" + c.revision, role: "tab", "aria-pressed": String(c.revision === actif) },
        el("span", { class: "chip-n", text: "★" }), " Fiches de révision"));
    const a = onglets.querySelector('[aria-pressed="true"]');
    if (a) a.scrollIntoView({ block: "nearest", inline: "center" });
  }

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
    const { cle, i } = trouver(id);
    const c = CAPS[cle];
    caps.forEach(a => a.dataset.cap === cle ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
    for (const [k, sec] of Object.entries(SECTIONS)) if (sec) sec.hidden = !(i < 0 && k === c.revision);
    const p = i >= 0 ? c.parties[i] : null;
    chips(cle, p ? p.id : c.revision);
    if (!p) {
      zone.replaceChildren(); suite.replaceChildren();
      document.title = c.titreRev + " – Cours";
      return;
    }
    const n = c.parties.length;
    zone.replaceChildren(
      el("p", { class: "eyebrow-cours", text: c.nom + " · partie " + (i + 1) + " sur " + n }),
      el("h2", { text: p.titre }),
      el("p", { class: "cours-intro", text: p.intro }),
      ...p.blocs.map(bloc));
    suite.replaceChildren(
      i > 0 ? el("a", { class: "btn btn-light", href: "#" + c.parties[i - 1].id, text: "← " + c.parties[i - 1].titre }) : el("span"),
      i < n - 1 ? el("a", { class: "btn", href: "#" + c.parties[i + 1].id, text: c.parties[i + 1].titre + " →" })
        : el("a", { class: "btn", href: "#" + c.revision, text: "Fiches de révision →" }));
    document.title = p.titre + " – " + c.nom;
  }

  window.addEventListener("hashchange", () => { afficher(); window.scrollTo(0, 0); });
  afficher();
})();
