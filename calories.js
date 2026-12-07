/* Compteur de calories et de macronutriments (calories.html).
   Données : CIQUAL (calories-data.js), table Ciqual 2025 de l'Anses, valeurs pour 100 g.
   Chaque aliment : [nom, groupe, kcal, protéines, glucides, lipides, sucres, fibres, AG saturés, sel, alcool]. */
var CLES = ["kcal", "p", "g", "l", "su", "fi", "ags", "sel", "alc"];
// Repères d'un adulte pour une journée (étiquetage européen, règlement UE 1169/2011)
var REPERES = { kcal: 2000, p: 50, g: 260, l: 70, su: 90, ags: 20, sel: 6 };
var recette = []; // {nom, g (poids en grammes), v: {kcal, p, g, l, su, fi, ags, sel, alc} pour 100 g}

function el(id) { return document.getElementById(id); }
function sansAccent(s) { return s.toLowerCase().replace(/œ/g, "oe").replace(/æ/g, "ae").normalize("NFD").replace(/[̀-ͯ]/g, ""); }
function nb(x, dec) { return x.toLocaleString("fr-FR", { maximumFractionDigits: dec, minimumFractionDigits: 0 }); }
function echappe(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
function versV(a) { var v = {}; CLES.forEach(function (k, i) { v[k] = a[2 + i]; }); return v; }

/* ---------- Recherche dans les 3 300 aliments ---------- */
var NOMS = CIQUAL.aliments.map(function (a) { return sansAccent(a[0]); });
var GROUPES = CIQUAL.groupes.map(sansAccent);

function chercher() {
  var q = sansAccent(el("cherche").value.trim());
  var zone = el("resultats");
  if (q.length < 2) { zone.innerHTML = ""; return; }
  var mots = q.split(/[\s,']+/).filter(Boolean);
  var trouves = [];
  CIQUAL.aliments.forEach(function (a, i) {
    var n = NOMS[i], g = GROUPES[a[1]], score = 0;
    for (var k = 0; k < mots.length; k++) {
      var m = mots[k], pos = n.indexOf(m);
      if (pos === -1) {
        if (g.indexOf(m) === -1) return; // le mot peut aussi être le groupe : « dessert », « soupe »…
        continue;
      }
      if (pos === 0) score += 4; else if (/[^a-z0-9]/.test(n.charAt(pos - 1))) score += 2;
    }
    if (/cru|nature|aliment moyen/.test(n)) score += 1; // les produits de base d'abord
    trouves.push({ i: i, score: score - n.length / 100 });
  });
  trouves.sort(function (a, b) { return b.score - a.score; });
  var total = trouves.length;
  trouves = trouves.slice(0, 12);
  if (!total) {
    zone.innerHTML = '<p class="small">Rien trouvé. Essaie un autre mot (ex. « poulet », « tarte », « crème ») ou ajoute la denrée toi-même avec l\'étiquette (en bas de la page).</p>';
    return;
  }
  zone.innerHTML = trouves.map(function (t) {
    var a = CIQUAL.aliments[t.i];
    return '<button type="button" class="cal-choix" data-i="' + t.i + '">' +
      '<span class="cal-choix-nom">' + echappe(a[0]) + '</span>' +
      '<span class="small">' + echappe(CIQUAL.groupes[a[1]]) + " · <strong>" + nb(a[2], 0) + " kcal</strong> / 100 g · P " +
        nb(a[3] || 0, 1) + " · G " + nb(a[4] || 0, 1) + " · L " + nb(a[5] || 0, 1) + "</span></button>";
  }).join("") + (total > 12 ? '<p class="small">' + nb(total, 0) + " aliments trouvés : ajoute un mot pour préciser (ex. « poulet rôti »).</p>" : "");
}

function ajouter(nom, g, v) {
  recette.push({ nom: nom, g: g, v: v });
  afficher();
  var champs = document.querySelectorAll("#lignes input");
  if (champs.length) { champs[champs.length - 1].focus(); champs[champs.length - 1].select(); }
}

/* ---------- Calculs et affichage ---------- */
function calcul(x) {
  var c = {}, k = x.g / 100;
  CLES.forEach(function (cle) { c[cle] = (x.v[cle] || 0) * k; });
  return c;
}
function totaux() {
  var t = { poids: 0 };
  CLES.forEach(function (k) { t[k] = 0; });
  recette.forEach(function (x) { var c = calcul(x); t.poids += x.g; CLES.forEach(function (k) { t[k] += c[k]; }); });
  return t;
}
function ligneTotal(t) {
  return recette.length ? "<tr><th>Total</th><th>" + nb(t.poids, 0) + " g</th><th>" + nb(t.kcal, 0) + "</th><th>" + nb(t.p, 1) +
    "</th><th>" + nb(t.g, 1) + "</th><th>" + nb(t.l, 1) + "</th><th></th></tr>" : "";
}

function afficher() {
  el("lignes").innerHTML = recette.map(function (x, i) {
    var c = calcul(x);
    return "<tr><td>" + echappe(x.nom) + "</td>" +
      '<td><input type="number" min="0" step="any" inputmode="decimal" value="' + x.g + '" data-i="' + i + '" aria-label="Poids de ' + echappe(x.nom) + ' en grammes"></td>' +
      "<td>" + nb(c.kcal, 0) + "</td><td>" + nb(c.p, 1) + "</td><td>" + nb(c.g, 1) + "</td><td>" + nb(c.l, 1) + "</td>" +
      '<td><button type="button" class="cal-suppr" data-i="' + i + '" aria-label="Retirer ' + echappe(x.nom) + '">✕</button></td></tr>';
  }).join("");
  el("vide").hidden = recette.length > 0;
  var t = totaux();
  el("total").innerHTML = ligneTotal(t);
  bilan(t);
}

function bilan(tot) {
  var zone = el("bilan");
  if (!recette.length || tot.kcal <= 0) { zone.innerHTML = ""; return; }
  var n = Math.max(1, parseInt(el("portions").value, 10) || 1);
  var por = {}; Object.keys(tot).forEach(function (k) { por[k] = tot[k] / n; });
  // Part de l'énergie apportée par chaque nutriment (4, 4, 9 et 7 kcal par gramme)
  var e = { p: tot.p * 4, g: tot.g * 4, l: tot.l * 9, a: tot.alc * 7 }, eT = e.p + e.g + e.l + e.a || 1;
  var pc = { p: Math.round(e.p / eT * 100), g: Math.round(e.g / eT * 100), a: Math.round(e.a / eT * 100) };
  pc.l = 100 - pc.p - pc.g - pc.a;
  var R = besoinPerso ? { kcal: besoinPerso, p: besoinPerso * 0.15 / 4, g: besoinPerso * 0.50 / 4, l: besoinPerso * 0.35 / 9,
                          su: REPERES.su, ags: besoinPerso * 0.12 / 9, sel: REPERES.sel } : REPERES;
  var de = besoinPerso ? " de ton besoin du jour" : " des repères du jour";
  function rep(v, r) { return Math.round(v / r * 100) + " %" + de; }

  zone.innerHTML =
    '<div class="card cal-bilan">' +
      '<h3>Par portion <span class="small">(' + n + " portion" + (n > 1 ? "s" : "") + ", " + nb(por.poids, 0) + " g environ)</span></h3>" +
      '<div class="infos">' +
        info("Énergie", nb(por.kcal, 0) + " kcal", nb(por.kcal * 4.184, 0) + " kJ · " + rep(por.kcal, R.kcal)) +
        info("Protides", nb(por.p, 1) + " g", rep(por.p, R.p)) +
        info("Glucides", nb(por.g, 1) + " g", "dont sucres " + nb(por.su, 1) + " g · " + rep(por.g, R.g)) +
        info("Lipides", nb(por.l, 1) + " g", "dont saturés " + nb(por.ags, 1) + " g · " + rep(por.l, R.l)) +
        info("Fibres", nb(por.fi, 1) + " g", "repère : 30 g par jour") +
        info("Sel", nb(por.sel, 2) + " g", "repère : moins de 5 g par jour") +
      "</div>" +
      "<h3>D'où vient l'énergie ?</h3>" +
      '<div class="cal-barre" role="img" aria-label="Protides ' + pc.p + ' %, glucides ' + pc.g + ' %, lipides ' + pc.l + ' %' + (pc.a ? ", alcool " + pc.a + " %" : "") + '">' +
        barre("p", pc.p) + barre("g", pc.g) + barre("l", pc.l) + barre("a", pc.a) +
      "</div>" +
      '<p class="cal-legende"><span><span class="pt p"></span> Protides ' + pc.p + ' %</span><span><span class="pt g"></span> Glucides ' + pc.g +
        ' %</span><span><span class="pt l"></span> Lipides ' + pc.l + " %</span>" + (pc.a ? '<span><span class="pt a"></span> Alcool ' + pc.a + " %</span>" : "") + "</p>" +
      '<p class="small">' + (tot.poids > 0 ? nb(tot.kcal / tot.poids * 100, 0) + " kcal pour 100 g de préparation. " : "") +
        "Pour toute la recette : " + nb(tot.kcal, 0) + " kcal (" + nb(tot.kcal * 4.184, 0) + " kJ).</p>" +
    "</div>";
}
function info(t, v, s) {
  return '<div class="info"><span class="info-label">' + t + '</span><span class="info-val">' + v + '</span><span class="small">' + s + "</span></div>";
}
function barre(c, v) { return v > 0 ? '<span class="' + c + '" style="width:' + v + '%">' + (v >= 8 ? v + " %" : "") + "</span>" : ""; }

/* ---------- Événements ---------- */
el("cherche").addEventListener("input", chercher);
el("resultats").addEventListener("click", function (e) {
  var b = e.target.closest(".cal-choix");
  if (!b) return;
  var a = CIQUAL.aliments[+b.dataset.i];
  ajouter(a[0], 100, versV(a));
  el("cherche").value = ""; el("resultats").innerHTML = "";
});
el("lignes").addEventListener("input", function (e) {
  if (e.target.tagName !== "INPUT") return;
  var x = recette[+e.target.dataset.i];
  x.g = Math.max(0, parseFloat(String(e.target.value).replace(",", ".")) || 0);
  // Mettre à jour la ligne et les totaux sans reconstruire le champ en cours de saisie
  var tr = e.target.closest("tr"), c = calcul(x);
  tr.cells[2].textContent = nb(c.kcal, 0); tr.cells[3].textContent = nb(c.p, 1);
  tr.cells[4].textContent = nb(c.g, 1); tr.cells[5].textContent = nb(c.l, 1);
  var t = totaux();
  el("total").innerHTML = ligneTotal(t);
  bilan(t);
});
el("lignes").addEventListener("click", function (e) {
  var b = e.target.closest(".cal-suppr");
  if (!b) return;
  recette.splice(+b.dataset.i, 1);
  afficher();
});
el("portions").addEventListener("input", afficher);
el("vider").addEventListener("click", function () {
  if (recette.length && !confirm("Effacer toute la recette ?")) return;
  recette = []; afficher();
});
el("imprimer").addEventListener("click", function () { window.print(); });
el("form-perso").addEventListener("submit", function (e) {
  e.preventDefault();
  var f = e.target;
  function v(n) { return Math.max(0, parseFloat(String(f[n].value).replace(",", ".")) || 0); }
  ajouter(f.nom.value.trim() || "Denrée", v("g"), { kcal: v("kcal"), p: v("p"), g: v("gl"), l: v("l"), su: 0, fi: 0, ags: 0, sel: 0, alc: 0 });
  f.reset();
});

/* ---------- Besoin énergétique journalier ----------
   Métabolisme de base (MB, en MJ/jour) :
   - 18 ans et plus : formule de Black et al. (1996), utilisée par l'Anses
       homme 1,083 × P^0,48 × T^0,50 × A^-0,13 ; femme 0,963 × P^0,48 × T^0,50 × A^-0,13
   - 10 à 17 ans : formule de Schofield (1985) avec poids et taille
       garçon 0,068 P + 0,574 T + 2,157 ; fille 0,035 P + 1,948 T + 0,837
   (P en kg, T en m, A en années). Besoin = MB × niveau d'activité physique (NAP). */
var besoinPerso = null; // kcal par jour, si l'élève a fait le calcul

el("form-besoin").addEventListener("submit", function (e) {
  e.preventDefault();
  var f = e.target;
  var age = parseFloat(f.age.value), P = parseFloat(String(f.poids.value).replace(",", ".")),
      T = parseFloat(f.taille.value) / 100, nap = parseFloat(f.nap.value), h = f.sexe.value === "h";
  if (!(age > 0 && P > 0 && T > 0)) return;
  var mbMJ = age >= 18
    ? (h ? 1.083 : 0.963) * Math.pow(P, 0.48) * Math.pow(T, 0.5) * Math.pow(age, -0.13)
    : (h ? 0.068 * P + 0.574 * T + 2.157 : 0.035 * P + 1.948 * T + 0.837);
  var mb = mbMJ * 1000 / 4.184, besoin = mb * nap;
  besoinPerso = besoin;
  function arr(x) { return Math.round(x / 10) * 10; }
  el("resultat-besoin").innerHTML =
    '<div class="card cal-bilan">' +
      "<h3>Ton besoin : environ " + nb(arr(besoin), 0) + " kcal par jour</h3>" +
      '<div class="infos">' +
        info("Énergie par jour", nb(arr(besoin), 0) + " kcal", nb(Math.round(besoin * 4.184 / 10) * 10, 0) + " kJ") +
        info("Au repos (métabolisme de base)", nb(arr(mb), 0) + " kcal", nb(Math.round(mb * 4.184 / 10) * 10, 0) + " kJ") +
      "</div>" +
      "<h3>Répartition conseillée</h3>" +
      '<div class="infos">' +
        info("Protides (15 %)", nb(Math.round(besoin * 0.15 / 4), 0) + " g", nb(arr(besoin * 0.15), 0) + " kcal") +
        info("Glucides (50 %)", nb(Math.round(besoin * 0.50 / 4), 0) + " g", nb(arr(besoin * 0.50), 0) + " kcal") +
        info("Lipides (35 %)", nb(Math.round(besoin * 0.35 / 9), 0) + " g", nb(arr(besoin * 0.35), 0) + " kcal") +
      "</div>" +
      '<p class="small">Repas conseillés : petit-déjeuner 25 % (' + nb(arr(besoin * 0.25), 0) + " kcal), déjeuner 35 % (" +
        nb(arr(besoin * 0.35), 0) + " kcal), goûter 10 % (" + nb(arr(besoin * 0.10), 0) + " kcal), dîner 30 % (" + nb(arr(besoin * 0.30), 0) + " kcal).</p>" +
      '<p class="small">C\'est une estimation : le besoin réel varie d\'une personne à l\'autre. Les pourcentages de ta recette sont maintenant calculés sur ton besoin.</p>' +
    "</div>";
  afficher();
});

afficher();
