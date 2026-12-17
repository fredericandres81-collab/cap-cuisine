// Aide-mémoire des pâtes et préparations de base (formateur). Quantités en kg ou en litres sauf mention.
// Format : groupes → cartes { t: titre, c: colonnes, r: lignes [libellé, valeurs…], n: note }
window.MEMO_PATES = [
  { g: "Pâtes à foncer et sablées", cartes: [
    { t: "Pâtes à foncer", c: ["", "Brisée", "À foncer", "Sucrée / sablée"], r: [
      ["Farine", "1", "1", "1"], ["Beurre", "0,500", "0,500", "0,500"], ["Sel", "0,020", "0,020", "0,005"],
      ["Eau", "0,250 l", "0,150 l", "—"], ["Sucre", "—", "0,050", "—"], ["Œufs", "—", "2", "3 à 5"], ["Sucre glace", "—", "—", "0,500"]] },
    { t: "Pâtes sablées", c: ["", "A (diamants)", "B (à foncer)", "C (fine)"], r: [
      ["Beurre", "0,800", "0,400", "0,400"], ["Sucre", "0,500", "0,300", "0,125"], ["Œufs", "4", "3 à 4", "4 jaunes"],
      ["Farine", "1", "1", "0,600"], ["Lait", "2 à 3 (cl)", "—", "PM"], ["Vanille", "—", "—", "—"]] }
  ]},
  { g: "Pâtes à choux, à frire, à crêpes, à nouilles", cartes: [
    { t: "Pâte à choux", c: ["", "A", "B", "Pour décor"], r: [
      ["Eau", "1 l", "0,5 l + 0,5 l de lait", "—"], ["Beurre", "0,400", "0,500", "0,050"], ["Sel", "0,010", "0,010", "—"],
      ["Sucre", "0,020", "—", "—"], ["Farine", "0,600", "0,600", "0,120"], ["Œufs", "1 l", "0,900", "0,160"], ["Lait chaud", "—", "0,100", "0,130"]] },
    { t: "Pâte à crêpes", c: ["", "Quantité"], r: [
      ["Lait", "1 l"], ["Farine", "0,500"], ["Œufs", "8"], ["Sel", "0,020"], ["Sucre", "0,050"], ["Matière grasse", "0,100"]] },
    { t: "Pâte à frire", c: ["", "Quantité"], r: [
      ["Farine", "1"], ["Œufs", "10"], ["Sel", "0,020"], ["Bière", "1 l"], ["Huile", "0,10 l"]] },
    { t: "Pâte à nouilles", c: ["", "Quantité"], r: [
      ["Farine", "0,500"], ["Œufs", "5"], ["Jaunes", "2"], ["Sel", "0,015"]] }
  ]},
  { g: "Pâtes feuilletées et levées-feuilletées", cartes: [
    { t: "Feuilletage", c: ["", "A", "B", "Chocolat"], r: [
      ["Farine", "1", "1", "1"], ["Sel", "0,020", "0,020", "0,020"], ["Beurre (détrempe)", "0,100", "0,250", "0,100"],
      ["Eau", "0,500", "0,500", "0,500"], ["MG de tourage", "0,800", "0,500", "0,700"]] },
    { t: "Feuilletage inversé (hollandais) et écossais", c: ["", "Inversé phase 1", "Inversé phase 2", "Écossais (rapide)"], r: [
      ["Farine", "0,200", "0,500", "1"], ["Sel", "—", "0,010", "0,020"], ["Beurre", "0,200", "—", "0,800"], ["Eau", "—", "0,300", "0,500 l"]] },
    { t: "Croissants", c: ["", "A", "B"], r: [
      ["Farine", "1", "1"], ["Sel", "0,020", "0,020"], ["Sucre", "0,100", "0,100"], ["Beurre", "0,050", "—"],
      ["Levure de boulanger", "0,040", "0,040"], ["Eau (ou lait)", "0,540", "0,300"], ["MG de tourage", "0,540", "0,300"], ["Lait en poudre", "—", "0,050"]] }
  ]},
  { g: "Pâtes levées et pains", cartes: [
    { t: "Brioche", c: ["", "A", "B", "Chocolat"], r: [
      ["Farine", "1", "1", "1"], ["Levure", "0,030", "0,030", "0,030"], ["Sel", "0,020", "0,020", "0,020"], ["Sucre", "0,100", "0,100", "0,100"],
      ["Œufs", "8", "0,600", "0,600"], ["Eau", "0,200 environ", "—", "—"], ["Lait en poudre", "0,100", "0,100", "—"], ["Beurre", "0,500", "0,600", "0,600"], ["Cacao en poudre", "—", "—", "0,125"]] },
    { t: "Pains de mie", c: ["", "Mie 1", "Mie 2", "Ordre"], r: [
      ["Farine T45", "1", "1", "1"], ["Sucre", "0,020", "0,040", "1"], ["Sel", "0,020", "0,020", "1"], ["Lait en poudre", "0,040", "0,060", "1"],
      ["Eau", "0,525 l", "0,500 l", "1"], ["Levure de boulanger", "0,025 (sèche)", "0,040", "1"], ["Matière grasse", "0,100", "0,200", "2"]],
      n: "Ordre : 1 = tout pétrir ensemble, 2 = incorporer la matière grasse ensuite." },
    { t: "Pain décor", c: ["", "Quantité"], r: [
      ["Farine", "0,450"], ["Sel", "0,020"], ["Beurre", "0,050"], ["Levure", "0,020"], ["Eau", "0,020 l"]] },
    { t: "Pains spéciaux", c: ["Pain", "Composition"], r: [
      ["Repère", "20 g de sel par kg de farine"],
      ["Rustique", "1 kg de farine, 600 g d'eau, 20 g de levure, 400 g de levain fermenté"],
      ["Feuillou (pâte bâtarde)", "1 kg de farine de blé, sel, 25 g de levure, 500 à 600 g d'eau"],
      ["Pain au citron", "300 g de farine et le zeste de 4 citrons pour 1,5 kg de pâte à feuillou"],
      ["Pain aux algues", "1 kg de farine T55, 600 g d'eau, algues en poudre ou en purée"],
      ["Pain brié", "Farine T55, 25 g de sel, 20 g de levure, 100 g de margarine, 100 g d'eau, 3,5 kg de pâte fermentée"],
      ["Baguette viennoise", "1 kg de farine T55 ou de gruau, 150 g de sucre, 40 g de sel, 100 g de levure, 1 l de lait, 200 g de margarine incorporée en début de pétrissage ; pâtons de 350 g, pousse 1 h à 1 h 15"],
      ["Pain de mie", "1,250 kg de farine T55, 20 g de sel, 75 g de levure, 500 g de lait, 3 œufs, 250 g de beurre et 40 g de sucre incorporés après pétrissage ; façonner en boules et mouler"]] }
  ]},
  { g: "Biscuits et petits fours", cartes: [
    { t: "Génoise", c: ["", "Quantité"], r: [["Sucre", "0,125"], ["Farine", "0,125"], ["Œufs", "4"], ["Beurre", "0,050"]] },
    { t: "Biscuit à la cuillère", c: ["", "Quantité"], r: [["Farine", "0,500"], ["Sucre", "0,500"], ["Œufs", "20"]] },
    { t: "Madeleines", c: ["", "Quantité", "Ordre"], r: [
      ["Beurre", "0,125", "4"], ["Sucre", "0,125", "1"], ["Œufs (jaunes)", "4", "2"], ["Œufs (blancs)", "4", "1"], ["Farine", "0,125", "3"]],
      n: "Ordre d'incorporation : 1 en premier, 4 en dernier." },
    { t: "Langues de chat", c: ["", "Quantité"], r: [["Beurre", "0,250"], ["Sucre glace", "0,400"], ["Blancs d'œufs", "10"], ["Farine", "0,400"], ["Vanille", "PM"]] },
    { t: "Tuiles spéciales", c: ["", "Quantité"], r: [["Beurre", "0,250"], ["Farine", "0,250"], ["Sucre", "0,200"], ["Œufs", "4"], ["Amandes", "0,200"]] },
    { t: "Tulipes", c: ["", "Quantité"], r: [["Blancs d'œufs", "4"], ["Farine", "0,100"], ["Sucre glace", "0,140"], ["Beurre", "0,080"]] },
    { t: "Dentelles", c: ["", "Quantité"], r: [["Beurre", "0,100"], ["Jus d'orange", "0,100"], ["Sucre semoule", "0,100"], ["Vergeoise", "0,100"]] },
    { t: "Pâte à décor", c: ["", "Quantité"], r: [["Beurre pommade", "0,080"], ["Sucre glace", "0,080"], ["Blancs d'œufs", "2 à 3"], ["Farine", "0,040"], ["Cacao", "0,020"]] }
  ]},
  { g: "Crèmes et appareils sucrés", cartes: [
    { t: "Crème anglaise", c: ["", "Quantité"], r: [["Lait", "1 l"], ["Sucre", "0,200"], ["Jaunes d'œufs", "10"]] },
    { t: "Glace vanille", c: ["", "Quantité"], r: [["Lait", "1 l"], ["Sucre", "0,200"], ["Jaunes d'œufs", "8"], ["Vanille", "PM"]] },
    { t: "Crème pâtissière", c: ["", "Quantité"], r: [["Lait", "1 l"], ["Jaunes d'œufs", "8 à 10"], ["Sucre", "0,200"], ["Fécule", "0,050"], ["Farine", "0,050"], ["Vanille", "PM"]] },
    { t: "Crème d'amande", c: ["", "Quantité"], r: [["Beurre", "1"], ["Sucre", "1"], ["Œufs", "16 (par kg)"], ["Amande en poudre", "1"], ["Amande amère", "facultatif"], ["Vanille", "PM"], ["Rhum", "PM"]] },
    { t: "Frangipane", c: ["", "Proportion"], r: [["Crème pâtissière", "1/3"], ["Crème d'amande", "2/3"]] },
    { t: "Crème au beurre", c: ["", "Quantité"], r: [["Beurre", "1"], ["Jaunes d'œufs", "24 (par kg)"], ["Sucre", "0,800"], ["Eau", "0,25 l"], ["Arôme", "PM"]] },
    { t: "Crème brûlée", c: ["", "Quantité"], r: [["Lait", "0,25 l"], ["Crème", "0,75 l"], ["Jaunes d'œufs", "6"], ["Sucre", "0,150"], ["Cassonade", "pour le glaçage"]],
      n: "Même principe que l'appareil à crème prise sucrée, cuit en cassolette." },
    { t: "Crème entremets", c: ["", "Quantité"], r: [["Crème pâtissière", "1"], ["Crème Chantilly", "1 l"], ["Gélatine", "8 feuilles"]] },
    { t: "Sabayon", c: ["", "Quantité"], r: [["Jaunes d'œufs", "24"], ["Sucre", "1"], ["Vin doux", "1 l"]] }
  ]},
  { g: "Travail du sucre", cartes: [
    { t: "Sucre tourné", c: ["", "Quantité"], r: [["Sucre", "1"], ["Eau", "0,450 l"], ["Glucose", "0,100"]] },
    { t: "Sucre tiré", c: ["", "Quantité"], r: [["Sucre", "1"], ["Eau", "0,4 l"], ["Crème de tartre", "0,010"], ["Glucose", "0,100"]] },
    { t: "Pastillage", c: ["", "Quantité"], r: [["Sucre glace", "2"], ["Gélatine", "10 feuilles"], ["Jus de citron", "1"], ["Eau", "0,05 l"]], n: "Fraser 2 fois." }
  ]},
  { g: "Sauces, liaisons et repères cuisine", cartes: [
    { t: "Roux et beurre manié", c: ["", "Proportion"], r: [["Beurre", "50 %"], ["Farine", "50 %"]] },
    { t: "Consistance pour 1 litre de liquide", c: ["Consistance", "Beurre / farine (g)"], r: [["Légère", "40 / 40"], ["Normale", "50 / 50"], ["Épaisse", "70 / 70"], ["Très épaisse", "120 / 120"]] },
    { t: "Mayonnaise (20 couverts)", c: ["", "Quantité"], r: [["Jaunes d'œufs", "4"], ["Huile", "1 l"]] },
    { t: "Hollandaise ou béarnaise (20 couverts)", c: ["", "Quantité"], r: [["Jaunes d'œufs", "12"], ["Beurre", "1"]] },
    { t: "Appareil à quiche (10 couverts)", c: ["", "Quantité"], r: [["Jaunes d'œufs", "4"], ["Œufs", "4"], ["Crème", "4 dl"], ["Lait", "4 dl"]] },
    { t: "Velouté sauce (10 couverts)", c: ["", "Quantité"], r: [["Jaunes d'œufs", "3"], ["Crème", "1 dl"], ["Fond", "1 l"]] },
    { t: "Velouté potage (10 couverts)", c: ["", "Quantité"], r: [["Jaunes d'œufs", "6"], ["Crème", "2 dl"], ["Fond", "2 l"]] },
    { t: "Crudités", c: ["", "Quantité"], r: [["Légumes bruts", "0,300 par personne"]] },
    { t: "Les trois modes de cuisson", c: ["Mode", "Exemples"], r: [["Concentration", "Rôtir, poêler, vapeur"], ["Expansion", "Pocher départ à froid, blanchir"], ["Mixte", "Ragoût, braiser"]] }
  ]}
];
