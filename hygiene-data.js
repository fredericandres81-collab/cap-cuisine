// Résumé du guide HACCP / bonnes pratiques d'hygiène en restauration collective (académie de Poitiers, 2003),
// demandé par le formateur le 18/12/2026. Rédaction reformulée, avec des notes « Aujourd'hui » là où la
// réglementation a changé depuis (paquet hygiène 2006, arrêté du 21/12/2009). Mêmes blocs que les cours.
window.HYGIENE = [
{ id: "h-guide", titre: "Le guide et la méthode HACCP", intro: "Ce guide aide une cuisine de collectivité (cantine de collège ou de lycée) à servir des repas sains. Il explique comment repérer les dangers à chaque étape et comment les maîtriser.",
  blocs: [
  { o: ["Dire à quoi sert un guide de bonnes pratiques d'hygiène.", "Expliquer ce que veut dire HACCP.", "Citer les 5 M, les sources de danger dans une cuisine."] },
  { h: "Pour bien comprendre", p: "HACCP veut dire, en anglais, « analyse des dangers et maîtrise des points critiques ». L'idée est simple : on regarde chaque étape (réception, stockage, préparation, cuisson, service…), on se demande ce qui peut rendre l'aliment dangereux, puis on met en place des règles et des contrôles pour l'éviter." },
  { h: "Le classeur HACCP", l: [
    "C'est la référence de la cuisine : il doit être consultable à tout moment.",
    "Tout nouvel arrivant le lit, comme tout le personnel de cuisine et la direction.",
    "On le met à jour à chaque rentrée et à chaque changement de personnel ou de matériel.",
    "Il contient le plan des locaux, les procédures, les fiches de poste et les fiches d'enregistrement (températures, réceptions, repas témoins…)."] },
  { h: "L'équipe HACCP (groupe de pilotage)", p: "Au moins une personne de chaque secteur (cuisine, distribution, plonge…), animée par le chef de cuisine et le gestionnaire. Elle répartit les tâches, vérifie que les règles sont appliquées, les corrige si besoin et informe le reste du personnel." },
  { s: {"type": "cartes", "titre": "Les 5 M : d'où viennent les dangers", "items": [
    {"t": "Milieu", "d": "Les locaux, l'air, les nuisibles.", "lettre": "M", "ton": "neutre"},
    {"t": "Matériel", "d": "Plans de travail, couteaux, machines.", "lettre": "M", "ton": "chaud"},
    {"t": "Matière", "d": "Les denrées elles-mêmes.", "lettre": "M", "ton": "propre"},
    {"t": "Main-d'œuvre", "d": "Les mains, la tenue, la santé du personnel.", "lettre": "M", "ton": "sale"},
    {"t": "Méthode", "d": "L'organisation du travail.", "lettre": "M", "ton": "froid"}],
    "note": "Le guide analyse chaque secteur de la cuisine avec ces 5 M."} },
  { h: "Les trois dangers à éviter", t: { c: ["Danger", "Ce que ça veut dire"], r: [
    ["Contamination", "Un microbe arrive sur l'aliment (mains, matériel sale, emballage…)."],
    ["Multiplication", "Le microbe se multiplie parce que l'aliment reste trop longtemps à mauvaise température."],
    ["Contamination croisée", "Un aliment sale contamine un aliment propre (même couteau, même planche, même plan de travail)."]] } },
  { at: "Le guide date de 2003. Depuis, les règles européennes (« paquet hygiène », 2006) et l'arrêté du 21 décembre 2009 ont remplacé l'arrêté de 1997 qu'il cite. Les grands principes restent les mêmes ; les points qui ont changé sont signalés dans ce résumé.", ta: "Aujourd'hui" }
  ] },

{ id: "h-microbes", titre: "Le monde microbien", intro: "Pour appliquer l'HACCP, il faut savoir qui sont les microbes, où ils vivent et ce qui les fait se multiplier.",
  blocs: [
  { o: ["Citer les familles de microbes.", "Expliquer comment les bactéries se multiplient.", "Donner les conditions qui favorisent ou bloquent leur développement."] },
  { h: "Où sont les microbes ?", p: "Partout : sur l'homme (mains, cheveux, gorge, vêtements), sur les animaux, dans l'eau, dans l'air, sur le matériel et dans les aliments." },
  { h: "Les familles de microbes", t: { c: ["Famille", "Exemples, ce qu'il faut savoir"], r: [
    ["Bactéries", "Les plus dangereuses en cuisine : salmonelles, staphylocoques, listeria, clostridium, bacillus cereus."],
    ["Virus", "Plus petits que les bactéries. L'hépatite A se transmet par les aliments."],
    ["Parasites", "Ténia (viande), douve (cresson), anisakis (poisson). Apportés par les animaux, certains végétaux, les insectes."],
    ["Champignons microscopiques", "Moisissures, levures ; mycoses de la peau."],
    ["Prions", "Responsables de la « vache folle » (ESB) et de sa forme humaine."]] } },
  { s: {"type": "croissance", "titre": "Une bactérie se divise en deux toutes les 20 minutes", "etapes": 10, "note": "Dans de bonnes conditions, en 9 heures, une seule bactérie donne autant de bactéries qu'il y a d'habitants en France. En chambre froide (0 à + 3 °C), elle ne se divise plus qu'environ une fois par jour."} },
  { h: "Ce qui fait pousser les bactéries", l: [
    "L'air : certaines ont besoin d'oxygène (aérobies), d'autres n'en veulent pas (anaérobies) ; les plus dangereuses poussent même sous vide.",
    "La température : entre + 3 °C et + 63 °C elles se multiplient. À − 18 °C, elles dorment mais ne meurent pas.",
    "L'eau : en dessous d'environ 15 % d'eau, elles ne poussent plus (d'où le séchage des aliments).",
    "L'acidité : elles aiment un milieu neutre (pH proche de 7) ; trop acide ou trop basique, elles s'arrêtent."] },
  { s: {"type": "thermo", "titre": "Les microbes et la température", "zones": [
    {"temp": "+ 120 °C", "t": "Spores détruites", "d": "La forme de résistance des microbes ne meurt qu'à cette température (stérilisation).", "ton": "brun"},
    {"temp": "+ 63 °C et plus", "t": "La plupart des bactéries meurent", "d": "En quelques minutes.", "ton": "chaud"},
    {"temp": "+ 3 à + 63 °C", "t": "Zone de multiplication", "d": "Les bactéries se développent : on n'y laisse pas les aliments.", "ton": "sale"},
    {"temp": "0 à + 3 °C", "t": "Froid positif", "d": "La multiplication est très ralentie.", "ton": "froid"},
    {"temp": "− 18 °C", "t": "Surgélation", "d": "Les microbes dorment, mais repartent à la décongélation.", "ton": "neutre"}]} },
  { at: "Le froid ne tue pas les microbes : il les endort. Un aliment décongelé ou sorti du frigo redevient vite dangereux.", ta: "Attention, piège" }
  ] },

{ id: "h-tiac", titre: "Contaminations et TIAC", intro: "Une TIAC (toxi-infection alimentaire collective), c'est au moins deux personnes malades avec les mêmes symptômes après le même repas. C'est l'accident que toute la méthode cherche à éviter.",
  blocs: [
  { o: ["Citer les sources et les modes de contamination.", "Reconnaître les principaux germes responsables de TIAC.", "Dire quoi faire en cas de TIAC."] },
  { h: "Les sources de contamination et la parade", t: { c: ["Source", "Ce qu'on fait"], r: [
    ["Les matières premières", "Vérifier aspect, odeur, DLC dès la réception."],
    ["Les emballages", "Retirer cartons, palettes et films avant de stocker."],
    ["Le matériel", "Le nettoyer et le désinfecter chaque jour."],
    ["L'air", "Fermer portes et fenêtres, moustiquaires, pièges à insectes."],
    ["Les nuisibles", "Plan de lutte et de surveillance."],
    ["L'homme", "Hygiène du corps et de la tenue, lavage des mains, coiffe, masque et gants quand il faut, kit pour les visiteurs."]] } },
  { h: "Trois façons de contaminer", l: [
    "Directe : l'aliment touche la source (un carton posé sur la table de travail).",
    "Indirecte : par un intermédiaire (mains, insectes, rongeurs, eau, air, vêtements).",
    "Croisée : le même couteau coupe le poulet cru puis la pâtisserie. On nettoie entre chaque étape salissante."] },
  { h: "Les autres risques", l: [
    "Chimiques : résidus de pesticides, de produits de nettoyage, de médicaments, plomb.",
    "Physiques : corps étrangers (plastique, verre, métal), arêtes, os.",
    "Allergènes et histamine (certains poissons mal conservés).",
    "Parasitaires : fruits mal lavés, viande ou poisson pas assez cuits."] },
  { h: "Les germes des TIAC", t: { c: ["Germe", "D'où il vient, où on le trouve", "Délai des symptômes"], r: [
    ["Salmonelle", "Intestin de l'homme et des animaux : œufs, volailles, viandes. Fièvre, diarrhée, vomissements.", "10 à 24 h"],
    ["Staphylocoque doré", "Peau, nez, gorge, plaies du personnel : plats manipulés après cuisson. Vomissements violents. Sa toxine résiste à la cuisson.", "30 min à 5 h"],
    ["Clostridium perfringens", "Terre, intestins : viandes en sauce refroidies ou réchauffées trop lentement. Diarrhée.", "5 à 12 h"],
    ["Clostridium botulinum", "Conserves ou charcuteries mal stérilisées. Paralysie, souvent mortel.", "10 à 15 jours selon le guide"],
    ["Listeria", "Sol, végétaux ; pousse au froid et à l'humidité : fromages, charcuteries, saumon fumé. Grave pour la femme enceinte.", "15 à 30 jours"],
    ["Bacillus cereus", "Sol : riz, féculents, céréales mal refroidis. Diarrhée ou vomissements.", "1 à 16 h"]] } },
  { h: "En cas de TIAC", n: [
    "Dès deux malades avec les mêmes symptômes, prévenir le chef d'établissement.",
    "Il déclare la TIAC aux services de santé et vétérinaires (aujourd'hui : l'ARS et la DDPP).",
    "Garder à leur disposition les repas témoins, les restes, les menus et les étiquettes des produits.",
    "Remplir la fiche de suspicion de TIAC (symptômes, nombre de malades, repas suspect, produits et fournisseurs)."] },
  { ex: "Un riz cuit la veille, laissé refroidir sur le plan de travail, puis servi en salade : c'est la situation type d'une TIAC à bacillus cereus.", tx: "Exemple" }
  ] },

{ id: "h-locaux", titre: "Les locaux et la marche en avant", intro: "Le plan de la cuisine fait partie du classeur HACCP. Il montre les zones sales et propres et les circuits des produits.",
  blocs: [
  { o: ["Lire le diagramme de fonctionnement d'une cuisine.", "Expliquer la marche en avant dans l'espace et dans le temps.", "Repérer zones sales, zones propres et zones de circulation."] },
  { s: {"type": "frise", "titre": "Le circuit des denrées", "items": [
    {"t": "Commande", "ton": "neutre"},
    {"t": "Réception, décartonnage", "ton": "sale"},
    {"t": "Stockage", "d": "sec, froid positif, froid négatif", "ton": "froid"},
    {"t": "Prétraitement", "d": "épluchage, déconditionnement, déboîtage", "ton": "sale"},
    {"t": "Préparations froides ou cuisson", "ton": "chaud"},
    {"t": "Refroidissement ou maintien au chaud", "ton": "dore"},
    {"t": "Distribution", "ton": "propre"}], "barre": ["Zone sale", "Zone propre"]} },
  { h: "La marche en avant", l: [
    "Les produits avancent toujours du sale vers le propre, sans retour en arrière.",
    "Le propre ne croise jamais le sale (déchets, vaisselle sale, emballages).",
    "Dans l'espace : chaque opération a son local.",
    "Dans le temps : si un local sert à plusieurs opérations, on les fait l'une après l'autre, avec nettoyage entre les deux."] },
  { h: "Le plan des locaux", p: "On y fait figurer tous les locaux, du quai de livraison à la distribution, en passant par la plonge et les vestiaires, avec un code couleur : zone sale, zone propre, zone de circulation. On peut partir du plan d'évacuation du bâtiment." },
  { h: "Quelques règles par local", t: { c: ["Local", "Règle du guide"], r: [
    ["Vestiaires", "Près de la cuisine, hommes et femmes séparés, une armoire par personne, douche, nettoyés chaque jour."],
    ["Réserve sèche", "Autour de 20 °C, bien aérée, rien au sol."],
    ["Préparations froides", "Pièce climatisée à 10-13 °C, aucun emballage, portes fermées."],
    ["Local déchets", "Fermé en permanence, frais (13 °C), sacs étanches à usage unique, lavage des mains après chaque passage."]] } },
  { at: "Une cuisine ancienne n'a pas toujours un local par opération. Ce n'est pas interdit : on applique alors la marche en avant dans le temps, en séparant et en nettoyant entre chaque tâche.", ta: "À comprendre" }
  ] },

{ id: "h-reception", titre: "Commande, réception et stockage", intro: "L'hygiène commence avant même d'entrer en cuisine : avec un bon fournisseur et un contrôle sérieux à la livraison.",
  blocs: [
  { o: ["Choisir un fournisseur fiable.", "Appliquer le protocole de réception.", "Accepter, garder ou refuser une marchandise selon sa température et ses dates."] },
  { h: "Bien commander", l: [
    "Fournisseur agréé (numéro d'agrément sanitaire), bien équipé (camions frigorifiques) et ponctuel.",
    "Respecter le cahier des charges du groupement d'achat.",
    "Signer le bon de livraison, c'est accepter la marchandise : la personne qui signe est responsable des contrôles. Écrire « sous réserve » n'a aucune valeur."] },
  { s: {"type": "frise", "vertical": true, "titre": "Le protocole de réception (à afficher)", "items": [
    {"t": "Contrôler le camion", "d": "propreté, température, agrément", "ton": "neutre"},
    {"t": "Comparer avec les bons", "d": "nature et quantités (bon de commande, bon de livraison)", "ton": "dore"},
    {"t": "Contrôler emballages et denrées", "d": "intégrité, estampille, étiquette, aspect, givre, moisissures", "ton": "chaud"},
    {"t": "Vérifier DLC et DDM", "ton": "sale"},
    {"t": "Prendre les températures", "d": "sonde désinfectée entre deux produits, ou thermomètre laser", "ton": "froid"},
    {"t": "Remplir la fiche de contrôle", "d": "et la fiche de non-conformité si besoin", "ton": "dore"},
    {"t": "Retirer les emballages de transport", "d": "cartons, films, palettes", "ton": "sale"},
    {"t": "Ranger au froid", "d": "en moins de 20 minutes", "ton": "propre"}]} },
  { h: "Températures à la réception (tableau du guide)", t: { c: ["Denrée", "Conforme", "Toléré (à utiliser vite)"], r: [
    ["Surgelés", "− 18 °C", "− 15 °C"],
    ["Viandes hachées", "0 à + 2 °C", "aucune tolérance"],
    ["Poissons, crustacés", "0 à + 2 °C (glace fondante)", "+ 3 °C"],
    ["Viandes, volailles, charcuteries sous vide", "0 à + 3 °C", "+ 5 °C"],
    ["Plats cuisinés, pâtisseries", "0 à + 3 °C", "+ 6 °C / + 5 °C"],
    ["Végétaux crus prêts à l'emploi", "0 à + 4 °C", "+ 6 °C"],
    ["Produits laitiers frais", "0 à + 6 °C", "+ 8 °C"],
    ["Œufs en coquille", "0 à + 8 °C", "+ 11 °C"]] } },
  { h: "Garder ou refuser ?", t: { c: ["Non-conformité mineure : on garde et on utilise vite", "Non-conformité majeure : on retourne au fournisseur"], r: [
    ["Température dans la tolérance", "Température au-delà de la tolérance"],
    ["DLC à moins des 2/3 de la durée de vie", "DLC ou DDM dépassée, ou DLC à moins d'1/3 de la durée de vie"],
    ["DDM (conserves, surgelés) à moins de 6 mois", "DDM à moins de 2 mois"],
    ["Emballage sale, givre", "Sous-vide percé, boîte cabossée, rouillée ou qui fuit, surgelés collés en bloc (décongelés puis recongelés), camion très sale"]] } },
  { p: "Dans les deux cas, on remplit la fiche de non-conformité et on l'envoie au fournisseur." },
  { h: "Le stockage", l: [
    "Jamais au sol, produits protégés, étiquettes conservées.",
    "Froid : relever les températures matin et soir ; viandes 0 à + 3 °C, produits laitiers + 4 à + 6 °C, légumes + 5 à + 7 °C, surgelés − 18 °C (valeurs du guide).",
    "Dégivrer et nettoyer régulièrement les chambres froides ; prévenir la maintenance au moindre écart."] },
  { at: "Le guide parle de « DLUO ». Depuis 2014, on dit DDM : date de durabilité minimale (« à consommer de préférence avant »). La DLC (« à consommer jusqu'au ») reste une date à ne jamais dépasser.", ta: "Aujourd'hui" }
  ] },

{ id: "h-preparations", titre: "Des préparations sans contamination", intro: "Déconditionnement, légumerie, préparations froides et chaudes : à chaque poste, on évite d'apporter des microbes et de les laisser se multiplier.",
  blocs: [
  { o: ["Déconditionner et déboîter proprement.", "Laver et désinfecter fruits et légumes.", "Respecter les délais entre la fin d'une préparation et son rangement."] },
  { h: "Déconditionner, déboîter", l: [
    "Dans un local à part (légumerie ou local de déconditionnement), le jour de l'utilisation.",
    "Conserves : nettoyer le couvercle et désinfecter la lame de l'ouvre-boîte avant d'ouvrir ; vider dans un bac propre ; mettre les boîtes en chambre froide la veille si le produit se sert froid.",
    "Sous-vide et épicerie : désinfecter l'emballage, transvaser, garder l'étiquette d'origine pour le reste.",
    "L'emballage ne touche jamais l'aliment ; on évacue les déchets au fur et à mesure.",
    "Pas de gants pour ces opérations : on se lave les mains après."] },
  { h: "Décontaminer les fruits et légumes", n: [
    "Les apporter dans des bacs propres (jamais la cagette d'origine) ; jeter ce qui est moisi ou abîmé.",
    "Éplucher si besoin.",
    "Premier lavage à l'eau claire et froide.",
    "Désinfecter : 6 cl d'eau de Javel pour 100 litres d'eau, 5 minutes de trempage en remuant.",
    "Rincer, égoutter, envoyer en préparation dans des bacs propres."] },
  { p: "Pas besoin pour les légumes de 4e et 5e gamme ni pour les fruits dont on ne mange pas la peau (banane, orange). Traiter les fruits d'abord, les légumes terreux ensuite." },
  { h: "Préparations froides", l: [
    "Pièce à 10-13 °C ou table réfrigérée, aucun emballage, portes fermées.",
    "Travailler du plus fragile (charcuterie, assemblages) au plus salissant (légumes, fromages).",
    "Mains lavées avant et après chaque tâche, coiffe, masque et gants pour les préparations sensibles.",
    "Pas plus de 20 minutes à température ambiante : couvrir et ranger tout de suite entre 0 et + 3 °C."] },
  { h: "Préparations chaudes", l: [
    "Cuire à cœur, puis maintenir à + 63 °C minimum, couvert, jusqu'au service.",
    "Pas plus de 30 minutes à température ambiante après cuisson.",
    "Décongeler en chambre froide, jamais à température ambiante.",
    "Ranger les couteaux propres en armoire à couteaux (ozone ou UV) en fin de service."] },
  { ex: "Pour une macédoine mayonnaise : légumes cuits refroidis, mains lavées, gants, assemblage rapide sur table réfrigérée, ramequins filmés et en chambre froide dans les 20 minutes.", tx: "Exemple en cuisine" }
  ] },

{ id: "h-temperatures", titre: "Les couples temps-température", intro: "Un aliment n'est dangereux que s'il reste trop longtemps à la mauvaise température. Le guide fixe donc des couples « temps + température » à respecter.",
  blocs: [
  { o: ["Citer les températures et les délais clés.", "Utiliser la cellule de refroidissement.", "Décongeler et préparer la viande hachée en sécurité."] },
  { s: {"type": "thermo", "titre": "Les valeurs à connaître", "zones": [
    {"temp": "+ 63 °C et plus", "t": "Maintien au chaud", "d": "Jusqu'à la consommation. Remise en température : de + 3 à + 63 °C en moins d'1 heure.", "ton": "chaud"},
    {"temp": "+ 63 → + 10 °C", "t": "Refroidissement rapide", "d": "En moins de 2 heures, en cellule.", "ton": "sale"},
    {"temp": "+ 10 °C", "t": "Plats froids hors du froid", "d": "2 heures au plus, en restant à + 10 °C maximum.", "ton": "dore"},
    {"temp": "0 à + 3 °C", "t": "Stockage des préparations", "d": "Après refroidissement et pour les plats froids.", "ton": "froid"},
    {"temp": "− 18 °C", "t": "Surgelés", "d": "Ne jamais recongeler un produit décongelé.", "ton": "neutre"}]} },
  { h: "Le refroidissement rapide", n: [
    "Garder le plat à + 63 °C jusqu'à l'entrée en cellule, sans attendre.",
    "Diminuer l'épaisseur (bacs peu profonds) et couvrir.",
    "Vérifier le programme de la cellule.",
    "Noter heure et température à l'entrée et à la sortie.",
    "Étiqueter : nom du plat, date de fabrication, date limite.",
    "Stocker à 0 / + 3 °C : à consommer le lendemain (J + 1), ou jusqu'à J + 3 pour une cuisine centrale agréée."] },
  { h: "La décongélation", l: [
    "En chambre froide entre 0 et + 4 °C, dans des bacs couverts, jamais à l'air libre.",
    "Étiqueter : date de décongélation, repas prévu, quantité.",
    "4 jours au plus, jour de décongélation compris (sauf produits sensibles : viande hachée, pâtisseries).",
    "Recongeler un produit décongelé est interdit."] },
  { h: "La viande hachée faite sur place", l: [
    "Hachée moins de 2 heures avant d'être servie.",
    "Gardée entre 0 et + 3 °C jusqu'à la cuisson.",
    "Matériel désinfecté et conservé au froid, local ou table réfrigérés, masque et gants, relevés de température."] },
  { h: "Les repas froids (sorties)", l: [
    "Glacière nettoyée, mise au froid la veille, avec plaques eutectiques.",
    "Repas emballés un par un et étiquetés (date, contenu, DLC).",
    "Thermomètre dans la glacière : entre 0 et + 6 °C ; à l'abri du soleil ; distribués au dernier moment."] },
  { at: "Laisser refroidir un plat sur le plan de travail « pour ne pas abîmer la cellule » est une erreur grave : c'est exactement ce qui provoque les TIAC à clostridium perfringens et à bacillus cereus.", ta: "Attention, piège" }
  ] },

{ id: "h-personnel", titre: "L'hygiène du personnel", intro: "Le cuisinier peut lui-même apporter des microbes, même sans être malade (porteur sain). Les mains, la tenue et l'état de santé sont donc des points clés.",
  blocs: [
  { o: ["Se laver les mains correctement et aux bons moments.", "Utiliser les gants à bon escient.", "Porter la tenue adaptée à son poste."] },
  { h: "Quand se laver les mains ?", l: [
    "En arrivant en cuisine, après le vestiaire, et à chaque retour en cuisine.",
    "Après les toilettes, après avoir mangé, fumé, toussé, éternué, s'être mouché.",
    "Avant de toucher des aliments prêts à manger (tranchage, assaisonnement, viande hachée).",
    "Après une tâche salissante : épluchage, déballage, réception, nettoyage, déchets.",
    "Avant de mettre des gants et après les avoir retirés."] },
  { s: {"type": "frise", "titre": "Le lavage des mains", "items": [
    {"t": "Mouiller", "d": "mains et poignets", "ton": "froid"},
    {"t": "Savonner", "d": "savon bactéricide", "ton": "dore"},
    {"t": "Frotter 20 secondes", "d": "paumes, dos, entre les doigts, ongles, poignets", "ton": "chaud"},
    {"t": "Rincer", "ton": "froid"},
    {"t": "Sécher", "d": "essuie-main à usage unique", "ton": "propre"},
    {"t": "Jeter", "d": "poubelle à pédale", "ton": "neutre"}]} },
  { p: "Le lave-mains est à commande non manuelle (genou, pied ou cellule). Pas de bijoux, pas de vernis, ongles courts. La brosse à ongles reste au vestiaire, dans une solution désinfectante." },
  { h: "Les gants", l: [
    "Pour toucher des aliments qui ne seront pas (ou plus) cuits : dressage des desserts, tranchage des viandes cuites et charcuteries, assaisonnement et dressage des entrées.",
    "À changer en changeant de local ou de tâche, après avoir touché quelque chose de sale ou de la vaisselle sale.",
    "Pas de gants pour laver les légumes ni pour déconditionner."] },
  { h: "La tenue", t: { c: ["Élément", "Règle"], r: [
    ["Coiffe (charlotte)", "Elle enferme tous les cheveux."],
    ["Veste ou blouse claire, pantalon", "Propres chaque jour, réservés à la cuisine, fournis par l'employeur."],
    ["Tablier", "Changé entre chaque étape salissante ; jetable si besoin."],
    ["Chaussures", "De sécurité, antidérapantes, réservées au travail (bottes en laverie)."],
    ["Masque bucco-nasal", "Pour les tâches sensibles, et si l'on est enrhumé."],
    ["Gilet chaud", "Dans les pièces réfrigérées."],
    ["Visiteurs", "Un kit (blouse, coiffe, surchaussures) à l'entrée de la cuisine."]] } },
  { h: "La santé et la formation", l: [
    "Une personne atteinte d'une maladie transmissible par les aliments ne travaille pas au contact des denrées.",
    "Plaie aux mains : la protéger (pansement et gant). Diarrhée, vomissements, angine : prévenir son responsable.",
    "Chaque personne reçoit une formation à l'hygiène à sa prise de poste et à chaque changement de procédure ; les formations sont notées dans le classeur."] },
  { at: "Le guide impose une visite médicale chaque année (arrêté de 1977). Ce texte n'existe plus : aujourd'hui, c'est surtout à chacun de signaler à son responsable tout symptôme (diarrhée, vomissements, fièvre, plaie infectée) avant de travailler. En restauration commerciale, une formation de 14 heures à l'hygiène est obligatoire depuis 2012 pour au moins une personne de l'établissement.", ta: "Aujourd'hui" }
  ] },

{ id: "h-nettoyage", titre: "Nettoyage, plonge, nuisibles", intro: "Un plan de nettoyage écrit, des machines bien réglées et une surveillance des nuisibles : c'est ce qui garde les locaux et le matériel sains.",
  blocs: [
  { o: ["Lire et appliquer un plan de nettoyage et de désinfection.", "Contrôler les températures du lave-vaisselle.", "Appliquer la méthode des deux seaux."] },
  { h: "Le plan de nettoyage et de désinfection", p: "Il est écrit pour chaque local et chaque matériel et dit : quand (fréquence, moment), comment (produit, dilution, température, temps d'action, rinçage), qui en est responsable et comment on vérifie (contrôle visuel, prélèvement de surface). L'opérateur coche et paraphe à chaque nettoyage." },
  { l: [
    "Balayage à sec et sciure interdits là où sont les aliments.",
    "Petit matériel : nettoyé après chaque usage, de préférence en laverie ou en machine.",
    "Couteaux propres rangés en armoire à couteaux ; planches à découper rangées debout, sans se toucher, protégées.",
    "Produits d'entretien rangés à part, dans leur emballage d'origine, avec leurs fiches de sécurité."] },
  { s: {"type": "cartes", "titre": "La méthode des deux seaux", "items": [
    {"t": "Seau bleu", "d": "La solution détergente, avec sa lavette bleue : on lave.", "lettre": "1", "ton": "froid"},
    {"t": "Seau rouge", "d": "On rince avec une autre lavette : il reçoit les eaux sales.", "lettre": "2", "ton": "sale"}],
    "note": "Ainsi, on ne remet jamais d'eau sale sur la surface. Pour les sols : balai à franges et presse."} },
  { h: "Plonge et laverie", t: { c: ["Étape du lave-vaisselle", "Température"], r: [
    ["Prélavage", "40 à 45 °C"],
    ["Lavage", "60 à 65 °C"],
    ["Rinçage", "80 à 85 °C"]] } },
  { l: [
    "Débarrasser (dérocher) et faire tremper si besoin avant la machine.",
    "Vérifier les températures avant et pendant le service, et les doseurs de produit.",
    "Laisser sécher la vaisselle avant de la ranger, à l'abri ; ne pas croiser vaisselle sale et propre.",
    "Torchons réservés au secteur, ou essuie-tout jetable."] },
  { h: "Nuisibles, eau, maintenance", l: [
    "Nuisibles : plan des appâts numérotés, contrôles notés, ou contrat avec une entreprise (garder les bons de passage).",
    "Eau : potable, chaude et froide aux postes de lavage ; garder l'attestation annuelle de qualité.",
    "Maintenance : liste du matériel, contrats, calendrier de vérification, fiche de suivi. Un technicien qui intervient pendant la production porte le kit visiteur ; on nettoie après son passage."] },
  { at: "Un produit désinfectant n'agit que sur une surface déjà propre et pendant le temps indiqué sur l'étiquette. On nettoie d'abord, on désinfecte ensuite, et on respecte la dilution.", ta: "À comprendre" }
  ] },

{ id: "h-controles", titre: "Autocontrôles et traçabilité", intro: "Il ne suffit pas de bien faire : il faut pouvoir le prouver. Les enregistrements et les analyses montrent que les règles sont appliquées et aident à trouver la cause d'un problème.",
  blocs: [
  { o: ["Prélever et conserver un repas témoin.", "Remplir les relevés de température.", "Vérifier une sonde et comprendre une analyse microbiologique."] },
  { h: "Les repas témoins", n: [
    "Garder au moins 100 g de chaque plat servi (entrée, plat, légume, dessert), en fin de service (ou au conditionnement en cuisine centrale).",
    "Le mettre dans un sac ou une boîte propre, avec le matériel de service.",
    "Étiqueter : nom du plat, date, midi ou soir.",
    "Garder 5 jours après le service, entre 0 et + 3 °C.",
    "Noter le prélèvement sur la fiche des plats témoins."] },
  { h: "Les relevés de température", t: { c: ["Où", "Quand"], r: [
    ["Réception", "À chaque livraison."],
    ["Chambres froides, réfrigérateurs", "Matin et soir."],
    ["Fin de fabrication", "Chaque plat chaud et froid."],
    ["Distribution (self, bain-marie)", "Avant, pendant et en fin de service."],
    ["Lave-vaisselle", "Avant et pendant le service."]] } },
  { h: "La sonde thermique", l: [
    "Désinfectée avant et après chaque usage (lingette).",
    "Vérifiée chaque mois : 100 °C dans l'eau bouillante, 0 °C dans la glace fondante. En cas d'écart, la faire régler ou la changer."] },
  { h: "Les analyses microbiologiques", t: { c: ["Ce qu'on recherche", "Ce que ça veut dire"], r: [
    ["Germes pathogènes (salmonelle, listeria, staphylocoque, clostridium, bacillus)", "Leur présence est grave : on agit tout de suite."],
    ["Flore totale (germes aérobies à 30 °C)", "Beaucoup de germes : refroidissement trop lent, chaîne du froid rompue, réchauffage insuffisant."],
    ["Coliformes", "Défaut d'hygiène générale, souvent contamination après cuisson."],
    ["Coliformes thermotolérants, E. coli", "Contamination d'origine fécale : lavage des mains insuffisant."],
    ["Lames de surface", "Testent la propreté d'une surface plane après nettoyage, pour un faible coût."]] } },
  { h: "Les documents à garder", p: "Fiches de réception et de non-conformité, relevés de températures, repas témoins, refroidissements, décongélations, étalonnage des sondes, plan de lutte contre les nuisibles, formations, maintenance, analyses. Le guide demande de les garder un an, et cinq ans pour les résultats d'analyses. Tout contrôle mauvais est suivi d'une action corrective et d'une information au personnel." },
  { ex: "Un lundi, deux élèves sont malades après le repas de vendredi. Grâce aux repas témoins gardés 5 jours et à la fiche de réception, les services sanitaires analysent le plat suspect et retrouvent le lot du fournisseur.", tx: "Exemple" }
  ] }
];
