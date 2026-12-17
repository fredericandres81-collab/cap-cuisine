// Cours de SCIENCES APPLIQUÉES — un onglet par séance du séquençage du formateur (CAP 1 et CAP 2),
// communs au CAP Cuisine et au CAP CSHCR (mêmes séances que quizzes-seq-sciences.js). Rédaction originale (17/12/2026).
// Blocs : voir cours-techno.js.
window.COURS_SCIENCES = [
{ id: "s-hygiene-perso", seance: "CAP 1 · Séance 2 · Fiche 1", titre: "L'hygiène personnelle",
  intro: "Le premier danger pour les aliments, c'est souvent le cuisinier lui-même. Nos mains, notre nez, nos cheveux portent des microbes. Une bonne hygiène personnelle protège les clients, et ta tenue te protège, toi.",
  blocs: [
  { o: ["Expliquer pourquoi le corps humain peut contaminer les aliments.", "Se laver les mains correctement et au bon moment.", "Porter une tenue professionnelle complète et propre."] },
  { h: "Pourquoi l'hygiène du personnel est essentielle", p: "Beaucoup de personnes portent sans le savoir des bactéries dangereuses : c'est le cas du staphylocoque doré, présent dans le nez, la gorge et sur les plaies. Il passe dans les aliments par les mains, la toux, un éternuement ou une coupure mal protégée. Sa toxine résiste à la cuisson." },
  { h: "Le lavage des mains", n: ["Mouiller les mains et les poignets.", "Savonner avec du savon liquide (souvent bactéricide).", "Frotter 30 secondes : paumes, dos des mains, entre les doigts, ongles, pouces, poignets.", "Rincer.", "Sécher avec un essuie-mains à usage unique.", "Fermer le robinet sans les mains (commande au genou, au pied ou automatique)."] },
  { h: "Quand se laver les mains ?", l: ["En arrivant au poste et après chaque pause.", "Après être allé aux toilettes.", "Après s'être mouché, avoir toussé ou éternué.", "Après avoir touché les poubelles, les cartons, les emballages.", "Après avoir manipulé des produits crus (viande, œufs, légumes terreux).", "Après avoir touché son téléphone, de l'argent, ses cheveux, son visage.", "Entre deux tâches différentes."] },
  { h: "La tenue professionnelle", t: { c: ["Élément", "Elle protège…"], r: [
    ["Coiffe couvrant tous les cheveux", "L'aliment (cheveux = microbes et corps étrangers)."],
    ["Veste à manches longues", "Le cuisinier des brûlures et des projections."],
    ["Pantalon de cuisine, tablier", "Les vêtements de ville et le cuisinier."],
    ["Chaussures de sécurité antidérapantes", "Des chutes et des objets qui tombent."]] }, p2: "La tenue est propre chaque jour, changée au vestiaire et jamais portée hors de l'établissement. Les vêtements de ville et de travail sont rangés séparément." },
  { h: "L'hygiène corporelle", l: ["Douche quotidienne.", "Ongles courts, propres, sans vernis ni faux ongles.", "Cheveux propres et attachés, barbe couverte si besoin.", "Pas de bijoux (montre, bague, bracelet, piercing visible).", "On tousse ou on éternue dans son coude, loin des aliments, puis on se lave les mains."] },
  { h: "Malade ou blessé ?", p: "En cas de diarrhée, vomissements, fièvre ou plaie infectée, on prévient son responsable. On peut être écarté de la manipulation des aliments jusqu'à la guérison. Une petite plaie se protège avec un pansement de couleur vive (souvent bleu) et un gant." },
  { at: "Les gants ne remplacent pas le lavage des mains. On se lave les mains avant de les enfiler et on les change entre cru et cuit, après une tâche sale ou s'ils sont déchirés.", ta: "Le piège des gants" },
  { a: "Mains lavées 30 secondes au bon moment, tenue complète et propre, pas de bijoux, je préviens si je suis malade." }
]},
{ id: "s-risques", seance: "CAP 1 · Séance 3 · Fiche 2", titre: "Les risques professionnels",
  intro: "Brûlures, coupures, chutes, produits chimiques : la cuisine expose à de nombreux accidents. Connaître les risques permet de les éviter, et connaître les premiers gestes permet d'aider un collègue.",
  blocs: [
  { o: ["Repérer les risques à chaque poste.", "Faire les premiers gestes en cas de brûlure ou de coupure.", "Donner l'alerte correctement."] },
  { h: "Danger, risque, prévention", p: "Le danger, c'est ce qui peut faire mal (une friteuse à 180 °C). Le risque, c'est la rencontre entre toi et le danger (vider la friteuse encore chaude). La prévention, ce sont les mesures pour éviter l'accident (attendre que l'huile refroidisse, porter des gants thermiques)." },
  { h: "Les principaux risques", t: { c: ["Risque", "Prévention"], r: [
    ["Chute", "Sols antidérapants, nettoyage hors production, panneau « sol glissant », allées rangées, bon éclairage."],
    ["Coupure", "Couteaux aiguisés et rangés, gants anti-coupure pour la trancheuse ou les huîtres."],
    ["Brûlure", "Gants thermiques, maniques sèches, annoncer « chaud derrière »."],
    ["Électrique", "Jamais les mains mouillées, signaler les câbles abîmés, ne pas réparer soi-même."],
    ["Chimique", "Lire l'étiquette et la fiche de données de sécurité, porter gants et lunettes si indiqué."],
    ["Incendie", "Hottes et filtres nettoyés, extincteurs adaptés, couverture anti-feu près de la friteuse."]] } },
  { h: "Le document unique (DUERP)", p: "L'employeur doit écrire, dans le document unique d'évaluation des risques, les risques de chaque poste et les mesures de prévention. Il fournit aussi les équipements de protection individuelle (EPI) : chaussures de sécurité, gants anti-coupure, gants thermiques, lunettes." },
  { h: "Premiers gestes", t: { c: ["Situation", "Que faire ?"], r: [
    ["Brûlure", "Refroidir tout de suite sous l'eau tempérée (environ 15 minutes), retirer bijoux et vêtements non collés, ne rien mettre de gras, ne pas percer les cloques. Appeler les secours si elle est grande, sur le visage, ou chez un enfant."],
    ["Petite coupure", "Nettoyer, désinfecter, protéger (pansement bleu et gant)."],
    ["Saignement abondant", "Appuyer fort sur la plaie avec un tissu propre, allonger la victime, alerter le 15 ou le 18."],
    ["Produit dans l'œil", "Rincer abondamment à l'eau, appeler le 15."],
    ["Feu d'huile", "Couper le gaz ou l'électricité, couvrir avec la couverture anti-feu ou un couvercle. Jamais d'eau."]] } },
  { h: "Donner l'alerte", n: ["Composer le 15 (SAMU), le 18 (pompiers) ou le 112.", "Se présenter, donner l'adresse précise.", "Décrire ce qui s'est passé et l'état de la victime.", "Dire les gestes déjà faits.", "Ne pas raccrocher le premier."] },
  { h: "Les extincteurs", l: ["CO2 : feux d'origine électrique.", "Poudre : polyvalent.", "Eau pulvérisée avec additif : feux de solides (papier, bois, tissus).", "Classe F ou couverture anti-feu : feux d'huile de friture."] },
  { at: "Un accident du travail, même petit, se signale à l'employeur dans les 24 heures. On consulte un médecin qui fait un certificat, et l'employeur déclare l'accident dans les 48 heures.", ta: "Accident du travail" },
  { a: "Danger + exposition = risque. Je préviens avec les EPI et le rangement. Brûlure : eau 15 minutes. Feu d'huile : jamais d'eau. Alerte : 15, 18 ou 112." }
]},
{ id: "s-contraintes", seance: "CAP 1 · Séance 4 · Fiche 3", titre: "Les contraintes au travail",
  intro: "Debout toute la journée, dans la chaleur et le bruit, avec des horaires décalés et des coups de feu : le métier est physique. Bien s'organiser et adopter les bons gestes, c'est durer dans le métier sans s'abîmer.",
  blocs: [
  { o: ["Citer les contraintes du métier de cuisinier.", "Porter une charge sans se blesser le dos.", "Expliquer ce que sont les TMS et comment les éviter."] },
  { h: "Les contraintes du métier", t: { c: ["Contrainte", "Effets", "Prévention"], r: [
    ["Station debout", "Douleurs aux jambes, au dos.", "Bonnes chaussures, tapis anti-fatigue, étirements aux pauses."],
    ["Chaleur", "Fatigue, malaise, déshydratation.", "Ventilation, pauses, boire souvent."],
    ["Bruit", "Fatigue, stress, baisse de l'audition.", "Machines entretenues, matériaux absorbants, protections si nécessaire."],
    ["Horaires décalés", "Fatigue, vie sociale difficile.", "Sommeil régulier, repas pris à heures fixes."],
    ["Stress du coup de feu", "Erreurs, tensions.", "Mise en place complète, communication claire, entraide, débriefing."]] } },
  { h: "Porter une charge sans se faire mal", n: ["S'approcher de la charge, pieds écartés.", "Fléchir les genoux, garder le dos droit.", "Saisir la charge fermement, près du corps.", "Se relever en poussant sur les jambes.", "Tourner avec les pieds, jamais en vrillant le dos."], p2: "Pour les charges lourdes : chariot, aide d'un collègue, contenants plus petits, sauteuse basculante." },
  { h: "Les TMS (troubles musculo-squelettiques)", p: "Ce sont des douleurs des muscles, tendons et articulations : épaules, poignets (tendinite), dos. Ils viennent des gestes répétés (tailler pendant des heures), des mauvaises postures, des charges, du froid et du stress. On les prévient avec des outils adaptés, des pauses et en alternant les tâches." },
  { h: "Un poste de travail bien pensé (ergonomie)", l: ["Plan de travail à hauteur du coude.", "Outils à portée de main.", "Bon éclairage.", "Rangement : lourd à mi-hauteur, léger en haut, rien au sol.", "Éviter les gestes au-dessus des épaules."] },
  { ex: "Tu dois ranger un sac de farine de 25 kg. Tu le poses sur un chariot, tu l'amènes à la réserve et tu le ranges sur l'étagère du milieu, pas tout en haut ni au sol.", tx: "Exemple" },
  { a: "Dos droit, genoux fléchis, charge près du corps. Plan de travail à hauteur du coude. Je bois, je fais des pauses, j'alterne les tâches." }
]},
{ id: "s-bacteries", seance: "CAP 1 · Séance 5 · Fiche 4", titre: "Le développement bactérien",
  intro: "Les microbes sont partout : sur la peau, dans l'air, sur les aliments. Certains sont utiles, d'autres dangereux. On ne peut pas les voir, mais on peut les empêcher de se multiplier si on sait ce qui les fait grandir.",
  blocs: [
  { o: ["Nommer les familles de micro-organismes.", "Citer les conditions qui font se multiplier les bactéries.", "Expliquer la zone de température dangereuse et le refroidissement rapide."] },
  { h: "Les familles de micro-organismes", t: { c: ["Famille", "Utiles", "Dangereux"], r: [
    ["Bactéries", "Yaourt, fromage, vinaigre.", "Salmonelle, listeria, staphylocoque."],
    ["Levures", "Pain, bière, vin.", "Altèrent les jus et les confitures."],
    ["Moisissures", "Roquefort, camembert.", "Certaines produisent des toxines."],
    ["Virus", "—", "Norovirus (gastro), hépatite A : par les mains, les coquillages, l'eau."],
    ["Parasites", "—", "Anisakis (poisson), ténia (bœuf, porc), toxoplasme."]] } },
  { h: "Ce qui fait se multiplier les bactéries", t: { c: ["Facteur", "Ce qui favorise", "Comment on agit"], r: [
    ["Température", "Entre + 10 et + 63 °C (zone dangereuse), surtout vers 37 °C.", "Froid ou chaud (au-dessus de 63 °C)."],
    ["Eau", "Aliments humides.", "Sécher, saler, sucrer."],
    ["Nutriments", "Aliments riches en protéines (viande, œufs, lait, crème).", "Bien conserver ces produits sensibles."],
    ["Temps", "Une bactérie se divise environ toutes les 20 minutes.", "Travailler vite, servir vite."],
    ["Acidité (pH)", "Milieux peu acides.", "Vinaigre, citron, fermentation."],
    ["Oxygène", "Certaines en ont besoin, d'autres non.", "Sous vide, atmosphère modifiée."]] } },
  { ex: "Une bactérie posée sur une crème pâtissière tiède à 8 h. Elle se divise toutes les 20 minutes. À 12 h, après 12 divisions, il y en a plus de 4 000. Le soir, des millions. Voilà pourquoi la crème refroidit en cellule, pas sur le plan de travail.", tx: "Exemple : la multiplication" },
  { h: "Le froid et le chaud", l: ["Le froid ralentit ou arrête la multiplication, mais ne tue pas les microbes : au réchauffement, ils repartent.", "Au-dessus de + 63 °C, les bactéries ne se multiplient plus ; une cuisson suffisante en détruit la plupart.", "Certaines bactéries (Clostridium, Bacillus) forment des spores qui survivent à la cuisson et germent si le plat refroidit lentement."] },
  { h: "Le refroidissement rapide", p: "Un plat cuisiné à l'avance doit passer de + 63 °C à + 10 °C en moins de 2 heures, en cellule de refroidissement, puis être stocké entre 0 et + 3 °C. On traverse ainsi la zone dangereuse le plus vite possible." },
  { at: "Pour un poisson servi cru ou peu cuit (tartare, sushi), une congélation préalable est obligatoire pour tuer le parasite anisakis.", ta: "Poisson cru" },
  { a: "Zone dangereuse : de + 10 à + 63 °C. Le froid endort, la cuisson tue (sauf les spores). Refroidissement : + 63 → + 10 °C en moins de 2 h." }
]},
{ id: "s-tiac", seance: "CAP 1 · Séance 6 · Fiche 5", titre: "Les infections d'origine alimentaire",
  intro: "Quand un aliment contaminé rend malades plusieurs personnes, on parle de TIAC (toxi-infection alimentaire collective). En restauration, c'est la faute la plus grave : elle peut tuer et fermer l'établissement.",
  blocs: [
  { o: ["Définir une TIAC.", "Associer les principales bactéries à leurs aliments et à leur prévention.", "Expliquer le rôle des plats témoins."] },
  { h: "Qu'est-ce qu'une TIAC ?", p: "Au moins deux personnes malades, avec des symptômes semblables (souvent digestifs : diarrhée, vomissements, douleurs, fièvre), après avoir mangé le même repas. La déclaration à l'Agence régionale de santé est obligatoire." },
  { h: "Les principales bactéries", t: { c: ["Bactérie", "Aliments en cause", "Prévention"], r: [
    ["Salmonelle", "Œufs, volailles, préparations à base d'œufs crus.", "Cuisson à cœur, ovoproduits pasteurisés pour les préparations crues."],
    ["Staphylocoque doré", "Plats très manipulés, pâtisseries à la crème.", "Hygiène des mains, plaies protégées, froid. Sa toxine résiste à la cuisson."],
    ["Listeria", "Fromages au lait cru, charcuteries, poisson fumé.", "Froid, dates respectées. Dangereuse pour les femmes enceintes et les personnes fragiles."],
    ["Clostridium perfringens", "Plats en sauce cuisinés en grande quantité.", "Refroidissement rapide, remise en température à + 63 °C en moins d'1 h."],
    ["Bacillus cereus", "Riz, pâtes, féculents cuits gardés tièdes.", "Refroidir vite ou garder au-dessus de + 63 °C."],
    ["E. coli pathogènes", "Viande hachée de bœuf, lait cru, légumes souillés.", "Steak haché bien cuit à cœur pour les enfants, lavage des légumes."],
    ["Clostridium botulinum", "Conserves mal stérilisées, boîtes bombées.", "Jeter les boîtes bombées ou abîmées."]] } },
  { h: "Les personnes à risque", p: "Jeunes enfants, femmes enceintes, personnes âgées, personnes malades ou dont les défenses sont affaiblies. Les crèches, écoles, hôpitaux et EHPAD appliquent des règles plus strictes (pas de lait cru, pas d'œufs crus, viande bien cuite)." },
  { h: "Les plats témoins", p: "En restauration collective, on garde un échantillon de chaque plat servi (environ 100 g), identifié et daté, pendant 5 jours entre 0 et + 3 °C. En cas de TIAC, les services officiels les analysent pour trouver l'aliment en cause." },
  { ex: "Lundi midi, une cantine sert un riz cantonais préparé la veille et refroidi lentement sur le plan de travail. Dans l'après-midi, 12 enfants vomissent. Bacillus cereus est suspecté. Les plats témoins permettent de le confirmer.", tx: "Exemple de TIAC" },
  { a: "TIAC = au moins 2 malades, même repas. Cuisson à cœur, froid, refroidissement rapide, hygiène des mains. Plats témoins : 5 jours à 0/+ 3 °C." }
]},
{ id: "s-contaminants", seance: "CAP 1 · Séance 8 · Fiche 6", titre: "Contaminants physiques et chimiques",
  intro: "Les microbes ne sont pas le seul danger. Un éclat de verre, un morceau de plastique, un reste de produit d'entretien ou un allergène non signalé peuvent aussi rendre un aliment dangereux.",
  blocs: [
  { o: ["Classer les dangers en trois familles.", "Appliquer la procédure en cas de bris de verre.", "Éviter les contaminations chimiques et par les allergènes."] },
  { h: "Trois familles de dangers", t: { c: ["Danger", "Exemples"], r: [
    ["Biologique", "Bactéries, virus, parasites, moisissures."],
    ["Chimique", "Produits d'entretien, pesticides, métaux, huile de friture dégradée, allergènes."],
    ["Physique", "Verre, métal, plastique, bois, cheveux, bijoux, os, arêtes, cailloux."]] } },
  { h: "Prévenir le danger physique", l: ["Contrôler les produits à la réception.", "Trier les légumes secs (cailloux), tamiser la farine.", "Matériel en bon état : pas de lame ébréchée, pas de planche fendue.", "Tenue sans bijoux, coiffe bien mise.", "Pansements, stylos, élastiques de couleur bleue, faciles à repérer.", "Préférer l'inox ou le polycarbonate au verre en cuisine."] },
  { h: "En cas de bris de verre", n: ["Arrêter le travail.", "Isoler la zone.", "Jeter tous les produits qui ont pu recevoir des éclats.", "Ramasser et nettoyer soigneusement.", "Prévenir le responsable."] },
  { h: "Prévenir le danger chimique", l: ["Produits d'entretien rangés dans un local fermé, à part des aliments.", "Jamais de produit dans une bouteille ou un bac alimentaire.", "Respecter le dosage et le rinçage indiqués.", "Ne jamais mélanger deux produits (risque de gaz toxique).", "Laver soigneusement fruits et légumes."] },
  { h: "Les allergènes", p: "Un allergène est aussi un danger chimique pour une personne allergique. On le maîtrise avec des fiches techniques à jour, une information claire du client, des ustensiles et plans de travail propres, et une préparation séparée pour une commande sans allergène." },
  { ex: "Une boîte de concentré de tomate est ouverte. Tu transvases le reste dans un récipient alimentaire propre, tu couvres, tu étiquettes (nom, date d'ouverture, date limite) et tu ranges au froid. Le métal de la boîte ouverte peut passer dans l'aliment.", tx: "Exemple" },
  { a: "Dangers biologiques, chimiques, physiques. Bris de verre : j'arrête, j'isole, je jette. Produits d'entretien à part, jamais dans un contenant alimentaire." }
]},
{ id: "s-eco", seance: "CAP 1 · Séance 9 · Fiche 7", titre: "La démarche éco-responsable",
  intro: "La restauration consomme beaucoup d'eau, d'énergie et de produits, et produit beaucoup de déchets. Agir de façon éco-responsable, c'est réduire ces impacts, et c'est aussi faire des économies.",
  blocs: [
  { o: ["Citer les causes du gaspillage alimentaire en restauration.", "Expliquer le tri et la valorisation des déchets.", "Proposer des gestes pour économiser l'eau et l'énergie."] },
  { h: "Le gaspillage alimentaire", p: "Il vient de la surproduction, des restes dans les assiettes, des produits périmés et des erreurs de commande. Il coûte cher et pèse sur l'environnement (eau, énergie et transport utilisés pour rien).",
    l: ["Peser les déchets pour savoir où l'on gaspille.", "Adapter les portions, couper le pain à la demande.", "Valoriser les produits non servis (dans le respect des règles d'hygiène).", "Proposer le doggy bag, donner aux associations."] },
  { h: "Trier et valoriser", t: { c: ["Déchet", "Ce qu'il devient"], r: [
    ["Biodéchets (restes, épluchures)", "Compost (engrais) ou méthanisation (biogaz). Tri obligatoire pour les professionnels."],
    ["Huiles de friture usagées", "Stockées en bidons, collectées, recyclées en biocarburant. Jamais dans l'évier."],
    ["Verre, carton, emballages", "Recyclage."],
    ["Graisses des eaux de lavage", "Retenues par le bac à graisse, vidé régulièrement."]] } },
  { h: "Économiser l'énergie et l'eau", l: ["Planifier les cuissons, allumer les appareils au bon moment.", "Couvrir les récipients.", "Dégivrer et entretenir les appareils de froid (joints, condenseur), fermer les portes.", "Décongeler au froid (0/+ 4 °C), pas sous l'eau courante.", "Éteindre l'éclairage et les hottes inutiles."] },
  { h: "Choisir des produits à faible impact", p: "Le transport, le mode de production, les emballages et l'énergie de cuisson pèsent sur l'impact d'un plat. Les produits locaux et de saison, les légumineuses et le vrac réduisent cet impact." },
  { at: "Un produit décongelé ne se recongèle jamais.", ta: "Règle d'hygiène" },
  { a: "Je mesure le gaspillage, j'adapte les portions, je trie les biodéchets et les huiles, je ferme les portes du froid et j'éteins ce qui ne sert pas." }
]},
{ id: "s-reception", seance: "CAP 1 · Séance 10 · Fiche 8", titre: "Réception et stockage des marchandises",
  intro: "La chaîne du froid commence chez le producteur et ne doit jamais se rompre. À la réception, tu es le dernier maillon avant le stockage : un contrôle bâclé peut faire entrer un produit dangereux dans la cuisine.",
  blocs: [
  { o: ["Utiliser un thermomètre à sonde ou infrarouge.", "Connaître les températures de stockage des grandes familles.", "Assurer la traçabilité des produits."] },
  { h: "Contrôler la température", l: ["Thermomètre à sonde : mesure à cœur ou entre deux paquets ; on le désinfecte entre deux produits.", "Thermomètre infrarouge : mesure en surface, sans contact, rapide.", "Les températures relevées sont notées sur la fiche de réception."] },
  { h: "Températures de stockage", t: { c: ["Produit", "Température"], r: [
    ["Poissons, crustacés", "0 à + 2 °C"],
    ["Viandes hachées", "0 à + 2 °C"],
    ["Viandes, volailles", "0 à + 4 °C"],
    ["Produits laitiers", "0 à + 4 °C"],
    ["Plats cuisinés à l'avance", "0 à + 3 °C"],
    ["Surgelés", "− 18 °C ou moins (tolérance − 15 °C pendant le transport)"]] } },
  { h: "Contrôler les surgelés", p: "Emballage intact, pas de givre en excès, produits non collés entre eux (sinon ils ont décongelé puis recongelé), température à − 18 °C. Sinon, on refuse." },
  { h: "Bien stocker", l: ["Idéalement, une chambre froide par famille. Sinon, produits séparés et couverts.", "Premier entré, premier sorti, ou mieux : premier périmé, premier sorti (FEFO).", "Étagères en inox ou plastique, rien au sol.", "Protection contre les nuisibles (rongeurs, insectes).", "Œufs : ne pas laver, température stable.", "Produit décongelé : nouvelle étiquette (date de décongélation, date limite), stocké à 0/+ 3 °C, utilisé vite."] },
  { h: "La traçabilité", p: "On garde les étiquettes des produits (ou on les photographie, ou on note les numéros de lot). En cas d'alerte sanitaire ou de TIAC, on peut retrouver l'origine d'un produit et le retirer." },
  { ex: "Le saumon fumé arrive le 2 avec une DLC au 10. Il en reste en chambre froide, arrivé le 1er avec une DLC au 15. Avec le FEFO, tu utilises d'abord celui du 2, car il périme en premier.", tx: "Exemple : FEFO" },
  { a: "Je mesure, je note, je range vite : frais d'abord, puis surgelés, puis épicerie. Poisson 0/+ 2, viande 0/+ 4, surgelés − 18 °C. Je garde les étiquettes." }
]},
{ id: "s-reglementation", seance: "CAP 1 · Séance 11 · Fiches 9 et 10", titre: "Réglementation sanitaire · Les produits d'entretien",
  intro: "La loi oblige chaque restaurant à servir des aliments sûrs et à prouver comment il y arrive. Pour cela, il s'appuie sur la méthode HACCP et sur un nettoyage avec les bons produits, bien utilisés.",
  blocs: [
  { o: ["Expliquer le principe du paquet hygiène et de la méthode HACCP.", "Citer des points critiques en cuisine.", "Lire l'étiquette et les pictogrammes d'un produit d'entretien."] },
  { h: "Le paquet hygiène", p: "C'est l'ensemble des règlements européens sur l'hygiène des aliments. Le restaurateur a une obligation de résultat : ses aliments doivent être sûrs. Il est libre de ses moyens, mais doit appliquer la méthode HACCP, assurer la traçabilité et respecter les bonnes pratiques d'hygiène. En France, l'arrêté du 21 décembre 2009 fixe les températures à respecter." },
  { h: "Les 7 principes de l'HACCP", n: ["Analyser les dangers à chaque étape.", "Déterminer les points critiques pour leur maîtrise (CCP).", "Fixer les limites critiques (ex. 75 °C à cœur).", "Surveiller ces points (mesurer, noter).", "Prévoir les actions correctives si une limite est dépassée.", "Vérifier que le système marche.", "Tout enregistrer (documents)."] },
  { h: "Exemples de points critiques", t: { c: ["Étape", "Limite", "Action si ce n'est pas respecté"], r: [
    ["Cuisson d'une volaille", "75 °C à cœur", "Prolonger la cuisson."],
    ["Refroidissement", "+ 63 → + 10 °C en moins de 2 h", "Jeter le plat, revoir la méthode."],
    ["Remise en température", "+ 63 °C à cœur en moins d'1 h", "Jeter le plat."],
    ["Maintien au chaud", "+ 63 °C minimum", "Remettre en température ou jeter selon la durée."]] } },
  { h: "Le guide des bonnes pratiques (GBPH)", p: "Le GBPH du restaurateur donne des bonnes pratiques et des exemples de plan HACCP et de fiches d'enregistrement. Le suivre aide à respecter la réglementation. Les contrôleurs vérifient les locaux, les pratiques, le plan de maîtrise sanitaire et font des prélèvements ; les résultats sont publiés sur Alim'confiance." },
  { h: "Les produits d'entretien", t: { c: ["Produit", "Rôle"], r: [
    ["Détergent", "Enlève les salissures (graisses, restes)."],
    ["Désinfectant", "Détruit les microbes. Agit mal sur une surface sale : on nettoie d'abord."],
    ["Détergent-désinfectant (2 en 1)", "Fait les deux en une seule opération."],
    ["Détartrant", "Enlève le calcaire (lave-vaisselle, bouilloires)."]] } },
  { h: "Utiliser un produit en sécurité", l: ["Lire l'étiquette et la fiche technique : dilution, température de l'eau, temps de contact, rinçage.", "Lire la fiche de données de sécurité (FDS) : dangers, protections, premiers secours.", "Respecter le dosage : trop peu, c'est inefficace ; trop, c'est dangereux et coûteux.", "Un seul produit à la fois, eau froide pour la Javel, pièce aérée, gants et lunettes si indiqué."] },
  { h: "Les pictogrammes de danger", p: "Ils sont dans un losange à bord rouge : corrosif (ronge la peau), inflammable (flamme), toxique (tête de mort), nocif ou irritant (point d'exclamation), dangereux pour l'environnement (arbre et poisson), gaz sous pression, explosif, danger grave pour la santé." },
  { at: "Ne mélange jamais de l'eau de Javel avec un produit acide (détartrant) : il se dégage un gaz toxique.", ta: "Danger" },
  { a: "Obligation de résultat + HACCP + traçabilité. CCP : cuisson, refroidissement, remise en température, maintien au chaud. Produits : je lis, je dose, je ne mélange jamais." }
]},
{ id: "s-nettoyage", seance: "CAP 2 · Séance 2 · Fiche 11", titre: "Nettoyage et désinfection",
  intro: "Une surface qui a l'air propre peut porter des millions de microbes. Nettoyer enlève ce qu'on voit, désinfecter détruit ce qu'on ne voit pas. Les deux suivent une méthode précise, écrite dans le plan de nettoyage.",
  blocs: [
  { o: ["Distinguer nettoyer et désinfecter.", "Appliquer les étapes du nettoyage-désinfection.", "Lire et appliquer un plan de nettoyage."] },
  { h: "Les quatre facteurs d'un bon nettoyage", t: { c: ["Facteur", "Exemple"], r: [
    ["Action chimique", "Le produit, bien dosé."],
    ["Action mécanique", "Frotter, brosser, la pression du jet."],
    ["Température", "Eau chaude pour dissoudre les graisses (sauf indication contraire)."],
    ["Temps", "Le temps de contact du produit."]] }, p2: "Si on diminue un facteur (on frotte moins), il faut en augmenter un autre (plus de temps, plus de chaleur)." },
  { h: "Les étapes", n: ["Prélaver ou racler : enlever les gros déchets.", "Nettoyer au détergent en frottant.", "Rincer.", "Désinfecter en respectant le temps de contact.", "Rincer si le produit l'exige.", "Sécher à l'air ou avec du papier à usage unique."] },
  { h: "Le plan de nettoyage", p: "Il indique pour chaque surface ou matériel : la fréquence, le produit et son dosage, la méthode, le responsable, et une case pour noter que c'est fait.",
    t: { c: ["Quoi ?", "Quand ?"], r: [
      ["Matériel en contact avec les aliments (planches, couteaux)", "Après chaque utilisation."],
      ["Plans de travail", "Après chaque tâche et en fin de service."],
      ["Sols", "Chaque jour."],
      ["Murs, hottes, chambres froides", "Chaque semaine ou selon le plan."]] } },
  { h: "Le matériel de nettoyage", l: ["Lavettes de couleur par zone (par exemple rouge sanitaires, bleu salle, vert cuisine), changées et lavées souvent.", "Papier à usage unique.", "Brosses propres et séchées.", "Sols : raclette vers les siphons, séchage avant la reprise du travail."] },
  { h: "Le lave-vaisselle", p: "Lavage vers 55-65 °C avec détergent, rinçage final vers 80-85 °C avec produit de rinçage. On vérifie les températures et les doseurs." },
  { h: "Contrôler l'efficacité", p: "Des lames de contact ou des boîtes de prélèvement analysées par un laboratoire, ou l'ATP-métrie (résultat immédiat), vérifient que le nettoyage marche." },
  { at: "La lavette qui sert à essuyer les tables de la salle ne vient jamais en cuisine, et celle des sanitaires ne sort jamais des sanitaires.", ta: "Contamination croisée" },
  { a: "Nettoyer = enlever le sale visible. Désinfecter = tuer les microbes. Je racle, je nettoie, je rince, je désinfecte, je rince si besoin, je sèche." }
]},
{ id: "s-equilibre", seance: "CAP 2 · Séance 3 · Fiches 12 et 13", titre: "Groupes alimentaires et alimentation équilibrée",
  intro: "Un cuisinier nourrit des gens tous les jours. Il doit savoir composer un repas qui apporte ce dont le corps a besoin, surtout en restauration collective où les convives mangent chez lui tous les midis.",
  blocs: [
  { o: ["Classer les aliments en groupes.", "Dire le rôle des nutriments.", "Composer un repas équilibré."] },
  { h: "Les groupes d'aliments", t: { c: ["Groupe", "Exemples", "Apports principaux", "Repère"], r: [
    ["Fruits et légumes", "Frais, surgelés, en conserve.", "Vitamines (C), minéraux, fibres, eau.", "Au moins 5 portions par jour."],
    ["Féculents", "Pain, pâtes, riz, pommes de terre, légumineuses.", "Glucides complexes (énergie durable), fibres.", "À chaque repas."],
    ["Lait et produits laitiers", "Lait, yaourts, fromages.", "Calcium, protéines, vitamines A, B2, D.", "2 à 3 par jour (adultes)."],
    ["Viandes, poissons, œufs (VPO)", "Bœuf, poulet, poisson, œufs.", "Protéines, fer, vitamine B12 ; oméga-3 pour les poissons gras.", "1 à 2 fois par jour."],
    ["Matières grasses", "Beurre, huiles, crème.", "Lipides, vitamines A, D, E.", "À limiter, varier les huiles."],
    ["Produits sucrés", "Sucre, confiseries, sodas.", "Glucides simples.", "À limiter."],
    ["Boissons", "Eau.", "Hydratation.", "Environ 1,5 L par jour."]] } },
  { h: "Les nutriments et leur rôle", t: { c: ["Nutriment", "Rôle", "Énergie"], r: [
    ["Protides (protéines)", "Construire et réparer le corps (muscles, peau).", "4 kcal par gramme"],
    ["Glucides", "Donner de l'énergie, rapide (sucre) ou durable (amidon).", "4 kcal par gramme"],
    ["Lipides", "Énergie, réserves, transport des vitamines A, D, E, K.", "9 kcal par gramme"],
    ["Vitamines et minéraux", "Protéger, faire fonctionner le corps.", "Aucune"],
    ["Eau", "Indispensable à la vie.", "Aucune"]] } },
  { h: "Composer un repas équilibré", l: ["Une crudité ou un légume.", "Une protéine (VPO ou légumineuses).", "Un féculent.", "Un produit laitier.", "Un fruit.", "De l'eau."] },
  { ex: "Carottes râpées, sauté de dinde, riz et haricots verts, yaourt, pomme, eau. Tous les groupes sont là, sans excès de gras ni de sucre.", tx: "Exemple de menu" },
  { h: "En restauration collective", p: "Les recommandations nutritionnelles (GEMRCN) fixent les fréquences de service sur 20 repas (crudités, poissons, fritures, desserts sucrés…) et les grammages selon l'âge des convives." },
  { h: "Préserver les vitamines en cuisine", l: ["Couper au dernier moment.", "Cuire peu de temps et dans peu d'eau, ou à la vapeur.", "Éviter les maintiens au chaud trop longs."] },
  { a: "Un repas équilibré : légume, protéine, féculent, laitier, fruit, eau. Lipides : 9 kcal/g, glucides et protides : 4 kcal/g." }
]},
{ id: "s-sante", seance: "CAP 2 · Séance 4 · Fiche 14", titre: "Les conséquences de l'alimentation sur la santé",
  intro: "Manger trop, trop peu ou mal finit par se voir sur la santé. En cuisine, tu peux aider tes clients à mieux manger, et tu dois savoir réagir face à une allergie.",
  blocs: [
  { o: ["Citer les maladies liées aux excès et aux carences.", "Distinguer allergie et intolérance.", "Réagir face à une réaction allergique grave."] },
  { h: "Excès et carences", t: { c: ["", "Causes", "Conséquences"], r: [
    ["Excès", "Trop de sucre, de gras, de sel, de calories.", "Surpoids, obésité, diabète de type 2, maladies du cœur, hypertension, caries."],
    ["Carences", "Manque de fer, de calcium, de fibres, de vitamines.", "Anémie et fatigue (fer), os fragiles (calcium), constipation (fibres)."]] } },
  { h: "Le sel caché", p: "On recommande environ 5 g de sel par jour. Une grande partie vient d'aliments où on ne le voit pas : pain, charcuteries, fromages, plats préparés, sauces. En cuisine : saler avec mesure, goûter avant de resaler, utiliser herbes et épices." },
  { h: "Où trouver…", l: ["Le fer : viandes rouges, boudin noir, abats, poissons, légumineuses. La vitamine C aide à l'absorber.", "Le calcium : produits laitiers, certaines eaux minérales, légumes verts, amandes. La vitamine D (soleil, poissons gras) aide à le fixer.", "Les fibres : fruits et légumes, légumineuses, céréales et pain complets."] },
  { h: "Allergie ou intolérance ?", t: { c: ["", "Allergie", "Intolérance"], r: [
    ["Ce qui se passe", "Le système de défense du corps réagit contre l'aliment.", "Le corps digère mal un aliment."],
    ["Exemples", "Arachide, fruits à coque, œuf, crustacés.", "Lactose ; gluten (maladie cœliaque)."],
    ["Gravité", "Parfois mortelle (choc anaphylactique), même avec une trace.", "Troubles digestifs, gênants mais rarement urgents (la maladie cœliaque abîme l'intestin)."]] } },
  { h: "Réagir à une réaction allergique grave", n: ["Repérer les signes : gonflement du visage ou de la gorge, difficulté à respirer, plaques rouges, malaise.", "Appeler le 15.", "Allonger la personne, ou l'asseoir si elle a du mal à respirer.", "L'aider à utiliser son stylo d'adrénaline si elle en a un.", "Rester avec elle jusqu'à l'arrivée des secours."] },
  { ex: "Pour un repas sans gluten : sauce liée à la fécule de maïs au lieu de la farine, pas de panure, pas de pain. Tu nettoies ton poste et tes ustensiles avant, pour éviter les traces.", tx: "Exemple" },
  { a: "Trop de sucre, gras, sel : maladies. Manque de fer, calcium, fibres : carences. Allergie = urgence possible (15). Intolérance = mauvaise digestion." }
]},
{ id: "s-comportements", seance: "CAP 2 · Séance 5 · Fiche 15", titre: "Les comportements alimentaires",
  intro: "On ne mange pas seulement pour se nourrir. Nos choix dépendent de notre culture, de notre religion, de notre budget, de nos convictions. Le cuisinier doit en tenir compte pour accueillir tout le monde.",
  blocs: [
  { o: ["Citer les facteurs qui influencent nos choix alimentaires.", "Distinguer végétarien, végétalien et flexitarien.", "Adapter une offre à différents publics."] },
  { h: "Ce qui influence nos choix", t: { c: ["Facteur", "Exemples"], r: [
    ["Culturel", "Habitudes régionales, plats de famille."],
    ["Religieux", "Pas de porc, viande halal ou casher, jeûnes, vendredi sans viande pour certains chrétiens."],
    ["Économique", "Le budget disponible."],
    ["Social", "Repas en famille, entre collègues, sur le pouce."],
    ["Éthique, environnemental", "Végétarisme, produits bio, locaux."],
    ["Plaisir", "Saveurs, présentation, température, ambiance."]] } },
  { h: "Les régimes sans viande", t: { c: ["Régime", "Ce qui est exclu"], r: [
    ["Flexitarien", "Rien, mais peu de viande."],
    ["Végétarien", "Viande et poisson."],
    ["Végétalien (vegan pour l'alimentation)", "Tout produit animal : viande, poisson, œufs, lait, miel, gélatine."]] } },
  { ex: "Pour un plat végétalien, tu remplaces la viande par des légumineuses, du tofu, des céréales ou des oléagineux. Attention aux pièges : fond de veau, beurre, crème, gélatine dans un dessert.", tx: "Exemple" },
  { h: "Le rythme des repas", p: "On recommande 3 repas par jour à heures régulières (plus un goûter pour les enfants et les ados), sans sauter le petit déjeuner. Un petit déjeuner équilibré : un produit céréalier, un produit laitier, un fruit, une boisson. Il apporte environ un quart de l'énergie de la journée." },
  { h: "Les tendances actuelles", l: ["Snacking, vente à emporter et livraison.", "Produits bio, locaux, de saison.", "Plats végétariens, sans gluten.", "Envie de transparence : origine des produits, fait maison."] },
  { h: "Adapter l'offre", l: ["Menus de remplacement (sans porc, végétarien).", "Un menu végétarien par semaine, obligatoire en restauration scolaire.", "Information claire sur la composition et les allergènes.", "Soigner le cadre du repas : en collectivité, il influence ce que les convives mangent."] },
  { a: "Culture, religion, budget, convictions, plaisir. Végétarien : ni viande ni poisson ; végétalien : aucun produit animal. On adapte l'offre et on informe." }
]},
{ id: "s-conserver", seance: "CAP 2 · Séance 6 · Fiche 16", titre: "Conserver les aliments",
  intro: "Conserver un aliment, c'est empêcher les microbes de l'abîmer. On peut les tuer par la chaleur, les endormir par le froid, ou leur retirer ce dont ils ont besoin : l'eau, l'air, un milieu peu acide.",
  blocs: [
  { o: ["Classer les procédés de conservation selon leur principe.", "Distinguer pasteurisation et stérilisation, congélation et surgélation.", "Reconnaître une conserve dangereuse."] },
  { h: "Par la chaleur", t: { c: ["Procédé", "Température", "Conservation", "Exemples"], r: [
    ["Pasteurisation", "Moins de 100 °C.", "Au froid, quelques jours à quelques semaines (DLC).", "Lait pasteurisé, ovoproduits, plats sous vide de 5e gamme."],
    ["Stérilisation (appertisation)", "Plus de 100 °C, en boîte fermée.", "Température ambiante, plusieurs années (DDM).", "Conserves, petits pois en boîte."]] } },
  { h: "Par le froid", t: { c: ["Procédé", "Principe", "Exemples"], r: [
    ["Réfrigération", "0 à + 4 °C : ralentit les microbes.", "Produits frais."],
    ["Congélation", "Refroidissement lent : gros cristaux de glace qui abîment les cellules (le produit rend de l'eau à la décongélation).", "Congélateur de cuisine."],
    ["Surgélation", "Refroidissement très rapide jusqu'à − 18 °C à cœur : petits cristaux, meilleure qualité.", "Légumes et poissons surgelés."]] }, p2: "Avant de surgeler des légumes, on les blanchit : quelques minutes dans l'eau bouillante, rafraîchis vite, égouttés. Ils gardent leur couleur et leur qualité." },
  { h: "En retirant l'eau disponible", l: ["Salage : jambon, morue.", "Sucrage : confitures, fruits confits.", "Séchage : fruits secs, pâtes, légumes secs.", "Fumage : saumon fumé (à froid, après salage), jambon, saucisses (à chaud). Le produit fumé se garde souvent au froid.", "Lyophilisation : congélation puis retrait de l'eau sous vide (café soluble, fruits pour la pâtisserie)."] },
  { h: "En rendant le milieu acide ou sans air", l: ["Vinaigre : cornichons, pickles.", "Fermentation lactique : choucroute, yaourt.", "Sous vide : on retire l'air.", "Atmosphère modifiée : salades de 4e gamme, viandes en barquette. Une fois ouvert, le produit se garde peu."] },
  { at: "Une boîte de conserve bombée, rouillée ou cabossée se jette sans l'ouvrir : risque de botulisme, une intoxication très grave.", ta: "Danger" },
  { a: "La chaleur tue (pasteurisation, stérilisation), le froid endort (réfrigération, surgélation), le sel, le sucre et le séchage retirent l'eau, l'acide et le vide bloquent les microbes." }
]},
{ id: "s-appareils", seance: "CAP 2 · Séance 8 · Fiches 17 et 18", titre: "Appareils de froid et de chaud",
  intro: "Une chambre froide ne « fabrique » pas du froid : elle retire la chaleur. Un four ne chauffe pas de la même façon qu'une plaque à induction. Comprendre ses appareils aide à mieux les utiliser et à moins les abîmer.",
  blocs: [
  { o: ["Expliquer le fonctionnement d'un appareil de froid.", "Nommer les trois modes de transfert de chaleur.", "Bien utiliser et entretenir les appareils."] },
  { h: "Comment marche un appareil de froid", n: ["Évaporateur (à l'intérieur) : le fluide frigorigène s'évapore et absorbe la chaleur de l'enceinte.", "Compresseur : il comprime le fluide gazeux, qui se réchauffe.", "Condenseur (à l'extérieur, souvent derrière) : le fluide rejette la chaleur et redevient liquide.", "Détendeur : il fait baisser la pression, le fluide repart vers l'évaporateur."] },
  { h: "Bien utiliser le froid", l: ["Ne pas surcharger : l'air doit circuler.", "Ne jamais mettre un plat chaud dans une chambre froide (il réchauffe tout) : on passe par la cellule de refroidissement.", "Fermer les portes.", "Dégivrer l'évaporateur : le givre empêche le froid de passer.", "Nettoyer le condenseur et vérifier les joints.", "Relever les températures chaque jour (matin et soir) et noter les actions en cas d'écart."] },
  { h: "Les trois modes de transfert de chaleur", t: { c: ["Mode", "Principe", "Exemples"], r: [
    ["Conduction", "Par contact direct.", "Plaque, poêle, plancha."],
    ["Convection", "Par un fluide qui circule (air ou liquide).", "Four ventilé, eau de cuisson, friture."],
    ["Rayonnement", "Sans contact, par des rayons.", "Salamandre, gril, braises, lampes du passe."]] } },
  { h: "Quelques appareils de cuisson", t: { c: ["Appareil", "À savoir"], r: [
    ["Four ventilé", "Cuisson plus homogène, sur plusieurs niveaux, à température un peu plus basse qu'en four statique."],
    ["Four mixte", "Air chaud, vapeur ou les deux."],
    ["Plaque à induction", "Chauffe le récipient lui-même (fond magnétique obligatoire), rapide, économe, moins de chaleur dans la cuisine."],
    ["Micro-ondes", "Chauffe vite mais de façon irrégulière : remuer, laisser reposer. Pas de métal."]] } },
  { ex: "Le contrôle du matin indique + 6 °C dans la chambre froide viande au lieu de + 3 °C. Tu préviens le chef, tu notes la température et l'action (produits déplacés dans une autre chambre froide, frigoriste appelé).", tx: "Exemple d'action corrective" },
  { a: "Le froid retire la chaleur : évaporateur, compresseur, condenseur, détendeur. Chaleur : conduction (contact), convection (fluide), rayonnement (rayons)." }
]},
{ id: "s-distribuer", seance: "CAP 2 · Séance 9 · Fiche 19", titre: "Conditionner et distribuer les plats",
  intro: "Entre la cuisson et l'assiette du client, le plat peut attendre, voyager, être refroidi puis réchauffé. Chaque étape doit respecter des températures et une durée, sinon les microbes reprennent le dessus.",
  blocs: [
  { o: ["Distinguer liaison chaude et liaison froide.", "Respecter les températures de distribution.", "Étiqueter un plat préparé à l'avance."] },
  { h: "Liaison chaude et liaison froide", t: { c: ["", "Liaison chaude", "Liaison froide"], r: [
    ["Principe", "Le plat est servi ou transporté chaud juste après la cuisson.", "Le plat est refroidi vite, stocké au froid, puis remis en température avant le service."],
    ["Températures", "Toujours au-dessus de + 63 °C.", "+ 63 → + 10 °C en moins de 2 h, stockage à 0/+ 3 °C, remise à + 63 °C en moins d'1 h."],
    ["Matériel", "Conteneurs isothermes ou chauffants.", "Cellule de refroidissement, armoire de remise en température."]] } },
  { h: "Étiqueter un plat préparé à l'avance", l: ["Nom du plat.", "Date de fabrication.", "Date limite (souvent J+3, fixée par l'établissement).", "Conditions de conservation."] },
  { h: "Distribuer", l: ["Plats chauds à + 63 °C ou plus (bain-marie, armoire chauffante).", "Plats froids à + 3 °C ou moins (vitrine réfrigérée).", "Petites quantités en vitrine, renouvelées au fur et à mesure.", "Températures relevées et notées."] },
  { h: "Le self-service", l: ["Pare-haleine au-dessus des plats.", "Ustensiles de service propres pour chaque plat.", "Plats remplacés régulièrement.", "Sens de circulation clair pour les convives.", "Tables de tri à la sortie : biodéchets, emballages, couverts."] },
  { h: "Les restes", p: "Ce qui a été présenté aux convives est jeté. Pour limiter les pertes, on prépare et on remet en température au fur et à mesure du service, et on pèse les restes pour ajuster les quantités." },
  { h: "Conditionner", p: "Bacs gastronormes inox couverts, barquettes operculées, mise sous vide. La loi limite l'usage des contenants en plastique pour cuire, réchauffer et servir, notamment en restauration scolaire." },
  { a: "Chaud : + 63 °C ou plus. Froid : + 3 °C ou moins. Refroidir en moins de 2 h, remettre en température en moins d'1 h. J'étiquette, je note, je jette ce qui a été présenté." }
]},
{ id: "s-qualite", seance: "CAP 2 · Séance 10 · Fiche 20", titre: "Qualité sanitaire de la production",
  intro: "Le restaurant doit pouvoir prouver, documents à l'appui, que sa production est sûre. C'est le rôle du plan de maîtrise sanitaire, des autocontrôles et de la traçabilité.",
  blocs: [
  { o: ["Citer le contenu du plan de maîtrise sanitaire (PMS).", "Réaliser un autocontrôle et réagir à une non-conformité.", "Expliquer à quoi sert la traçabilité."] },
  { h: "Le plan de maîtrise sanitaire", l: ["Les bonnes pratiques d'hygiène : personnel, nettoyage, lutte contre les nuisibles, eau, températures.", "Le plan HACCP.", "La traçabilité.", "La gestion des non-conformités et des alertes."] },
  { h: "Les autocontrôles", p: "Ce sont les vérifications faites par l'équipe elle-même : températures (réception, stockage, cuisson, refroidissement), nettoyage, état des huiles de friture, prélèvements de surface et analyses de plats par un laboratoire. Tout est noté." },
  { h: "Réagir à une non-conformité", n: ["Constater le problème (ex. chambre froide à + 8 °C).", "Agir tout de suite : trier, déplacer ou détruire les produits.", "Chercher la cause (porte mal fermée, panne).", "Corriger la cause.", "Enregistrer le tout."] },
  { h: "La traçabilité", p: "On garde les étiquettes, les fiches de réception, les numéros de lot et les enregistrements de fabrication. En cas d'alerte, on peut retirer ou rappeler un produit, et en cas de TIAC, retrouver l'aliment en cause." },
  { h: "Durées de vie", p: "Les durées de vie des préparations maison sont fixées par l'établissement (souvent J+3) et justifiées par des analyses. Au-delà, le produit est détruit." },
  { ex: "Le relevé de refroidissement indique qu'un sauté de veau est passé de + 63 °C à + 10 °C en 2 h 30. La limite n'est pas respectée : le plat est jeté, et le chef vérifie la cellule et la taille des bacs (trop remplis, ils refroidissent mal).", tx: "Exemple" },
  { a: "PMS = bonnes pratiques + HACCP + traçabilité + non-conformités. Je contrôle, je note, je corrige et j'enregistre." }
]},
{ id: "s-transformations", seance: "CAP 2 · Séance 11 · Fiches 21 et 22", titre: "Les transformations des aliments",
  intro: "Pourquoi le blanc d'œuf blanchit ? Pourquoi la viande brunit ? Pourquoi la sauce épaissit ? Derrière chaque geste de cuisine, il y a une transformation que l'on peut expliquer, et donc maîtriser.",
  blocs: [
  { o: ["Expliquer la coagulation, l'empesage, la caramélisation et la réaction de Maillard.", "Expliquer ce qu'est une émulsion.", "Citer des fermentations utiles en cuisine."] },
  { h: "Les transformations par la chaleur", t: { c: ["Transformation", "Ce qui se passe", "Exemples"], r: [
    ["Coagulation des protéines", "Les protéines durcissent avec la chaleur : blanc d'œuf vers 62-65 °C, jaune vers 68-70 °C.", "Œuf cuit, viande qui raffermit, crème qui prend."],
    ["Empesage de l'amidon", "Amidon + eau + chaleur : les grains gonflent et la préparation épaissit (vers 60-90 °C).", "Roux, crème pâtissière, sauce liée."],
    ["Caramélisation", "Le sucre fond, brunit et développe des arômes. Trop chauffé, il devient noir et amer.", "Caramel, crème brûlée."],
    ["Réaction de Maillard", "Brunissement entre sucres et protéines à haute température : couleur et arômes.", "Croûte du pain, viande saisie, café torréfié."],
    ["Gélatinisation du collagène", "Le collagène des morceaux durs fond en gélatine dans une cuisson longue et humide.", "Joue braisée, pot-au-feu, fond."]] } },
  { h: "Le brunissement enzymatique", p: "Pommes, poires, bananes, avocats et artichauts noircissent à l'air une fois coupés. On l'évite avec du citron, de l'eau froide, une cuisson rapide ou en les coupant au dernier moment." },
  { h: "Les émulsions", p: "Une émulsion mélange deux liquides qui ne se mélangent pas naturellement (huile et eau). Un émulsifiant (jaune d'œuf, moutarde) les garde unis. Exemples : mayonnaise, vinaigrette, sauce hollandaise, beurre blanc." },
  { h: "Les fermentations", t: { c: ["Fermentation", "Micro-organisme", "Exemples"], r: [
    ["Alcoolique", "Levures.", "Pain, brioche, bière, vin."],
    ["Lactique", "Bactéries lactiques.", "Yaourt, fromages, choucroute, pain au levain."],
    ["Acétique", "Bactéries acétiques.", "Vinaigre."],
    ["Par moisissures nobles", "Moisissures.", "Roquefort, camembert."]] } },
  { ex: "Ta mayonnaise a tranché ? Les gouttes d'huile se sont séparées. Dans un bol propre, mets un jaune d'œuf (ou une cuillère de moutarde) et ajoute la mayonnaise ratée petit à petit en fouettant : l'émulsifiant reprend les gouttes d'huile.", tx: "Exemple : rattraper une émulsion" },
  { a: "Protéines : coagulation. Amidon : empesage. Sucre : caramélisation. Viande saisie : réaction de Maillard. Émulsion : huile + eau + émulsifiant." }
]}
];
