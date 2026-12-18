// Cours de GESTION APPLIQUÉE — un onglet par séance du séquençage du formateur (CAP 1 et CAP 2),
// communs au CAP Cuisine et au CAP CSHCR (mêmes séances que quizzes-seq-gestion.js). Rédaction originale (17/12/2026).
// Blocs : voir cours-techno.js.
window.COURS_GESTION = [
{ id: "g-restauration", seance: "CAP 1 · Séances 2 et 3 · Fiche 1", titre: "Les types de restauration",
  intro: "Tu ne travailles pas de la même façon dans une cantine, un fast-food ou un restaurant étoilé. Pour bien choisir ton stage, ton futur emploi et adapter ton travail, il faut connaître les différentes formes de restauration.",
  blocs: [
  { o: ["Distinguer restauration commerciale et restauration collective.", "Donner des exemples d'établissements pour chaque type.", "Calculer un ticket moyen."] },
  { h: "Deux grandes familles", t: { c: ["", "Restauration commerciale", "Restauration collective"], r: [
    ["Qui mange ?", "Tout le monde : le client choisit librement.", "Un public précis : élèves, salariés, patients, résidents."],
    ["Objectif", "Gagner de l'argent (faire du bénéfice).", "Nourrir à prix modéré, avec des menus équilibrés."],
    ["Exemples", "Restaurant traditionnel, gastronomique, brasserie, bistrot, restauration rapide, chaînes.", "Cantine scolaire, restaurant d'entreprise, hôpital, EHPAD, armée, prison."],
    ["Prix", "Fixé librement par le restaurateur.", "Bas, parfois en partie payé par la collectivité ou l'employeur."]] } },
  { h: "La restauration collective : deux façons de la gérer", l: ["Gestion directe (autogérée) : la collectivité (mairie, hôpital, entreprise) emploie elle-même ses cuisiniers.", "Gestion concédée : la collectivité confie la cuisine à une société spécialisée (Sodexo, Elior, Compass…), qui emploie le personnel."] },
  { h: "Indépendant ou chaîne ?", p: "Un restaurant indépendant appartient à un patron qui décide de tout : carte, prix, décoration. Un restaurant de chaîne porte la même enseigne que d'autres, avec la même carte et les mêmes méthodes. Il peut appartenir au groupe (succursale) ou à un patron qui paie pour utiliser la marque (franchise)." },
  { h: "Les attentes des clients", p: "Un même client n'attend pas la même chose selon le moment : le midi en semaine, il veut être servi vite et pas cher ; le samedi soir entre amis, il cherche l'ambiance ; pour un anniversaire, il veut un service soigné. Le restaurant adapte son offre : menu du jour le midi, carte plus longue le soir, offre végétarienne, vente à emporter." },
  { h: "Mesurer l'activité", t: { c: ["Indicateur", "Ce que c'est"], r: [
    ["Nombre de couverts", "Nombre de repas servis (un client = un couvert)."],
    ["Chiffre d'affaires (CA)", "Total des ventes sur une période."],
    ["Ticket moyen", "Ce que dépense en moyenne un client : CA ÷ nombre de couverts."]] } },
  { ex: "Samedi soir, le restaurant a encaissé 3 000 € pour 100 couverts. Ticket moyen = 3 000 ÷ 100 = 30 €. Chaque client a dépensé en moyenne 30 €.", tx: "Exemple de calcul" },
  { a: "Commerciale : le client choisit et paie, le but est le bénéfice. Collective : un public précis, des prix bas, en gestion directe ou concédée. Ticket moyen = CA ÷ couverts." }
]},
{ id: "g-obligations", seance: "CAP 1 · Séance 4 · Fiche 2", titre: "Les obligations réglementaires du restaurateur",
  intro: "Ouvrir un restaurant, ce n'est pas seulement cuisiner. La loi impose des règles pour informer le client, protéger sa santé et encadrer la vente d'alcool. En cas de contrôle, le restaurateur doit pouvoir montrer qu'il les respecte.",
  blocs: [
  { o: ["Citer les informations obligatoires pour le client (prix, allergènes, origine des viandes).", "Nommer les 14 allergènes.", "Connaître les taux de TVA de la restauration."] },
  { h: "Informer le client", l: ["Afficher dehors les prix des menus et d'une sélection de plats et de boissons, TTC et service compris.", "À l'intérieur, une carte avec tous les prix.", "Indiquer l'origine des viandes (bœuf, porc, agneau, volaille).", "Informer sur les 14 allergènes, par écrit, avant la commande.", "Ne pas tromper : « fait maison » uniquement si le plat est cuisiné sur place à partir de produits bruts ; « frais » uniquement si le produit n'est ni surgelé ni en conserve."] },
  { h: "Les 14 allergènes à déclarer", p: "Gluten (blé, seigle, orge, avoine), crustacés, œufs, poissons, arachides, soja, lait, fruits à coque (noix, noisettes, amandes…), céleri, moutarde, sésame, sulfites (vin, fruits secs), lupin, mollusques." },
  { ex: "Un client demande si la tarte au citron contient des fruits à coque. Tu ne réponds pas « je crois que non » : tu vas vérifier le classeur des allergènes ou tu demandes au chef. Une erreur peut envoyer quelqu'un à l'hôpital.", tx: "Exemple" },
  { h: "L'hygiène et les contrôles", l: ["Une personne de l'équipe doit avoir suivi la formation hygiène de 14 h (sauf si un salarié a un diplôme qui la couvre, comme le CAP Cuisine).", "Le restaurant tient un plan de maîtrise sanitaire (PMS) : bonnes pratiques d'hygiène, plan HACCP, traçabilité, relevés de températures, plan de nettoyage.", "Les résultats des contrôles sont publiés sur le site Alim'confiance : très satisfaisant, satisfaisant, à améliorer, à corriger de manière urgente.", "En cas de danger, l'administration peut fermer l'établissement."] },
  { h: "Vendre de l'alcool : les licences", t: { c: ["Licence", "Ce qu'elle permet"], r: [
    ["Petite licence restaurant", "Servir, avec les repas, les boissons sans alcool et les alcools du 3e groupe (vin, bière, cidre)."],
    ["Licence restaurant", "Servir toutes les boissons alcoolisées, mais seulement avec les repas."]] }, p2: "Le permis d'exploitation est obligatoire : il s'obtient après une formation." },
  { h: "La TVA en restauration", t: { c: ["Taux", "Ce qui est concerné"], r: [
    ["10 %", "Nourriture et boissons sans alcool consommées sur place, ventes à emporter à consommer tout de suite."],
    ["20 %", "Boissons alcoolisées."],
    ["5,5 %", "Certains produits à emporter qui ne se mangent pas tout de suite (ex. pâtisserie à emporter pour le soir)."]] } },
  { h: "Les obligations d'employeur", l: ["Déclarer chaque embauche avant l'arrivée du salarié.", "Tenir le registre unique du personnel.", "Afficher les informations obligatoires : horaires, consignes de sécurité, coordonnées de l'inspection du travail et du médecin du travail."] },
  { a: "Prix affichés TTC dehors et dedans, allergènes et origine des viandes écrits, « fait maison » seulement si c'est vrai, PMS à jour, licence pour l'alcool. TVA : 10 % sur place, 20 % alcool." }
]},
{ id: "g-commande", seance: "CAP 1 · Séance 5 · Fiche 3", titre: "Approvisionnement : de la commande à la livraison",
  intro: "Si le chef commande trop, il jette. S'il commande trop peu, il manque de produits en plein service. Bien commander, c'est un savant calcul entre les couverts prévus, les recettes et ce qui reste en stock.",
  blocs: [
  { o: ["Suivre le circuit d'un achat, du besoin au paiement.", "Remplir un bon de commande.", "Choisir un fournisseur avec des critères."] },
  { h: "Le circuit d'un achat", n: ["Le besoin : on prévoit les couverts et les menus.", "Le bon de commande : on écrit ce qu'on veut, en quelle quantité, à quel prix.", "La livraison : le livreur apporte la marchandise avec un bon de livraison.", "Le contrôle : on vérifie, on note les réserves.", "Le rangement : chaque produit à sa place.", "La facture : le fournisseur réclame le paiement.", "Le paiement, à la date prévue."], p2: "Chaque document se garde : ils servent à vérifier que tout correspond." },
  { s: {"type": "frise", "titre": "Le circuit d'un achat", "items": [{"t": "Besoin", "d": "couverts et menus prévus"}, {"t": "Bon de commande", "d": "quoi, combien, à quel prix"}, {"t": "Livraison", "d": "avec le bon de livraison"}, {"t": "Contrôle", "d": "réserves notées", "ton": "sale"}, {"t": "Rangement", "ton": "froid"}, {"t": "Facture", "ton": "dore"}, {"t": "Paiement", "d": "à la date prévue", "ton": "propre"}]} },
  { h: "Le bon de commande", p: "Il contient : les coordonnées du restaurant et du fournisseur, la date, la référence et la désignation de chaque produit, les quantités, les prix unitaires, la date et le lieu de livraison, la signature. On commande par écrit (bon, mail, site du fournisseur) pour pouvoir vérifier ensuite." },
  { h: "Combien commander ?", p: "Quantité à commander = besoins prévus − stock restant. Les besoins se calculent avec les fiches techniques et le nombre de couverts prévus.",
    ex: "Jeudi, 80 couverts sont prévus avec du poulet basquaise. La fiche technique demande 150 g de cuisse de poulet par personne : 80 × 0,150 = 12 kg. Il reste 3 kg en chambre froide : tu commandes 12 − 3 = 9 kg.", tx: "Exemple de calcul" },
  { h: "Les niveaux de stock", t: { c: ["Niveau", "Rôle"], r: [
    ["Stock de sécurité", "Petite réserve pour faire face à un imprévu (retard de livraison, groupe surprise)."],
    ["Stock minimum (d'alerte)", "Quand on l'atteint, on commande."],
    ["Stock maximum", "À ne pas dépasser : place limitée, argent bloqué, risque de dates dépassées."]] } },
  { h: "Choisir un fournisseur", l: ["La qualité des produits.", "Le prix (on compare avec la mercuriale, la liste des prix du moment).", "Les délais et la fréquence de livraison.", "Les conditions de paiement.", "La fiabilité et le respect de l'hygiène.", "La proximité : les circuits courts (un seul intermédiaire au maximum) font vivre les producteurs locaux."] },
  { at: "Si un produit manque ou arrive abîmé, écris-le précisément sur le bon de livraison (« 2 kg de moules manquants », « barquette percée ») et fais signer le livreur. Sans réserve écrite, tu ne pourras rien réclamer.", ta: "Les réserves" },
  { a: "Besoin → commande → livraison → contrôle → rangement → facture → paiement. Quantité à commander = besoins − stock. Toujours par écrit." }
]},
{ id: "g-facture", seance: "CAP 1 · Séance 6 · Fiche 4", titre: "Approvisionnement : contrôler la facture",
  intro: "Avant de payer, on vérifie que la facture correspond à ce qui a été commandé et livré. Il faut aussi savoir lire les calculs : prix hors taxes, remises, TVA, prix toutes taxes comprises.",
  blocs: [
  { o: ["Comparer bon de commande, bon de livraison et facture.", "Passer d'un prix HT à un prix TTC.", "Calculer une facture avec remise et escompte."] },
  { h: "Trois documents à comparer", t: { c: ["Document", "Il dit…"], r: [
    ["Bon de commande", "Ce que j'ai demandé."],
    ["Bon de livraison", "Ce que j'ai reçu (avec mes réserves)."],
    ["Facture", "Ce que je dois payer."]] }, p2: "Toute différence est signalée au fournisseur. S'il reconnaît l'erreur, il envoie un avoir, un document qui réduit ou annule la somme à payer." },
  { h: "HT, TVA, TTC", l: ["HT : hors taxes, le prix sans la taxe.", "TVA : taxe sur la valeur ajoutée, reversée à l'État.", "TTC : toutes taxes comprises, le prix payé.", "Montant de TVA = prix HT × taux.", "Prix TTC = prix HT + TVA, ou prix HT × (1 + taux)."] },
  { ex: "Un plat vendu 50 € HT sur place (TVA 10 %) : TVA = 50 × 0,10 = 5 €. Prix TTC = 50 + 5 = 55 €, ou directement 50 × 1,10 = 55 €.", tx: "Exemple" },
  { h: "Les réductions", t: { c: ["Réduction", "Quand ?"], r: [
    ["Rabais", "Le produit a un défaut de qualité ou de conformité."],
    ["Remise", "On achète une grande quantité, ou on est un client important."],
    ["Ristourne", "Sur le total des achats d'une période (fin d'année par exemple)."],
    ["Escompte", "On paie plus tôt que prévu. Il se calcule après les autres réductions."]] } },
  { h: "L'ordre de calcul d'une facture", n: ["Prix brut = quantité × prix unitaire.", "On retire les réductions commerciales (rabais, remise, ristourne) : on obtient le net commercial.", "On retire l'escompte : on obtient le net financier (c'est le total HT).", "On ajoute la TVA : on obtient le net à payer TTC."] },
  { s: {"type": "frise", "vertical": true, "titre": "Exemple : une facture de 240 € brut", "items": [{"t": "Prix brut", "d": "240,00 €", "ton": "neutre"}, {"t": "Net commercial", "d": "240,00 − 5 % de remise = 228,00 €", "ton": "dore"}, {"t": "Net financier = total HT", "d": "228,00 − 2 % d'escompte = 223,44 €", "ton": "chaud"}, {"t": "Net à payer TTC", "d": "223,44 + 12,29 € de TVA (5,5 %) = 235,73 €", "ton": "propre"}], "note": "Toujours dans cet ordre : les réductions commerciales, puis l'escompte, puis la TVA."} },
  { ex: "20 kg de filets de poisson à 12 € HT le kg. Brut : 20 × 12 = 240 €. Remise 5 % : 240 × 0,05 = 12 €, net commercial 228 €. Escompte 2 % : 228 × 0,02 = 4,56 €, net financier 223,44 €. TVA 5,5 % (taux des denrées alimentaires achetées) : 223,44 × 0,055 = 12,29 €. Net à payer : 235,73 € TTC.", tx: "Exemple complet" },
  { h: "Comparer les prix", p: "Pour comparer deux fournisseurs, on ramène au prix unitaire : prix total ÷ nombre d'unités (au kilo, au litre, à la pièce). Un seau de 5 kg à 22 € revient à 4,40 € le kg ; un sachet de 1 kg à 5 € coûte plus cher au kilo." },
  { at: "Les factures se gardent 10 ans. Elles servent aux calculs de coûts et aux contrôles fiscaux.", ta: "À savoir" },
  { a: "Commande = ce que je veux, livraison = ce que je reçois, facture = ce que je paie. TTC = HT × (1 + taux). Ordre : brut, réductions, escompte, TVA." }
]},
{ id: "g-stocks", seance: "CAP 1 · Séances 8 et 9 · Fiche 5", titre: "Gérer les stocks et l'inventaire",
  intro: "Le stock, c'est de l'argent posé sur les étagères. Trop de stock, c'est de l'argent bloqué et des produits qui périment. Pas assez, c'est la rupture en plein service. La fiche de stock et l'inventaire permettent de garder le bon niveau.",
  blocs: [
  { o: ["Tenir une fiche de stock.", "Calculer un stock final et un écart d'inventaire.", "Calculer la valeur d'un stock."] },
  { h: "La fiche de stock", p: "Pour chaque produit, on note les entrées (livraisons) et les sorties (bons d'économat, quand un cuisinier sort un produit de la réserve). On peut ainsi connaître à tout moment le stock théorique.",
    t: { c: ["Date", "Libellé", "Entrées", "Sorties", "Stock"], r: [
      ["1er", "Stock initial", "", "", "12 kg"],
      ["3", "Livraison", "20 kg", "", "32 kg"],
      ["5", "Bon d'économat n° 14", "", "15 kg", "17 kg"],
      ["8", "Bon d'économat n° 18", "", "10 kg", "7 kg"]] },
    p2: "Stock final = stock initial + entrées − sorties = 12 + 20 − 25 = 7 kg." },
  { h: "L'inventaire", l: ["Inventaire physique : on compte réellement ce qui est en réserve, à date fixe (souvent en fin de mois).", "Inventaire permanent : la fiche de stock est mise à jour à chaque mouvement.", "Écart d'inventaire = stock réel (compté) − stock théorique (fiche).", "Un écart négatif signale une perte : casse, produit jeté, erreur, sortie non notée, vol."] },
  { ex: "La fiche indique 7 kg de farine. Au comptage, tu trouves 6,5 kg. Écart = 6,5 − 7 = − 0,5 kg. Il manque 500 g : une sortie oubliée ou un sac percé. On cherche la cause.", tx: "Exemple" },
  { h: "Valoriser le stock", p: "Valeur d'une ligne = quantité × prix unitaire. On additionne toutes les lignes.",
    t: { c: ["Produit", "Quantité", "Prix unitaire HT", "Valeur"], r: [
      ["Farine", "6,5 kg", "1,20 €/kg", "7,80 €"],
      ["Sucre", "4 kg", "1,50 €/kg", "6,00 €"],
      ["Huile", "5 L", "2,80 €/L", "14,00 €"],
      ["Total", "", "", "27,80 €"]] } },
  { h: "Consommation du mois", p: "Consommation = stock initial + achats − stock final. Elle permet de calculer le coût matière réel du mois et de le comparer à ce que prévoyaient les fiches techniques." },
  { at: "Vérifie toujours les unités : on ne multiplie pas des grammes par un prix au kilo. 500 g = 0,5 kg.", ta: "Le piège des unités" },
  { a: "Stock final = initial + entrées − sorties. Écart = réel − théorique. Valeur = quantité × prix unitaire. L'inventaire sert aussi à repérer les dates proches." }
]},
{ id: "g-couts", seance: "CAP 1 · Séances 10 et 11 · Fiche 6", titre: "Coûts et fiche technique",
  intro: "Un plat doit plaire au client et rapporter de l'argent. Pour fixer son prix, le chef calcule ce que coûtent ses ingrédients grâce à la fiche technique, puis applique un coefficient. Tu dois savoir faire ce calcul.",
  blocs: [
  { o: ["Calculer le coût matière d'une recette et d'une portion.", "Calculer un prix de vente HT et TTC avec un coefficient.", "Calculer la marge brute et le ratio matière."] },
  { h: "La fiche technique", p: "Elle donne pour une recette : les denrées, les unités, les quantités, les prix unitaires, le montant de chaque ligne, le coût total, le nombre de portions et le coût d'une portion. Elle donne aussi la progression et le matériel. Elle se met à jour quand les prix changent." },
  { h: "Calculer le coût matière : exemple de la quiche lorraine (8 portions)", t: { c: ["Denrée", "Quantité", "Prix unitaire HT", "Montant"], r: [
    ["Farine", "0,250 kg", "1,20 €/kg", "0,30 €"],
    ["Beurre", "0,125 kg", "8,00 €/kg", "1,00 €"],
    ["Lardons", "0,200 kg", "9,00 €/kg", "1,80 €"],
    ["Œufs", "4 pièces", "0,25 €/pièce", "1,00 €"],
    ["Crème", "0,400 L", "4,00 €/L", "1,60 €"],
    ["Lait", "0,200 L", "1,00 €/L", "0,20 €"],
    ["Gruyère râpé", "0,100 kg", "12,00 €/kg", "1,20 €"],
    ["Coût total", "", "", "7,10 €"]] },
    p2: "Coût par portion = 7,10 ÷ 8 = 0,89 € (arrondi)." },
  { h: "Du coût au prix de vente", n: ["Prix de vente HT = coût matière d'une portion × coefficient. Le coefficient (souvent entre 3 et 4) paie le personnel, les frais généraux et le bénéfice.", "Prix de vente TTC = prix HT × 1,10 (repas sur place).", "Marge brute = prix de vente HT − coût matière.", "Ratio matière = coût matière ÷ prix de vente HT × 100. En restauration commerciale, il tourne souvent entre 25 et 35 %."] },
  { s: {"type": "frise", "titre": "Exemple : la quiche lorraine", "items": [{"t": "Coût matière d'une portion", "d": "7,10 € ÷ 8 = 0,89 €", "ton": "neutre"}, {"t": "× coefficient 3,5", "d": "prix de vente HT : 3,12 €", "ton": "chaud"}, {"t": "× 1,10 (TVA 10 %)", "d": "prix de vente TTC : 3,43 €", "ton": "propre"}], "note": "Ratio matière : 0,89 ÷ 3,12 × 100 = 28,5 %. Il est bien entre 25 et 35 %."} },
  { ex: "Avec un coefficient de 3,5 : prix HT = 0,89 × 3,5 = 3,12 €. Prix TTC = 3,12 × 1,10 = 3,43 €, que le chef arrondira sur la carte (par exemple 3,50 €). Marge brute = 3,12 − 0,89 = 2,23 €. Ratio matière = 0,89 ÷ 3,12 × 100 = 28,5 %.", tx: "Suite de l'exemple" },
  { h: "Les autres coûts", p: "Le coût matière n'est qu'une partie des dépenses. Il y a aussi les frais de personnel (souvent la plus grosse dépense) et les frais généraux : énergie, loyer, assurances, entretien, linge, emballages. Le prix de vente doit couvrir tout cela et laisser un bénéfice." },
  { at: "250 g s'écrivent 0,250 kg dans un calcul avec un prix au kilo. Si tu écris 250 × 8 € pour le beurre, ta quiche coûte 2 000 € !", ta: "Le piège des grammes" },
  { a: "Montant = quantité × prix unitaire. Coût portion = coût total ÷ portions. PV HT = coût × coefficient. TTC = HT × 1,10. Ratio matière = coût ÷ PV HT × 100." }
]},
{ id: "g-statuts", seance: "CAP 2 · Séance 2 · Fiches 7 et 8", titre: "Statuts juridiques et liens hiérarchiques",
  intro: "Ton entreprise a une forme juridique, comme une carte d'identité, et une organisation interne : qui décide, qui donne les ordres, qui conseille. Le comprendre t'aide à savoir à qui t'adresser.",
  blocs: [
  { o: ["Distinguer entreprise individuelle et société.", "Lire un organigramme.", "Différencier lien hiérarchique et lien fonctionnel."] },
  { h: "Les statuts juridiques", t: { c: ["Statut", "Pour qui ?", "À retenir"], r: [
    ["Entreprise individuelle (dont micro-entreprise)", "Une seule personne.", "Démarches simples. Depuis 2022, les biens personnels sont en principe protégés des dettes de l'entreprise."],
    ["EURL / SASU", "Un seul associé.", "Une société avec sa propre personnalité juridique."],
    ["SARL", "2 à 100 associés.", "Très courante dans les petits restaurants."],
    ["SAS", "Un ou plusieurs associés.", "Souple, fréquente en restauration."],
    ["SA", "Grandes entreprises.", "Pour les groupes hôteliers par exemple."]] } },
  { h: "Créer une société", p: "Les associés écrivent les statuts (les règles de la société), apportent du capital et immatriculent la société. Les apports peuvent être de l'argent (numéraire) ou des biens : matériel, fonds de commerce (apports en nature). En échange, ils reçoivent des parts ou des actions." },
  { h: "L'organigramme", p: "C'est un schéma qui montre qui fait quoi et qui dépend de qui. Dans un hôtel-restaurant : la direction, puis le chef de cuisine, le maître d'hôtel, la gouvernante, la réception ; sous eux, les chefs de partie, les chefs de rang, les femmes et valets de chambre ; puis les commis et apprentis." },
  { s: {"type": "arbre", "titre": "Organigramme d'un hôtel-restaurant", "niveaux": [["Direction"], [{"t": "Chef de cuisine"}, {"t": "Maître d'hôtel"}, {"t": "Gouvernante"}, {"t": "Réception"}], [{"t": "Chefs de partie", "ton": "dore"}, {"t": "Chefs de rang", "ton": "dore"}, {"t": "Sommelier", "d": "conseille", "f": true, "ton": "dore"}, {"t": "Femmes et valets de chambre", "ton": "dore"}], [{"t": "Commis", "ton": "vert"}, {"t": "Apprentis", "ton": "vert"}]], "note": "Cadre plein : lien hiérarchique (il reçoit des ordres). Cadre en pointillés : lien fonctionnel (il conseille, sans autorité)."} },
  { h: "Deux types de liens", t: { c: ["Lien", "Ce que c'est", "Sur l'organigramme", "Exemple"], r: [
    ["Hiérarchique", "Autorité : donner des ordres, contrôler, sanctionner.", "Trait plein.", "Le chef de cuisine donne les ordres au commis."],
    ["Fonctionnel", "Conseil, expertise, sans autorité.", "Souvent en pointillés.", "Le sommelier conseille le chef de rang sur le vin ; le responsable qualité conseille la cuisine."]] } },
  { h: "La brigade de salle", l: ["Maître d'hôtel (ou directeur de salle) : dirige la salle.", "Chef de rang : responsable d'un groupe de tables.", "Commis de salle : aide le chef de rang.", "Sommelier : conseille et sert les vins.", "Barman : tient le bar."] },
  { ex: "Tu as un problème de planning : tu t'adresses à ton supérieur hiérarchique (le chef ou le second), pas au maître d'hôtel. Pour une question sur un accord mets-vins, tu peux demander au sommelier.", tx: "Exemple" },
  { a: "Entreprise individuelle : seul. Société (SARL, SAS…) : une personne juridique à part. Lien hiérarchique = ordres ; lien fonctionnel = conseils." }
]},
{ id: "g-image", seance: "CAP 2 · Séance 3 · Fiche 9", titre: "L'image de l'entreprise",
  intro: "Avant même de goûter, le client se fait une idée du restaurant : la façade, les avis sur internet, l'accueil au téléphone. Cette image se construit lentement et peut se perdre très vite. Chaque salarié y participe.",
  blocs: [
  { o: ["Citer les éléments de l'identité visuelle.", "Expliquer ce qu'est l'e-réputation.", "Répondre correctement à un avis client."] },
  { h: "L'identité visuelle", p: "C'est tout ce qui permet de reconnaître l'établissement : le nom, le logo, les couleurs, la typographie, la décoration, les tenues, la vaisselle, les sacs de vente à emporter. Elle est décrite dans une charte graphique pour rester la même partout." },
  { h: "L'image se joue à chaque contact", l: ["La façade et la propreté des abords.", "L'accueil au téléphone et à l'arrivée.", "La tenue et l'hygiène du personnel.", "La qualité et la régularité des plats.", "La rapidité du service.", "La façon de traiter les réclamations."] },
  { h: "L'e-réputation", p: "C'est l'image du restaurant sur internet : avis Google, TripAdvisor, réseaux sociaux, plateformes de réservation et de livraison. Beaucoup de clients les lisent avant de choisir. Les guides (Michelin, Gault et Millau), le titre de Maître Restaurateur et les labels renforcent aussi la crédibilité." },
  { h: "Répondre à un avis négatif", n: ["Remercier le client pour son retour.", "Rester poli, même si l'avis est injuste.", "Reconnaître le problème s'il est réel.", "Expliquer ce qui a été fait pour corriger.", "Inviter le client à revenir."] },
  { ex: "« Merci pour votre message. Vous avez raison, l'attente a été trop longue samedi soir : nous avons eu un souci en cuisine. Nous avons revu notre organisation pour les soirs de forte affluence. Nous serions heureux de vous accueillir à nouveau. »", tx: "Exemple de réponse" },
  { at: "Le salarié doit être loyal envers son employeur. Critiquer son restaurant ou ses collègues sur les réseaux sociaux peut être sanctionné, jusqu'au licenciement. Les problèmes se règlent en interne.", ta: "Attention aux réseaux sociaux" },
  { a: "Identité visuelle = nom, logo, couleurs, tenues… L'e-réputation se soigne : on répond poliment à chaque avis. Chaque salarié représente l'entreprise." }
]},
{ id: "g-com-interne", seance: "CAP 2 · Séance 4 · Fiche 10", titre: "La communication interne",
  intro: "En plein coup de feu, une consigne mal comprise peut ruiner une table entière. La communication interne, c'est tout ce qui circule entre les membres de l'équipe et la direction pour que le travail se fasse bien.",
  blocs: [
  { o: ["Distinguer communication interne et externe.", "Nommer les outils de communication interne, oraux et écrits.", "Expliquer le rôle du briefing et du débriefing."] },
  { h: "Les trois sens de la communication", t: { c: ["Sens", "De qui vers qui", "Exemple"], r: [
    ["Descendante", "Direction → salariés.", "Note de service sur les nouveaux horaires."],
    ["Ascendante", "Salariés → direction.", "Un commis signale que la chambre froide est à + 8 °C."],
    ["Horizontale", "Entre collègues du même niveau.", "La cuisine et la salle se coordonnent pendant le service."]] } },
  { h: "Les outils", t: { c: ["Oraux", "Écrits"], r: [
    ["Briefing avant le service", "Note de service"],
    ["Débriefing après le service", "Panneau d'affichage"],
    ["Réunion d'équipe", "Cahier de liaison"],
    ["Entretien individuel", "Planning"],
    ["Téléphone", "Messagerie interne"]] } },
  { h: "Le briefing et le débriefing", p: "Le briefing a lieu avant le service : menu du jour, réservations, allergies signalées, groupes, consignes particulières. Le débriefing a lieu après : ce qui a bien marché, ce qui a coincé, ce qu'on change pour la prochaine fois." },
  { h: "En brigade, une communication codée", p: "Le chef annonce clairement (« Deux entrecôtes, une saignante, une à point, pour la 12 ! »), chaque chef de partie répond « Oui chef ». Cette réponse prouve que la consigne est reçue : c'est le retour, qui évite les oublis." },
  { h: "Ce qui bloque la communication", l: ["Le bruit et le stress du service.", "Le manque de temps.", "Un vocabulaire mal compris.", "Les conflits entre personnes."], p2: "Solutions : phrases courtes, annonces répétées, consignes écrites, écoute, régler les tensions après le service." },
  { h: "Les entretiens", p: "L'entretien annuel fait le bilan de l'année (réussites, difficultés, objectifs, besoins de formation). L'entretien professionnel, tous les deux ans, porte sur l'évolution du salarié et sa formation." },
  { ex: "Tu remarques que le thermomètre de la chambre froide affiche + 7 °C. Tu préviens tout de suite le chef (oral), puis tu l'écris dans le cahier de liaison. La communication ascendante protège les clients et le stock.", tx: "Exemple" },
  { a: "Descendante, ascendante, horizontale. Briefing avant, débriefing après. En cuisine : annonce claire et « Oui chef »." }
]},
{ id: "g-com-externe", seance: "CAP 2 · Séance 5 · Fiche 11", titre: "La communication externe",
  intro: "Un bon restaurant que personne ne connaît reste vide. La communication externe sert à se faire connaître, à attirer de nouveaux clients et à garder les habitués.",
  blocs: [
  { o: ["Citer les objectifs et les cibles de la communication externe.", "Choisir un support adapté à une cible et à un budget.", "Connaître les règles à respecter en publicité."] },
  { h: "Pourquoi communiquer ?", l: ["Se faire connaître.", "Attirer de nouveaux clients.", "Fidéliser les clients actuels (ça coûte moins cher que d'en trouver de nouveaux).", "Donner une bonne image."] },
  { h: "Les supports", t: { c: ["Support", "Avantages", "Limites"], r: [
    ["Site internet", "Horaires, carte, réservation en ligne.", "Doit être tenu à jour."],
    ["Réseaux sociaux", "Gratuits, photos, nouveautés, échanges.", "Demandent du temps et de la régularité."],
    ["Flyers, affiches", "Peu coûteux, ciblage local.", "Portée limitée."],
    ["Presse, radio locale", "Touche beaucoup de monde.", "Coûteux (publicité payante)."],
    ["Plateformes de réservation et de livraison", "Visibilité, nouveaux clients.", "Commissions élevées, dépendance."],
    ["Carte de fidélité, newsletter", "Fidélise.", "Il faut un fichier clients (règles de protection des données)."]] } },
  { h: "Adapter le message à la cible", l: ["Étudiants : réseaux sociaux, prix doux, formules.", "Familles : menu enfant, espace de jeux.", "Entreprises : repas d'affaires rapides, factures.", "Touristes : guides, sites d'avis, carte en anglais."] },
  { h: "Les relations publiques", p: "Ce sont des actions qui font parler du restaurant sans publicité directe : participation à un salon, partenariat avec un producteur, soirée à thème, action solidaire, article dans le journal local." },
  { h: "Les règles", l: ["Ne pas tromper le client sur les prix, la composition, le « fait maison ».", "Publicité pour l'alcool encadrée par la loi Évin.", "Droit à l'image : demander l'accord d'une personne avant de publier sa photo."] },
  { ex: "Un restaurant du Tarn veut attirer les salariés de la zone artisanale voisine. Il distribue des flyers avec la formule du midi à 15 €, crée une carte de fidélité (le 10e repas offert) et publie chaque matin le plat du jour sur ses réseaux sociaux.", tx: "Exemple" },
  { a: "Communiquer pour se faire connaître et fidéliser. Le support dépend de la cible, du budget et du message. Jamais de tromperie." }
]},
{ id: "g-emploi", seance: "CAP 2 · Séance 7 · Fiche 12", titre: "Rechercher un emploi",
  intro: "Ton CAP en poche, il faudra trouver un emploi. Les métiers de la restauration recrutent beaucoup, mais les meilleurs postes vont à ceux qui savent chercher, se présenter et entretenir leur réseau.",
  blocs: [
  { o: ["Citer les organismes qui aident à trouver un emploi.", "Analyser une offre d'emploi.", "Préparer une candidature spontanée."] },
  { h: "Qui peut t'aider ?", t: { c: ["Organisme", "Ce qu'il propose"], r: [
    ["France Travail", "Offres d'emploi, inscription comme demandeur d'emploi, conseils, formations."],
    ["Mission locale (16-25 ans)", "Aide à construire ton projet, à trouver formation ou emploi ; aides pour la mobilité, le permis, le logement."],
    ["CFA, MFR", "Contacts avec les entreprises, offres reçues par l'établissement."],
    ["Agences d'intérim", "Missions courtes ou longues, découverte de plusieurs maisons."],
    ["Salons de l'emploi, sites spécialisés", "Rencontres directes avec les employeurs."]] } },
  { h: "Analyser une offre", p: "Repère : le poste, le type de contrat, les horaires, le lieu, le salaire, les compétences demandées, les coordonnées. Souligne les mots-clés pour les reprendre dans ta lettre." },
  { h: "La candidature spontanée", l: ["Choisir des établissements qui te plaisent et te renseigner sur eux (cuisine, clientèle, avis).", "Se présenter sur place aux heures creuses, jamais pendant le service (vers 15 h par exemple).", "Avoir un CV et une lettre adaptés à cet établissement."] },
  { h: "Les autres pistes", l: ["Les saisons : l'été au bord de la mer, l'hiver à la montagne. Contrats saisonniers, souvent logés : une bonne façon d'apprendre vite.", "Le réseau : maîtres d'apprentissage, anciens collègues, formateurs. Ton sérieux en stage est ta meilleure carte de visite.", "Internet : un profil professionnel à jour et une adresse mail sérieuse (prenom.nom@…)."] },
  { ex: "Tu veux travailler dans un restaurant traditionnel d'Albi. Tu regardes sa carte en ligne et ses avis, tu passes un mardi à 15 h avec ton CV, tu demandes à voir le chef et tu te présentes en une minute : ton prénom, ton CAP, tes stages, le poste que tu cherches.", tx: "Exemple" },
  { a: "France Travail, Mission locale, réseau, intérim, saisons : plusieurs portes d'entrée. Je cible, je me renseigne et je me présente aux heures creuses." }
]},
{ id: "g-cv", seance: "CAP 2 · Séance 8 · Fiche 13", titre: "CV, lettre de motivation et entretien",
  intro: "Le CV et la lettre donnent envie de te rencontrer. L'entretien, et souvent l'essai en cuisine, décident de l'embauche. Tout se prépare.",
  blocs: [
  { o: ["Rédiger un CV clair avec des verbes d'action.", "Construire une lettre de motivation en trois parties.", "Se préparer à un entretien et à un essai."] },
  { h: "Le CV", n: ["Coordonnées : nom, téléphone, adresse mail sérieuse.", "Titre : le poste visé (ex. « Commis de cuisine »).", "Expériences : stages, apprentissage, emplois saisonniers.", "Formation : diplômes obtenus ou en cours.", "Compétences et qualités.", "Centres d'intérêt (courts)."], p2: "Une page, une mise en page claire, aucune faute. Décris tes expériences avec des verbes d'action : « préparer les entrées froides », « tenir le poste garde-manger », « réceptionner et contrôler les livraisons »." },
  { h: "La lettre de motivation : vous, moi, nous", t: { c: ["Partie", "Contenu"], r: [
    ["Vous", "Ce qui t'attire dans cet établissement (sa cuisine, sa réputation, ses produits)."],
    ["Moi", "Tes compétences et tes expériences en lien avec le poste."],
    ["Nous", "Ce que tu peux apporter, et ta demande d'entretien."]] }, p2: "Courte (une demi-page à une page), personnalisée, sans faute." },
  { h: "Préparer l'entretien", l: ["Repérer le trajet, arriver 5 à 10 minutes en avance.", "Tenue propre et soignée, CV imprimé, téléphone éteint.", "Préparer les questions classiques : présente-toi, tes qualités et défauts, pourquoi ce poste, tes disponibilités, tes projets.", "Préparer aussi tes questions : horaires, organisation de la brigade, tenue fournie, formation possible.", "Remercier et saluer en partant."] },
  { ex: "Question : « Quel est votre principal défaut ? » Réponse : « Je suis parfois trop pressé, alors je vérifie toujours ma mise en place avant le service. » Tu montres que tu te connais et que tu progresses.", tx: "Exemple de réponse" },
  { h: "L'essai en cuisine", p: "Beaucoup de chefs demandent un essai d'une journée. On y regarde : ta tenue complète, tes couteaux propres, ton hygiène, ton écoute des consignes, ton rangement, ton attitude avec l'équipe. La technique compte, mais le comportement compte autant." },
  { h: "Après l'entretien", p: "Sans nouvelles après quelques jours, relance poliment : rappelle ton nom, la date de l'entretien, redis ton intérêt et remercie. En cas de refus, reste correct : le monde de la restauration est petit." },
  { a: "CV d'une page avec des verbes d'action. Lettre : vous, moi, nous. Entretien : ponctuel, propre, préparé, poli. Essai : hygiène, écoute, rangement." }
]},
{ id: "g-contrats", seance: "CAP 2 · Séance 9 · Fiche 14", titre: "Les contrats de travail",
  intro: "Le contrat de travail fixe tes droits et tes devoirs : ton poste, ton salaire, tes horaires, la durée de ton emploi. Il faut savoir le lire avant de le signer.",
  blocs: [
  { o: ["Distinguer CDI, CDD, contrat saisonnier et contrats en alternance.", "Expliquer la période d'essai.", "Citer les documents remis à la fin d'un contrat."] },
  { h: "Les principaux contrats", t: { c: ["Contrat", "Caractéristiques"], r: [
    ["CDI (durée indéterminée)", "Pas de date de fin. Temps plein ou partiel. Prend fin par démission, licenciement, rupture conventionnelle ou retraite."],
    ["CDD (durée déterminée)", "Écrit, avec un motif précis (remplacement, surcroît d'activité…), une date de fin ou une durée minimale. Renouvellement limité. Indemnité de fin de contrat (prime de précarité), sauf exceptions."],
    ["Contrat saisonnier", "CDD lié à une activité qui revient chaque année. Logement possible, clause de reconduction pour la saison suivante. Pas de prime de précarité."],
    ["Contrat d'apprentissage", "De 16 à 29 ans (avec exceptions). Alternance entre CFA et entreprise, avec un maître d'apprentissage. Salaire en pourcentage du SMIC selon l'âge et l'année."],
    ["Contrat de professionnalisation", "16-25 ans, ou demandeurs d'emploi de 26 ans et plus. Alternance formation / entreprise, en CDD ou CDI."]] } },
  { h: "La période d'essai", p: "Elle est prévue dans le contrat. Elle permet à l'employeur de vérifier tes compétences, et à toi de vérifier que le poste te convient. Pendant l'essai, chacun peut arrêter plus simplement, en respectant un délai de prévenance." },
  { h: "La convention collective HCR", p: "Elle complète le Code du travail pour les hôtels, cafés, restaurants : grille des salaires, avantage nourriture, durée du travail, jours fériés, mutuelle. Elle s'applique à ton contrat même si celui-ci n'en parle pas." },
  { h: "La fin du contrat", l: ["Démission : c'est le salarié qui part, avec un préavis.", "Licenciement : c'est l'employeur qui décide, pour un motif.", "Rupture conventionnelle : les deux sont d'accord.", "Documents remis : certificat de travail, attestation France Travail, solde de tout compte (dernier salaire, congés non pris, indemnités)."] },
  { ex: "Léa, 17 ans, signe un contrat d'apprentissage en CAP Cuisine. Comme elle est mineure, son représentant légal signe aussi. Le contrat est ensuite enregistré auprès de l'opérateur de compétences (OPCO).", tx: "Exemple" },
  { a: "CDI : sans fin. CDD : écrit, motif, date de fin. Saisonnier : chaque saison. Apprentissage : alternance + maître d'apprentissage. À la fin : certificat de travail, attestation, solde de tout compte." }
]},
{ id: "g-paie", seance: "CAP 2 · Séance 10 · Fiche 15", titre: "Durée du travail et fiche de paie",
  intro: "Combien d'heures as-tu le droit de travailler ? Combien de repos ? Que signifient toutes ces lignes sur ta fiche de paie ? Ce cours t'aide à vérifier que tes droits sont respectés.",
  blocs: [
  { o: ["Connaître la durée légale du travail et les temps de repos.", "Connaître les règles particulières pour les mineurs.", "Lire une fiche de paie : brut, cotisations, net."] },
  { h: "Durée du travail et repos", t: { c: ["Règle", "Adulte", "Mineur (16-18 ans)"], r: [
    ["Durée", "35 h par semaine (durée légale). Au-delà : heures supplémentaires majorées ou récupérées.", "8 h par jour et 35 h par semaine au maximum."],
    ["Pause", "20 minutes après 6 h de travail.", "30 minutes après 4 h 30 de travail."],
    ["Repos quotidien", "11 h de suite.", "12 h de suite."],
    ["Repos hebdomadaire", "Au moins 24 h + 11 h ; souvent 2 jours en HCR.", "2 jours de suite en principe."],
    ["Travail de nuit", "Autorisé.", "Interdit, sauf dérogations précises en HCR."]] } },
  { h: "Les congés payés", p: "2,5 jours ouvrables par mois travaillé, soit 30 jours (5 semaines) par an. L'employeur fixe les dates en tenant compte de la saison et des souhaits des salariés." },
  { h: "Lire sa fiche de paie", n: ["Salaire de base : taux horaire × nombre d'heures.", "On ajoute les heures supplémentaires majorées, les primes, les avantages en nature (repas).", "On obtient le salaire brut.", "On retire les cotisations salariales (santé, retraite, chômage) : on obtient le salaire net.", "On retire le prélèvement de l'impôt sur le revenu : on obtient le net à payer, versé sur ton compte."] },
  { ex: "Un commis est payé 12 € brut de l'heure pour 151,67 heures par mois (35 h par semaine). Salaire brut = 12 × 151,67 = 1 820,04 €. Avec environ 22 % de cotisations salariales, il touche environ 1 420 € net.", tx: "Exemple de calcul" },
  { h: "L'avantage nourriture", p: "En HCR, le salarié présent au moment du repas est nourri par l'entreprise, ou reçoit une indemnité. Ce repas apparaît sur la fiche de paie comme avantage en nature." },
  { at: "Garde toutes tes fiches de paie, sans limite de durée. Elles serviront pour ta retraite, un prêt ou un litige avec un employeur.", ta: "À garder" },
  { a: "35 h par semaine, 11 h de repos par jour (12 h pour un mineur), 5 semaines de congés. Brut − cotisations = net. Je garde mes fiches de paie." }
]},
{ id: "g-parcours", seance: "CAP 2 · Séance 11 · Fiche 16", titre: "Les parcours professionnels",
  intro: "Le CAP est une première marche. Après, tu peux monter dans la brigade, te spécialiser, passer un autre diplôme, partir à l'étranger ou un jour ouvrir ton propre restaurant.",
  blocs: [
  { o: ["Décrire l'évolution possible dans une brigade.", "Citer des diplômes accessibles après le CAP.", "Expliquer ce que sont la VAE et le CPF."] },
  { h: "Évoluer dans la brigade", n: ["Commis.", "Demi-chef de partie.", "Chef de partie.", "Second de cuisine.", "Chef de cuisine."], p2: "L'évolution dépend de l'expérience, des compétences, des formations et des maisons où tu passes." },
  { s: {"type": "frise", "titre": "Monter les échelons", "items": [{"t": "Commis", "ton": "vert"}, {"t": "Demi-chef de partie", "ton": "dore"}, {"t": "Chef de partie", "ton": "chaud"}, {"t": "Second de cuisine", "ton": "brun"}, {"t": "Chef de cuisine", "ton": "neutre"}]} },
  { h: "Continuer à se former", t: { c: ["Formation", "Pour quoi faire ?"], r: [
    ["Mention complémentaire (ex. cuisinier en desserts de restaurant)", "Se spécialiser en un an."],
    ["CAP connexe (Pâtissier, CSHCR)", "Ajouter une corde à ton arc."],
    ["Bac pro Cuisine", "Aller vers plus de responsabilités."],
    ["Brevet professionnel Arts de la cuisine", "Devenir chef de partie ou chef."],
    ["BTS Management en hôtellerie-restauration", "Encadrer, gérer un établissement."]] } },
  { h: "Les dispositifs utiles", l: ["VAE (validation des acquis de l'expérience) : faire reconnaître tes compétences acquises au travail pour obtenir tout ou partie d'un diplôme.", "CPF (compte personnel de formation) : crédité en euros chaque année, utilisable sur moncompteformation.gouv.fr pour des formations certifiantes.", "Plan de développement des compétences : formations proposées par ton employeur.", "Erasmus+ : stages à l'étranger pendant la formation."] },
  { h: "D'autres voies", l: ["Restauration collective : horaires plus réguliers, week-ends souvent libres, postes de chef gérant.", "Traiteur, chef à domicile.", "Commercial pour un fournisseur, conseiller culinaire.", "Formateur, responsable qualité dans l'industrie agroalimentaire.", "Créer son entreprise : étude de marché, plan de financement, choix du statut, permis d'exploitation, accompagnement par la CCI ou la chambre de métiers."] },
  { ex: "Après son CAP, Tom fait deux saisons à la montagne comme commis, puis un BP Arts de la cuisine en apprentissage. À 25 ans, il est chef de partie dans une brasserie et prépare son projet de reprise d'un restaurant avec son CPF.", tx: "Exemple de parcours" },
  { at: "Range dans un classeur tes diplômes, certificats de travail, attestations de formation et fiches de paie. Ils te serviront pour une VAE ou une recherche d'emploi.", ta: "Conseil" },
  { a: "Commis → demi-chef → chef de partie → second → chef. Diplômes : MC, BP, Bac pro, BTS. VAE et CPF pour se former tout au long de sa carrière." }
]}
];
