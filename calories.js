/* Compteur de calories et de macronutriments (calories.html).
   Valeurs moyennes pour 100 g de denrée crue (sauf mention), arrondies d'après la table Ciqual (Anses).
   Format : [nom, kcal, protides, glucides, lipides, poids d'une pièce en g (facultatif)]. */
var DENREES = [
  // Viandes, volailles, charcuterie
  ["Blanc de poulet", 115, 23, 0, 2],
  ["Cuisse de poulet avec peau", 190, 18, 0, 13],
  ["Bœuf haché 5 % MG", 125, 21, 0, 5],
  ["Bœuf haché 15 % MG", 210, 18, 0, 15],
  ["Bœuf, entrecôte", 180, 20, 0, 11],
  ["Bœuf, paleron (à braiser)", 160, 21, 0, 8.5],
  ["Veau, escalope", 110, 22, 0, 2],
  ["Porc, filet mignon", 120, 22, 0, 3.5],
  ["Porc, échine", 200, 18, 0, 14],
  ["Agneau, gigot", 160, 20, 0, 9],
  ["Canard, magret avec peau", 300, 17, 0, 26],
  ["Jambon blanc", 115, 20, 1, 3.5, 40],
  ["Lardons fumés", 270, 15, 0.5, 23],
  ["Chair à saucisse", 280, 14, 1, 25],
  // Poissons, fruits de mer
  ["Saumon", 200, 20, 0, 13],
  ["Cabillaud", 80, 18, 0, 0.7],
  ["Merlu", 85, 18, 0, 1.2],
  ["Thon au naturel (conserve)", 115, 26, 0, 1],
  ["Crevettes cuites", 95, 21, 0, 1.2],
  ["Moules", 85, 12, 3.5, 2],
  // Œufs
  ["Œuf entier", 140, 12.5, 0.5, 10, 50],
  ["Jaune d'œuf", 320, 16, 0.5, 28, 18],
  ["Blanc d'œuf", 45, 10.5, 0.7, 0.2, 32],
  // Produits laitiers
  ["Lait entier", 65, 3.3, 4.8, 3.6],
  ["Lait demi-écrémé", 46, 3.3, 4.8, 1.6],
  ["Crème liquide entière 30 %", 290, 2.2, 3, 30],
  ["Crème fraîche épaisse 30 %", 290, 2.4, 3, 30],
  ["Crème légère 15 %", 160, 2.8, 4, 15],
  ["Beurre doux", 745, 0.7, 0.6, 82],
  ["Yaourt nature", 60, 4, 5, 3, 125],
  ["Fromage blanc 3 %", 75, 7.5, 4, 3.2],
  ["Emmental râpé", 380, 28, 0, 29.5],
  ["Comté", 410, 27, 0, 34],
  ["Parmesan", 390, 33, 0, 28],
  ["Mozzarella", 250, 18, 1, 19.5, 125],
  ["Fromage de chèvre (bûche)", 300, 18, 1, 25],
  ["Mascarpone", 430, 5, 3.5, 44],
  // Féculents, céréales, pains
  ["Farine de blé T55", 345, 10, 72, 1.2],
  ["Fécule de maïs (Maïzena)", 360, 0.3, 88, 0.1],
  ["Riz blanc cru", 355, 7.5, 78, 0.7],
  ["Riz blanc cuit", 140, 2.7, 30, 0.3],
  ["Pâtes crues", 355, 12.5, 70, 1.5],
  ["Pâtes cuites", 150, 5, 30, 0.8],
  ["Semoule de blé crue", 355, 12, 72, 1.5],
  ["Quinoa cru", 360, 14, 60, 6],
  ["Lentilles vertes crues", 330, 24, 48, 1.5],
  ["Pois chiches cuits", 140, 8, 18, 2.5],
  ["Pomme de terre", 80, 2, 17, 0.1],
  ["Patate douce", 85, 1.5, 18, 0.2],
  ["Flocons d'avoine", 370, 13.5, 58, 7],
  ["Pain baguette", 270, 9, 55, 1.3, 250],
  ["Pain de mie", 270, 8, 48, 4.5, 25],
  ["Chapelure", 380, 12, 73, 3.5],
  ["Pâte feuilletée", 400, 6, 37, 25],
  ["Pâte brisée", 420, 6, 45, 24],
  // Légumes
  ["Carotte", 36, 0.8, 7, 0.3, 100],
  ["Oignon", 37, 1.2, 7, 0.2, 100],
  ["Échalote", 70, 2, 14, 0.2, 25],
  ["Ail", 130, 6, 22, 0.5, 5],
  ["Tomate", 20, 0.8, 3, 0.3, 120],
  ["Courgette", 16, 1.2, 2, 0.3, 250],
  ["Aubergine", 22, 1, 3.5, 0.2, 300],
  ["Poivron", 30, 0.9, 5.5, 0.3, 150],
  ["Poireau", 30, 1.5, 4.5, 0.3],
  ["Champignon de Paris", 22, 3, 1, 0.3],
  ["Salade (laitue)", 15, 1.2, 1.5, 0.2],
  ["Épinards", 25, 2.8, 1.5, 0.4],
  ["Haricots verts", 30, 2, 4, 0.2],
  ["Petits pois", 80, 5.5, 11, 0.5],
  ["Brocoli", 35, 3, 3.5, 0.4],
  ["Chou-fleur", 25, 2, 3, 0.3],
  ["Céleri-rave", 25, 1.2, 3, 0.4],
  ["Concombre", 13, 0.6, 2, 0.1],
  ["Navet", 22, 0.8, 4, 0.2],
  ["Avocat", 205, 1.6, 1, 20.6, 150],
  // Fruits
  ["Pomme", 55, 0.3, 12, 0.2, 150],
  ["Poire", 55, 0.4, 12, 0.2, 150],
  ["Banane", 90, 1.1, 20, 0.3, 120],
  ["Orange", 45, 0.9, 9, 0.2, 150],
  ["Citron (jus)", 25, 0.4, 2.5, 0.2],
  ["Fraise", 35, 0.7, 6, 0.3],
  ["Framboise", 50, 1.4, 5, 0.6],
  ["Abricot", 45, 0.8, 9, 0.2, 40],
  // Matières grasses, sucres, épicerie
  ["Huile (olive, tournesol, colza)", 900, 0, 0, 100],
  ["Sucre semoule", 400, 0, 100, 0],
  ["Sucre glace", 400, 0, 100, 0],
  ["Miel", 325, 0.4, 81, 0],
  ["Confiture", 250, 0.4, 62, 0.1],
  ["Chocolat noir 70 %", 580, 8, 33, 42],
  ["Chocolat au lait", 550, 7, 55, 33],
  ["Cacao en poudre non sucré", 380, 20, 15, 22],
  ["Poudre d'amande", 620, 21, 6, 53],
  ["Noisettes", 650, 15, 8, 62],
  ["Noix (cerneaux)", 700, 15, 8, 65],
  ["Gélatine (feuilles)", 340, 85, 0, 0.1, 2],
  ["Lait de coco", 190, 2, 3, 19],
  ["Tofu nature", 120, 13, 1.5, 7],
  ["Mayonnaise", 700, 1.5, 1.5, 77],
  ["Moutarde", 150, 7, 5, 11],
  ["Ketchup", 110, 1.2, 25, 0.2],
  ["Sauce soja", 60, 8, 6, 0.5]
];

var REPERES = { kcal: 2000, p: 50, g: 260, l: 70 };
var recette = []; // {nom, g, kcal, p, gl, l} (valeurs pour 100 g)

function el(id) { return document.getElementById(id); }
function sansAccent(s) { return s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/œ/g, "oe"); }
function nb(x, dec) { return x.toLocaleString("fr-FR", { maximumFractionDigits: dec, minimumFractionDigits: 0 }); }
function echappe(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }

/* ---------- Recherche ---------- */
function chercher() {
  var q = sansAccent(el("cherche").value.trim());
  var zone = el("resultats");
  if (q.length < 2) { zone.innerHTML = ""; return; }
  var mots = q.split(/\s+/);
  // Les denrées dont un mot commence par la recherche passent en premier (« oeuf » avant « bœuf »)
  var trouves = DENREES.map(function (d) {
    var n = sansAccent(d[0]), debut = 0;
    var ok = mots.every(function (m) {
      if (n.indexOf(m) === -1) return false;
      if (new RegExp("(^|[^a-z])" + m.replace(/[^a-z0-9]/g, "")).test(n)) debut++;
      return true;
    });
    return ok ? { d: d, score: debut * 2 + (n.indexOf(mots[0]) === 0 ? 1 : 0) } : null;
  }).filter(Boolean).sort(function (a, b) { return b.score - a.score; })
    .slice(0, 8).map(function (x) { return x.d; });
  if (!trouves.length) {
    zone.innerHTML = '<p class="small">Rien trouvé. Tu peux l\'ajouter toi-même avec l\'étiquette (en bas de la page).</p>';
    return;
  }
  zone.innerHTML = trouves.map(function (d) {
    var piece = d[5] ? " · 1 pièce ≈ " + d[5] + " g" : "";
    return '<button type="button" class="cal-choix" data-i="' + DENREES.indexOf(d) + '">' +
      '<span class="cal-choix-nom">' + echappe(d[0]) + '</span>' +
      '<span class="small">' + d[1] + ' kcal / 100 g' + piece + '</span></button>';
  }).join("");
}

function ajouter(nom, g, kcal, p, gl, l) {
  recette.push({ nom: nom, g: g, kcal: kcal, p: p, gl: gl, l: l });
  afficher();
  var champs = document.querySelectorAll("#lignes input");
  if (champs.length) { champs[champs.length - 1].focus(); champs[champs.length - 1].select(); }
}

/* ---------- Calculs et affichage ---------- */
function calcul(x) {
  var k = x.g / 100;
  return { kcal: x.kcal * k, p: x.p * k, gl: x.gl * k, l: x.l * k };
}

function afficher() {
  var tot = { g: 0, kcal: 0, p: 0, gl: 0, l: 0 };
  el("lignes").innerHTML = recette.map(function (x, i) {
    var c = calcul(x);
    tot.g += x.g; tot.kcal += c.kcal; tot.p += c.p; tot.gl += c.gl; tot.l += c.l;
    return "<tr><td>" + echappe(x.nom) + "</td>" +
      '<td><input type="number" min="0" step="any" inputmode="decimal" value="' + x.g + '" data-i="' + i + '" aria-label="Poids de ' + echappe(x.nom) + ' en grammes"></td>' +
      "<td>" + nb(c.kcal, 0) + "</td><td>" + nb(c.p, 1) + "</td><td>" + nb(c.gl, 1) + "</td><td>" + nb(c.l, 1) + "</td>" +
      '<td><button type="button" class="cal-suppr" data-i="' + i + '" aria-label="Retirer ' + echappe(x.nom) + '">✕</button></td></tr>';
  }).join("");
  el("vide").hidden = recette.length > 0;
  el("total").innerHTML = recette.length ?
    "<tr><th>Total</th><th>" + nb(tot.g, 0) + " g</th><th>" + nb(tot.kcal, 0) + "</th><th>" + nb(tot.p, 1) + "</th><th>" + nb(tot.gl, 1) + "</th><th>" + nb(tot.l, 1) + "</th><th></th></tr>" : "";
  bilan(tot);
}

function bilan(tot) {
  var zone = el("bilan");
  if (!recette.length || tot.kcal <= 0) { zone.innerHTML = ""; return; }
  var n = Math.max(1, parseInt(el("portions").value, 10) || 1);
  var por = { g: tot.g / n, kcal: tot.kcal / n, p: tot.p / n, gl: tot.gl / n, l: tot.l / n };
  // Part de l'énergie apportée par chaque macronutriment (4, 4 et 9 kcal par gramme)
  var eP = tot.p * 4, eG = tot.gl * 4, eL = tot.l * 9, eT = eP + eG + eL || 1;
  var pc = { p: Math.round(eP / eT * 100), g: Math.round(eG / eT * 100) };
  pc.l = 100 - pc.p - pc.g;
  function rep(v, r) { return Math.round(v / r * 100) + " %"; }
  var pour100 = tot.g > 0 ? nb(tot.kcal / tot.g * 100, 0) + " kcal pour 100 g de préparation" : "";

  zone.innerHTML =
    '<div class="card cal-bilan">' +
      '<h3>Par portion <span class="small">(' + n + " portion" + (n > 1 ? "s" : "") + ", " + nb(por.g, 0) + " g environ)</span></h3>" +
      '<div class="infos">' +
        info("Énergie", nb(por.kcal, 0) + " kcal", nb(por.kcal * 4.184, 0) + " kJ · " + rep(por.kcal, REPERES.kcal) + " des repères") +
        info("Protides", nb(por.p, 1) + " g", rep(por.p, REPERES.p) + " des repères") +
        info("Glucides", nb(por.gl, 1) + " g", rep(por.gl, REPERES.g) + " des repères") +
        info("Lipides", nb(por.l, 1) + " g", rep(por.l, REPERES.l) + " des repères") +
      "</div>" +
      "<h3>D'où vient l'énergie ?</h3>" +
      '<div class="cal-barre" role="img" aria-label="Protides ' + pc.p + ' %, glucides ' + pc.g + ' %, lipides ' + pc.l + ' %">' +
        barre("p", pc.p) + barre("g", pc.g) + barre("l", pc.l) +
      "</div>" +
      '<p class="cal-legende"><span><span class="pt p"></span> Protides ' + pc.p + ' %</span><span><span class="pt g"></span> Glucides ' + pc.g + ' %</span><span><span class="pt l"></span> Lipides ' + pc.l + " %</span></p>" +
      '<p class="small">' + pour100 + ". Pour toute la recette : " + nb(tot.kcal, 0) + " kcal.</p>" +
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
  var d = DENREES[+b.dataset.i];
  ajouter(d[0], d[5] || 100, d[1], d[2], d[3], d[4]);
  el("cherche").value = ""; el("resultats").innerHTML = "";
});
el("lignes").addEventListener("input", function (e) {
  if (e.target.tagName !== "INPUT") return;
  var x = recette[+e.target.dataset.i];
  x.g = Math.max(0, parseFloat(String(e.target.value).replace(",", ".")) || 0);
  // Mettre à jour la ligne et les totaux sans reconstruire le champ en cours de saisie
  var tr = e.target.closest("tr"), c = calcul(x);
  tr.cells[2].textContent = nb(c.kcal, 0); tr.cells[3].textContent = nb(c.p, 1);
  tr.cells[4].textContent = nb(c.gl, 1); tr.cells[5].textContent = nb(c.l, 1);
  var tot = { g: 0, kcal: 0, p: 0, gl: 0, l: 0 };
  recette.forEach(function (y) { var k = calcul(y); tot.g += y.g; tot.kcal += k.kcal; tot.p += k.p; tot.gl += k.gl; tot.l += k.l; });
  el("total").innerHTML = "<tr><th>Total</th><th>" + nb(tot.g, 0) + " g</th><th>" + nb(tot.kcal, 0) + "</th><th>" + nb(tot.p, 1) + "</th><th>" + nb(tot.gl, 1) + "</th><th>" + nb(tot.l, 1) + "</th><th></th></tr>";
  bilan(tot);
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
  ajouter(f.nom.value.trim() || "Denrée", v("g"), v("kcal"), v("p"), v("gl"), v("l"));
  f.reset();
});

afficher();
