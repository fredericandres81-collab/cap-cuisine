// Cours résumés CAP PSR — un onglet par chapitre (23 chapitres, comme les quiz PSR). Rédaction reformulée (17/12/2026).
// Blocs : h (titre), p (paragraphe), l (liste), t ({c: colonnes, r: lignes}), a (encadré « À retenir »)
window.COURS_PSR = [
{ id: "psr-concepts", titre: "Les concepts de restauration", intro: "En CAP PSR, tu travailles dans la restauration rapide, collective ou en cafétéria. Chaque concept a sa façon de servir le client et son organisation.",
  blocs: [
  { o: ["Distinguer les concepts de restauration où travaille un agent PSR.", "Lire l'organisation d'une entreprise de restauration.", "Expliquer l'image de marque d'une enseigne."] },
  { h: "Pour bien comprendre", p: "En CAP PSR, tu prépares et sers des repas simples, en grande quantité, rapidement : self, cafétéria, restauration rapide, cuisine collective. Tu es à la fois en production (préparations froides, chaudes, assemblage) et en distribution (service, encaissement, relation client)." },
  { h: "Les grands concepts", t: { c: ["Concept", "Ce qui le caractérise"], r: [
    ["Restauration rapide", "Commande au comptoir ou à la borne, menus vite composés, prix modérés, pas de serveur en salle. Sur place ou à emporter."],
    ["Restauration collective", "Repas pris dans une collectivité (école, entreprise, hôpital, maison de retraite). Choix limité, prix modéré, souvent en self."],
    ["Libre-service (cafétéria)", "Le client se sert le long d'une ligne, paie en bout de chaîne et mange sur place."],
    ["Food-court", "Plusieurs enseignes autour d'une salle commune, souvent dans un centre commercial."],
    ["Restauration traditionnelle", "Service à table par des serveurs, plats cuisinés sur place, prix variables."]] } },
  { h: "L'organisation de l'entreprise", l: [
    "L'organigramme montre qui fait quoi et qui dépend de qui.",
    "Lignes verticales : liens hiérarchiques (le chef donne les consignes à l'employé).",
    "Lignes horizontales : liens fonctionnels (deux services de même niveau travaillent ensemble, par exemple la cuisine et la salle).",
    "La fiche de poste décrit tes tâches, tes horaires et ton responsable.",
    "En restauration rapide et collective, on est souvent polyvalent : production, service, caisse, entretien."] },
  { h: "L'image de marque", p: "C'est l'idée que le client se fait de l'entreprise. Ton sourire, ta tenue propre, ton écoute et la présentation des plats la rendent positive. Une tenue sale ou une attitude fermée l'abîment." },
  { ex: "Dans un restaurant d'entreprise de 400 couverts, ta matinée commence par les entrées froides et les desserts. À 11 h 30, tu passes en ligne de self pour servir les plats chauds, puis tu fais la plonge et le nettoyage.", tx: "Exemple de journée" },
  { at: "Dans une chaîne, tout est standardisé : recettes, grammages, présentation. Ce n'est pas une contrainte inutile, c'est ce qui permet au client de retrouver le même produit partout.", ta: "À comprendre" },
  { a: "Hiérarchique = vertical (chef → employé). Fonctionnel = horizontal (collègues de même niveau). L'image de marque dépend de chaque salarié." }] },

{ id: "psr-hygiene-perso", titre: "L'hygiène personnelle", intro: "Tes mains, tes cheveux et ta tenue peuvent transporter des microbes jusqu'aux aliments. L'hygiène du personnel est la première barrière contre les contaminations.",
  blocs: [
  { o: ["Se laver les mains correctement et au bon moment.", "Porter une tenue complète et propre.", "Savoir quoi faire si on est malade ou blessé."] },
  { h: "Pour bien comprendre", p: "Ton corps porte des microbes, même quand tu es en bonne santé. Le staphylocoque doré, par exemple, vit dans le nez et sur les plaies de nombreuses personnes. Il passe dans les aliments par les mains. Le lavage des mains de 30 secondes est le geste le plus important de ta journée." },
  { h: "Les microbes que l'on porte", l: [
    "Flore résidente : vit en permanence sur la peau ; le lavage la réduit.",
    "Flore transitoire : ramassée en touchant l'environnement ; un bon lavage l'élimine.",
    "Flore pathogène : rend malade.",
    "Porteur sain : il héberge un germe dangereux sans être malade. Il est contagieux."] },
  { h: "Le lavage des mains", l: [
    "Lavabo à commande non manuelle (genou, pied ou cellule), savon liquide antiseptique, essuie-mains à usage unique, poubelle à pédale.",
    "Le savon en pain est interdit : il peut lui-même être contaminé.",
    "Le gel hydroalcoolique s'utilise sur mains sèches ; après 4 ou 5 frictions, il faut un vrai lavage.",
    "Les gants ne remplacent pas le lavage : on se lave les mains avant de les enfiler et après les avoir retirés."] },
  { s: {"type": "frise", "vertical": true, "titre": "Le lavage des mains, étape par étape", "items": [{"t": "Mouiller", "d": "mains et poignets", "ton": "froid"}, {"t": "Savonner", "d": "savon liquide", "ton": "froid"}, {"t": "Frotter 30 secondes", "d": "paumes, dos, entre les doigts, ongles, pouces, poignets", "ton": "chaud"}, {"t": "Rincer", "ton": "froid"}, {"t": "Sécher", "d": "essuie-mains à usage unique", "ton": "propre"}, {"t": "Fermer le robinet sans les mains", "d": "genou, pied ou automatique", "ton": "propre"}]} },
  { h: "Corps et tenue", l: [
    "Douche chaque jour, cheveux propres et attachés sous la coiffe, ongles courts sans vernis ni faux ongles.",
    "Aucun bijou ni montre : ils retiennent les microbes et peuvent provoquer un accident.",
    "Tenue propre, repassée et réservée au travail : elle te protège et protège les plats.",
    "Plaie aux mains, diarrhée, vomissements : prévenir son responsable avant de travailler."] },
  { ex: "Tu sors les poubelles, puis tu reviens monter des sandwichs. Avant de toucher le pain, tu te laves les mains : mouiller, savonner, frotter 30 secondes, rincer, sécher au papier, fermer le robinet sans les mains.", tx: "Exemple" },
  { at: "Les gants ne protègent l'aliment que s'ils sont changés souvent. Des gants qui ont touché la poubelle, puis le jambon, sont aussi sales que des mains non lavées.", ta: "Le piège des gants" },
  { a: "La contamination par les mains (manuportée) est la plus fréquente. Le lavage antiseptique des mains reste le geste le plus efficace." }] },

{ id: "psr-risques", titre: "Les risques au travail", intro: "Chutes, coupures, brûlures, produits chimiques, électricité : chaque poste a ses dangers. Les connaître permet de s'en protéger.",
  blocs: [
  { o: ["Repérer les risques à son poste.", "Utiliser les équipements de protection.", "Réagir face à un départ de feu ou un accident."] },
  { h: "Pour bien comprendre", p: "Un danger (une trancheuse, une friteuse) devient un risque quand tu t'en approches sans protection. La prévention, c'est réduire ce risque : carter de protection, gants anti-coupure, attendre que l'huile refroidisse, sol sec." },
  { h: "Les principaux risques", t: { c: ["Risque", "Causes fréquentes"], r: [
    ["Chute", "Sol mouillé ou gras, couloir encombré ou mal éclairé, précipitation."],
    ["Coupure", "Lame mal utilisée ou émoussée, couteau laissé dans la plonge, nettoyage d'une trancheuse."],
    ["Brûlure", "Friteuse, four, plaques, liquides bouillants, vapeur."],
    ["Produits chimiques", "Avalés, respirés ou au contact de la peau et des yeux : intoxication, allergie, brûlure."],
    ["Électricité", "Électrisation (le courant traverse le corps) ou électrocution (décès). L'humidité aggrave le risque."]] } },
  { h: "Le triangle du feu", p: "Il faut trois éléments pour un feu : un combustible (huile, bois, papier, gaz), un comburant (l'oxygène de l'air) et une énergie d'activation (étincelle, flamme). Supprimer un seul des trois éteint le feu. Un brûleur à gaz mal réglé chauffe mal et dégage du monoxyde de carbone, un gaz mortel." },
  { h: "Se protéger", l: [
    "EPC (protection collective) : protecteurs sur les machines, hotte, signalisation. Ils protègent tout le monde : on les privilégie.",
    "EPI (protection individuelle) : chaussures de sécurité, gants anti-coupure, gants de ménage, lunettes.",
    "Débrancher un appareil avant de le nettoyer.",
    "Disjoncteur différentiel, prise de terre et bouton d'arrêt d'urgence protègent du risque électrique.",
    "Ne jamais mélanger deux produits d'entretien."] },
  { ex: "Un collègue se brûle la main sur une plaque. Tu fais couler de l'eau tempérée sur la brûlure pendant environ 15 minutes, tu retires ses bagues avant que ça gonfle, tu préviens le responsable. Si la brûlure est grande, tu appelles le 15.", tx: "Exemple de premiers gestes" },
  { at: "Sur un feu d'huile, ne jette jamais d'eau : l'huile explose et projette des flammes. Coupe le feu et étouffe avec une couverture anti-feu ou un couvercle.", ta: "Danger" },
  { a: "Combustible + comburant + énergie = feu. EPC d'abord, EPI ensuite. On débranche toujours avant d'intervenir sur une machine." }] },

{ id: "psr-contraintes", titre: "Les contraintes au travail", intro: "Horaires décalés, coups de feu, gestes répétés, station debout : le métier fatigue le corps et l'esprit. On peut limiter ces contraintes.",
  blocs: [
  { o: ["Citer les contraintes du métier.", "Porter une charge sans se blesser.", "Gérer son stress pendant le rush."] },
  { h: "Pour bien comprendre", p: "Gestes répétés (monter 200 sandwichs), station debout, charges (bacs gastronormes pleins), chaleur, rush du midi : le corps et la tête sont sollicités. Bien organiser son poste et adopter les bons gestes évite les douleurs qui s'installent avec les années (les TMS)." },
  { h: "Le stress", p: "Horaires longs et irréguliers, rapidité, clients exigeants : ce sont des risques psychosociaux. Un stress important ou permanent provoque anxiété, troubles du sommeil, du cœur ou de la digestion. Une bonne mise en place, une équipe qui communique, le sommeil et une alimentation correcte aident à le gérer." },
  { h: "Le corps en mouvement", l: [
    "Os et muscles sont reliés par des tendons ; une articulation joint deux os, protégée par du cartilage et tenue par des ligaments.",
    "La colonne vertébrale porte le poids du corps ; les disques entre les vertèbres amortissent les chocs.",
    "TMS (troubles musculo-squelettiques) : douleurs des tendons, muscles et nerfs dues aux gestes répétés, aux charges, à la station debout.",
    "Une mauvaise posture écrase le disque : lombalgie, sciatique."] },
  { h: "Porter une charge sans se blesser", l: [
    "Se placer près de la charge, pieds écartés.",
    "Plier les jambes, garder le dos droit.",
    "Tenir la charge contre le corps, sans tourner le buste.",
    "Utiliser les aides : chariot, diable, transpalette, escabeau stable."] },
  { ex: "Pour sortir un bac de 10 kg du four, tu te places face au four, pieds écartés, tu fléchis les genoux, tu tires le bac vers toi avec des gants thermiques et tu le poses sur un chariot, pas à bout de bras.", tx: "Exemple" },
  { at: "Ne saute pas ton repas ni ta pause pendant le rush : la fatigue augmente les erreurs et les accidents.", ta: "Le piège" },
  { a: "Ergonomie = adapter le poste à la personne. Charge près du corps, dos droit, jambes fléchies : la colonne souffre beaucoup moins." }] },

{ id: "psr-microbes", titre: "Le développement microbien", intro: "Les micro-organismes sont partout. Certains sont utiles, d'autres abîment les aliments ou rendent malade. Pour les maîtriser, il faut savoir ce qui les fait se multiplier.",
  blocs: [
  { o: ["Nommer les familles de micro-organismes.", "Citer les conditions de leur multiplication.", "Expliquer pourquoi on refroidit vite."] },
  { h: "Pour bien comprendre", p: "Une bactérie se divise environ toutes les 20 minutes quand elle a chaud, de l'eau et de la nourriture. En quelques heures, une seule bactérie en donne des millions. La zone dangereuse va de + 10 °C à + 63 °C : c'est là qu'il ne faut pas laisser les aliments." },
  { h: "Qui sont-ils ?", l: [
    "Virus : ne se multiplient que dans une cellule hôte.",
    "Bactéries : une seule cellule sans noyau, qui se divise en deux, jusqu'à toutes les 20 minutes dans de bonnes conditions.",
    "Champignons microscopiques : levures et moisissures.",
    "Flore utile (fromage, yaourt, pain), flore d'altération (pourriture), flore pathogène (maladies)."] },
  { h: "Ce qui les fait se multiplier", t: { c: ["Facteur", "À savoir"], r: [
    ["Nourriture", "Les aliments riches (viande, lait, œufs) sont les plus sensibles."],
    ["Eau disponible (Aw)", "Sécher, saler, sucrer retire de l'eau disponible et freine les microbes."],
    ["pH", "La plupart préfèrent un milieu neutre (pH 7) ; l'acide (vinaigre) conserve."],
    ["Oxygène", "Aérobies (avec), anaérobies (sans), aéro-anaérobies (avec ou sans)."],
    ["Température", "La zone dangereuse va de +10 à +63 °C."],
    ["Temps", "Plus un produit reste longtemps dans de mauvaises conditions, plus les microbes sont nombreux."]] } },
  { s: {"type": "croissance", "titre": "Une bactérie se divise toutes les 20 minutes", "etapes": 10, "note": "En 3 heures dans la zone dangereuse, 1 bactérie en donne 512. Au bout de 7 heures, plus de 2 millions. D'où la règle : ne pas laisser traîner les produits."} },
  { h: "Les spores", p: "Quand les conditions deviennent mauvaises, certaines bactéries (Bacillus, Clostridium) forment une spore. Elle ne se multiplie pas mais résiste à presque tout. Dès que les conditions redeviennent bonnes, elle germe et redevient active." },
  { s: {"type": "thermo", "titre": "Les températures à connaître", "zones": [{"temp": "+ 63 °C et plus", "t": "Maintien au chaud", "d": "Les bactéries ne se multiplient plus.", "ton": "chaud"}, {"temp": "+ 10 à + 63 °C", "t": "Zone dangereuse", "d": "Elles se multiplient vite, surtout vers 37 °C. On la traverse le plus vite possible.", "ton": "sale"}, {"temp": "0 à + 4 °C", "t": "Froid positif", "d": "Elles se multiplient lentement.", "ton": "froid"}, {"temp": "− 18 °C", "t": "Froid négatif", "d": "Elles ne se multiplient plus, mais ne meurent pas.", "ton": "neutre"}]} },
  { ex: "Des pâtes cuites laissées 3 heures sur le plan de travail à 25 °C : les bactéries ont eu le temps de se multiplier des centaines de fois. On refroidit les féculents cuits en cellule, ou on les garde au-dessus de + 63 °C.", tx: "Exemple" },
  { at: "Le réfrigérateur ne tue pas les microbes, il les endort. Un aliment déjà contaminé reste dangereux.", ta: "Le piège du froid" },
  { a: "Chaud : au-dessus de +63 °C. Froid : 0 à +3 °C. Surgelé : −18 °C. Refroidir de +63 à +10 °C en moins de 2 h. Un produit décongelé ne se recongèle jamais." }] },

{ id: "psr-tia", titre: "Les infections d'origine alimentaire", intro: "Un aliment contaminé peut rendre malade plusieurs personnes à la fois. Il faut savoir d'où viennent les contaminations pour les empêcher.",
  blocs: [
  { o: ["Citer les sources de contamination des aliments.", "Définir une TIAC.", "Expliquer pourquoi certaines toxines résistent à la cuisson."] },
  { h: "Pour bien comprendre", p: "Un aliment peut être contaminé par la matière première (œufs, viande crue), par le personnel (mains, toux), par le matériel mal nettoyé, par les locaux ou par les nuisibles. On parle de contamination croisée quand un aliment cru contamine un aliment prêt à manger." },
  { h: "Les contaminants", t: { c: ["Type", "Exemples"], r: [
    ["Physiques", "Verre, cheveu, terre, morceau de plastique."],
    ["Chimiques", "Pesticides, résidus de produits d'entretien, plomb, certaines toxines."],
    ["Biologiques", "Bactéries, virus, parasites (trichine, ténia, Anisakis)."]] } },
  { h: "Comment l'aliment se contamine", l: [
    "Contamination initiale : le produit est déjà contaminé à son arrivée.",
    "En cours de fabrication : manque d'hygiène, procédures non respectées.",
    "Directe : le contaminant tombe sur l'aliment. Croisée : il passe par les mains, un ustensile, l'air.",
    "Les 5M (diagramme en arête de poisson) aident à trouver l'origine : Matière, Main-d'œuvre, Méthode, Matériel, Milieu."] },
  { h: "TIAC et toxines", l: [
    "TIAC : au moins 2 malades avec les mêmes symptômes après le même repas. Elle doit être déclarée.",
    "Bactéries en cause : salmonelles, staphylocoque doré, Escherichia coli, Listeria…",
    "Certaines bactéries fabriquent des toxines : sur l'intestin (entérotoxines) ou sur le système nerveux (neurotoxines).",
    "Les plus fragiles : bébés, femmes enceintes, personnes âgées ou malades."] },
  { ex: "Tu découpes du poulet cru sur une planche, puis tu coupes des tomates pour une salade sur la même planche sans la laver. Les salmonelles du poulet passent sur les tomates, qui ne seront pas cuites : c'est une contamination croisée.", tx: "Exemple" },
  { at: "Certaines bactéries (comme le staphylocoque doré) produisent des toxines qui résistent à la cuisson. Recuire un plat douteux ne le rend pas sûr : on le jette.", ta: "Danger" },
  { a: "Les 5M servent à analyser une contamination. Une TIAC se déclare. Les parasites se détruisent par une bonne cuisson ou par la congélation." }] },

{ id: "psr-reception", titre: "Réceptionner et stocker", intro: "La réception est le premier contrôle sanitaire. Un produit accepté devient de ta responsabilité.",
  blocs: [
  { o: ["Contrôler une livraison.", "Lire et distinguer DLC et DDM.", "Ranger les produits au bon endroit et dans le bon ordre."] },
  { h: "Pour bien comprendre", p: "La DLC (« à consommer jusqu'au ») concerne les produits fragiles : passé la date, on jette. La DDM (« à consommer de préférence avant ») concerne les produits secs ou les conserves : passé la date, le produit peut perdre du goût, mais il n'est pas dangereux s'il est bien conservé." },
  { h: "À la livraison", l: [
    "Comparer la livraison au bon de commande, contrôler quantités, emballages, dates et températures.",
    "Refuser un produit abîmé, trop chaud ou à date dépassée, et l'écrire sur le bon de livraison.",
    "Déconditionner avant de stocker : les cartons transportent saletés et microbes.",
    "Garder les étiquettes : elles assurent la traçabilité (n° de lot, DLC, producteur, marque de salubrité)."] },
  { h: "Lire les dates", t: { c: ["Date", "Signification"], r: [
    ["DLC « à consommer jusqu'au »", "Produits frais périssables. Après la date : danger pour la santé."],
    ["DDM « à consommer de préférence avant »", "Produits qui se gardent longtemps. Après : sans danger, mais moins bons."]] } },
  { h: "Ranger", l: [
    "Épicerie à l'économat ; viandes, poissons, produits laitiers en chambre froide positive ; fruits et légumes dans une chambre à part ; surgelés à −18 °C.",
    "Produits d'entretien toujours dans un local séparé.",
    "Signes de qualité : AOP, IGP, Label Rouge, Agriculture biologique.",
    "Rotation des stocks : premier entré, premier sorti."] },
  { ex: "À la livraison, des yaourts arrivent avec une DLC au lendemain. Tu les refuses ou tu le signales : vous ne pourrez pas tous les servir à temps.", tx: "Exemple" },
  { at: "On range d'abord les surgelés, puis les produits frais, puis l'épicerie : ce qui craint le plus la chaleur passe en premier.", ta: "L'ordre de rangement" },
  { a: "On contrôle, on refuse si besoin, on déconditionne, on étiquette, on range au bon froid. Le froid ralentit les microbes, il ne les tue pas." }] },

{ id: "psr-reglementation", titre: "La réglementation sanitaire", intro: "Le restaurateur est responsable de la sécurité des aliments qu'il sert. La loi l'oblige à organiser l'hygiène de son établissement.",
  blocs: [
  { o: ["Expliquer la marche en avant.", "Citer les outils de la sécurité sanitaire (PMS, HACCP, traçabilité).", "Appliquer les gestes d'hygiène au quotidien."] },
  { h: "Pour bien comprendre", p: "La loi oblige le restaurateur à servir des aliments sûrs. Pour le prouver, il tient un plan de maîtrise sanitaire : bonnes pratiques d'hygiène, analyse des dangers (HACCP), traçabilité et enregistrements. Les fiches que tu remplis chaque jour (températures, nettoyage) en font partie." },
  { h: "La marche en avant", l: [
    "Dans l'espace : les produits vont du sale vers le propre, sans croiser ni revenir en arrière.",
    "Dans le temps : quand les locaux sont partagés, on décale les tâches sales et propres, avec un nettoyage-désinfection entre les deux.",
    "Zones sales : réception, déconditionnement, légumerie, plonge, déchets. Zones propres : préparations froides, dressage, distribution."] },
  { h: "Les outils de la sécurité sanitaire", t: { c: ["Outil", "Rôle"], r: [
    ["PMS (plan de maîtrise sanitaire)", "Toutes les mesures d'hygiène de l'établissement : bonnes pratiques, HACCP, traçabilité, non-conformités."],
    ["HACCP", "Méthode qui repère les dangers et les points critiques à surveiller (températures, durées)."],
    ["GBPH", "Guide de bonnes pratiques d'une profession, pour l'appliquer simplement."]] } },
  { h: "Au quotidien", l: [
    "Une couleur de planche par famille de produits.",
    "Séparer cru et cuit, couvrir, étiqueter ; produits finis en haut, produits bruts en bas.",
    "Relever et noter les températures aux points critiques."] },
  { ex: "Chaque matin, tu relèves la température des chambres froides et tu la notes sur la fiche. Si un contrôleur passe, il pourra voir que le froid est surveillé tous les jours.", tx: "Exemple" },
  { at: "Une fiche remplie « pour faire joli » sans avoir mesuré est une faute grave. Une fiche sert à protéger les clients, pas à faire plaisir au contrôleur.", ta: "Attention" },
  { a: "Circuit des denrées : réception → déconditionnement → stockage → préparation → cuisson → distribution, toujours du sale vers le propre." }] },

{ id: "psr-produits", titre: "Les produits d'entretien", intro: "Un produit bien choisi et bien dosé nettoie sans danger. Mal utilisé, il peut brûler, intoxiquer ou polluer.",
  blocs: [
  { o: ["Choisir le produit adapté à la salissure.", "Lire une étiquette et ses pictogrammes.", "Utiliser un produit sans danger."] },
  { h: "Pour bien comprendre", p: "Chaque salissure a son produit : le détergent enlève les graisses et les restes, le désinfectant tue les microbes, le détartrant enlève le calcaire, le dégraissant attaque les graisses cuites (four, hotte). Le dosage indiqué sur l'étiquette est le bon : plus de produit ne nettoie pas mieux." },
  { h: "Les salissures", l: [
    "Organiques : d'origine animale, végétale ou humaine (graisse, sang, restes).",
    "Minérales : calcaire, tartre, rouille, terre.",
    "Invisibles : les microbes, qui finissent par former un biofilm collé à la surface."] },
  { h: "Choisir le bon produit", t: { c: ["Produit", "Usage"], r: [
    ["Détergent acide", "Détartrer, désincruster (calcaire)."],
    ["Détergent neutre", "Salissures fraîches, usage courant."],
    ["Détergent basique", "Dégraisser, décaper les graisses cuites."],
    ["Désinfectant", "Tuer les microbes (bactéricide, fongicide, virucide) ou bloquer leur multiplication (bactériostatique)."]] } },
  { h: "Sécurité", l: [
    "Lire l'étiquette, la fiche technique et la FDS (fiche de données de sécurité), porter les EPI.",
    "Pictogrammes : corrosif (« je ronge »), inflammable (« je flambe »), toxique (« je tue »), dangereux pour l'environnement (« je pollue »).",
    "Ne jamais mélanger deux produits ; étiqueter tout produit transvasé.",
    "Stockage dans un local fermé et ventilé, loin des aliments, acides et bases séparés.",
    "Sur les surfaces au contact des aliments : produit agréé contact alimentaire, puis rinçage."] },
  { ex: "L'étiquette indique 20 ml de produit pour 1 litre d'eau. Ton seau fait 5 litres : tu mets 5 × 20 = 100 ml de produit.", tx: "Exemple de dosage" },
  { at: "Ne mélange jamais deux produits, surtout l'eau de Javel avec un détartrant (acide) : il se dégage un gaz toxique.", ta: "Danger" },
  { a: "Le produit dépend de la salissure et du support. Respecter le dosage : plus de produit ne nettoie pas mieux, il pollue et coûte." }] },

{ id: "psr-nettoyage", titre: "Nettoyage et désinfection", intro: "Propre à l'œil ne veut pas dire sans microbes. Le bionettoyage suit une méthode précise.",
  blocs: [
  { o: ["Appliquer le TACT (température, action, chimie, temps).", "Suivre les étapes du nettoyage-désinfection.", "Lire et remplir le plan de nettoyage."] },
  { h: "Pour bien comprendre", p: "Le bionettoyage, c'est nettoyer et désinfecter en une méthode. Le TACT rappelle les quatre facteurs qui jouent : la température de l'eau, l'action mécanique (frotter), la chimie (le produit) et le temps de contact. Si l'un baisse, il faut augmenter un autre." },
  { h: "Les règles de base", l: [
    "Du plus propre vers le plus sale, du haut vers le bas.",
    "Ne jamais mettre en contact le propre et le sale.",
    "Ne pas repousser un nettoyage urgent."] },
  { h: "Le TACT", p: "Quatre facteurs font l'efficacité : Temps de contact, Action mécanique (frotter), Chaleur (température) et action chimique (concentration). Si l'un diminue, un autre doit augmenter pour garder le même résultat." },
  { s: {"type": "cartes", "titre": "Le TACT : quatre facteurs qui se compensent", "items": [{"t": "Temps", "d": "Le temps de contact du produit.", "lettre": "T", "ton": "neutre"}, {"t": "Action mécanique", "d": "Frotter, brosser.", "lettre": "A", "ton": "chaud"}, {"t": "Chaleur", "d": "La température de l'eau.", "lettre": "C", "ton": "sale"}, {"t": "Chimie", "d": "Le produit, à la bonne concentration.", "lettre": "T", "ton": "froid"}], "note": "Si l'un diminue, un autre doit augmenter pour garder le même résultat."} },
  { h: "Les méthodes", t: { c: ["Méthode", "Étapes"], r: [
    ["3 temps (produit 2 en 1)", "Appliquer le détergent-désinfectant, laisser agir, rincer."],
    ["5 temps (deux produits)", "Nettoyer, rincer, désinfecter, laisser agir, rincer. Pour un support très sale ou l'entretien de fond."]] } },
  { s: {"type": "frise", "titre": "La méthode en 5 temps", "items": [{"t": "Nettoyer", "d": "détergent", "ton": "chaud"}, {"t": "Rincer", "ton": "froid"}, {"t": "Désinfecter", "ton": "dore"}, {"t": "Laisser agir", "d": "temps de contact", "ton": "neutre"}, {"t": "Rincer", "ton": "propre"}]} },
  { h: "Organiser et contrôler", l: [
    "Protocole : comment faire. Plan : quoi nettoyer, par secteur. Planning : quand et par qui.",
    "Contrôle visuel, microbiologique (prélèvement de surface) et chimique (aucun résidu de produit).",
    "Couteaux : lavés, désinfectés, rincés, séchés, puis rangés en armoire à UV."] },
  { ex: "Pour un plan de travail : tu ranges, tu enlèves les déchets, tu pulvérises le détergent-désinfectant, tu frottes, tu laisses agir le temps indiqué (par exemple 5 minutes), tu rinces si l'étiquette le demande et tu laisses sécher.", tx: "Exemple" },
  { at: "Le nettoyage se fait toujours du plus propre vers le plus sale et du haut vers le bas, pour ne pas resalir ce qui est déjà fait.", ta: "La règle" },
  { a: "Bionettoyage = nettoyage + désinfection. TACT : temps, action, chaleur, chimie." }] },

{ id: "psr-materiaux", titre: "Adapter l'entretien aux matériaux", intro: "Chaque matériau a ses faiblesses. Un mauvais produit peut le rayer, le ternir ou le corroder.",
  blocs: [
  { o: ["Distinguer matériau et matériel.", "Entretenir l'inox et les autres matériaux sans les abîmer.", "Choisir la bonne technique de nettoyage."] },
  { h: "Pour bien comprendre", p: "Le matériel, c'est l'objet (une plaque, une planche). Le matériau, c'est ce dont il est fait (inox, polyéthylène, aluminium, verre). Chaque matériau a ses faiblesses : l'aluminium noircit avec les produits alcalins, l'inox se raye avec une éponge métallique et peut rouiller avec l'eau de Javel mal rincée." },
  { h: "Matériau ou matériel ?", p: "Le matériau est la matière (inox, verre, plastique, céramique, bois). Le matériel est l'objet qui sert à travailler. En cuisine, les matériaux doivent être lisses, inertes, solides et faciles à nettoyer." },
  { h: "L'inox", l: [
    "Le plus utilisé : imperméable, résistant à la chaleur.",
    "Il se raye avec les abrasifs durs et craint l'eau de Javel et les acides forts.",
    "Matériel doux, produit agréé, puis rinçage et séchage pour éviter les traces de calcaire."] },
  { h: "Les techniques", l: [
    "Manuelles : lavage, bionettoyage, récurage, détartrage, dépoussiérage et balayage humides.",
    "Mécaniques : lave-vaisselle, tunnel de lavage, autolaveuse, monobrosse, nettoyeur vapeur.",
    "Plonge manuelle à deux bacs : lavage-désinfection puis rinçage.",
    "Matériel électrique : hors tension avant toute intervention, câbles protégés."] },
  { ex: "Pour un plan de travail en inox, tu utilises une lavette douce et un produit adapté, tu frottes dans le sens du brillant (le « grain » du métal), tu rinces et tu sèches pour éviter les traces de calcaire.", tx: "Exemple" },
  { at: "Pas de paille de fer sur l'inox : les rayures deviennent des nids à microbes, impossibles à nettoyer.", ta: "Le piège" },
  { a: "Méthode : lister, repérer matériaux et salissures, choisir la technique, réaliser, contrôler, ranger le matériel d'entretien." }] },

{ id: "psr-aliments", titre: "Les groupes d'aliments", intro: "Chaque groupe d'aliments apporte des nutriments différents. Les connaître aide à composer des repas équilibrés.",
  blocs: [
  { o: ["Classer les aliments en groupes.", "Dire le rôle des nutriments.", "Citer les gammes de produits et leurs usages."] },
  { h: "Pour bien comprendre", p: "Chaque groupe d'aliments apporte quelque chose de différent : les féculents donnent l'énergie, les viandes, poissons et œufs construisent le corps, les produits laitiers apportent le calcium, les fruits et légumes les vitamines et les fibres. Aucun aliment ne suffit seul." },
  { h: "Les nutriments et leur rôle", t: { c: ["Nutriment", "Où le trouver", "Rôle"], r: [
    ["Protéines", "Viande, poisson, œufs, produits laitiers, légumes secs", "Construire et entretenir le corps."],
    ["Glucides complexes", "Pain, pâtes, riz, pommes de terre", "Énergie durable."],
    ["Glucides simples", "Sucre, produits sucrés, fruits", "Énergie rapide mais courte."],
    ["Lipides", "Huiles, beurre, matières grasses cachées", "Énergie ; préférer les graisses végétales."],
    ["Minéraux et vitamines", "Fruits, légumes, produits laitiers, viande", "Bon fonctionnement du corps (calcium pour les os, fer pour le sang)."],
    ["Fibres", "Fruits, légumes, céréales complètes", "Bonne digestion."],
    ["Eau", "Boissons, aliments", "Régule la température, élimine les déchets."]] } },
  { h: "Les gammes de produits", t: { c: ["Gamme", "Produits"], r: [
    ["1re", "Frais, bruts"], ["2e", "Conserves"], ["3e", "Surgelés"], ["4e", "Crus prêts à l'emploi (salades en sachet)"], ["5e", "Cuits sous vide"], ["6e", "Déshydratés, lyophilisés"]] } },
  { ex: "Dans un sandwich jambon-beurre-crudités, le pain apporte les glucides, le jambon les protéines, le beurre les lipides, les crudités les vitamines et les fibres.", tx: "Exemple" },
  { at: "Les gammes de produits (1re à 5e) n'ont rien à voir avec la qualité : une salade de 4e gamme n'est pas « moins bonne », elle est simplement déjà lavée et coupée. Elle se conserve au froid et se consomme vite après ouverture.", ta: "À comprendre" },
  { a: "Le PNNS fixe les repères nutritionnels. Le Nutri-score aide à choisir. Les aliments ultra-transformés sont à limiter." }] },

{ id: "psr-equilibre", titre: "L'alimentation équilibrée", intro: "Manger équilibré, c'est apporter à son corps ce dont il a besoin, sans manque ni excès.",
  blocs: [
  { o: ["Composer un repas équilibré.", "Utiliser les équivalences entre aliments.", "Repérer les excès à limiter."] },
  { h: "Pour bien comprendre", p: "Un repas équilibré contient une portion de légumes ou de crudités, une protéine, un féculent, un produit laitier, un fruit et de l'eau. Sur la journée, on vise au moins 5 fruits et légumes et 2 à 3 produits laitiers." },
  { h: "Les besoins", p: "Ils dépendent de l'âge, du sexe, de la taille, du poids, de l'activité physique et du climat. L'énergie apportée par les repas doit compenser l'énergie dépensée. La ration du jour se répartit en 3 ou 4 repas." },
  { h: "Composer un repas équilibré", l: [
    "Un légume ou une crudité.",
    "Une source de protéines (viande, poisson, œufs ou légumes secs).",
    "Un féculent.",
    "Un produit laitier.",
    "Un fruit, et de l'eau à volonté."] },
  { s: {"type": "assiette", "titre": "Repère : l'assiette équilibrée", "parts": [{"t": "Légumes", "pct": 50, "ton": "vert"}, {"t": "Féculents", "pct": 25, "ton": "dore"}, {"t": "Protéines", "pct": 25, "ton": "sale"}], "aussi": [{"t": "Un produit laitier", "ton": "froid"}, {"t": "Un fruit", "ton": "chaud"}, {"t": "De l'eau", "ton": "neutre"}], "note": "La moitié de l'assiette en légumes, un quart en féculents, un quart en protéines (viande, poisson, œufs ou légumes secs). Le produit laitier, le fruit et l'eau complètent le repas."} },
  { h: "Équivalences et excès", l: [
    "Équivalence : remplacer un aliment par un autre de même valeur (viande ↔ poisson ou œufs, yaourt ↔ fromage blanc).",
    "Trop de sucre : surpoids, diabète, caries. Trop de sel : hypertension. Trop de graisses : maladies du cœur.",
    "Personnes âgées : risque de dénutrition ; adapter les textures et enrichir les plats.",
    "Le plan alimentaire organise les menus sur plusieurs semaines."] },
  { ex: "Un plateau de self équilibré : salade de lentilles, filet de poisson, haricots verts et riz, fromage blanc, poire, eau. Pour un convive qui ne mange pas de poisson, on remplace par une omelette (même groupe).", tx: "Exemple" },
  { at: "Une boisson sucrée de 33 cl contient environ 35 g de sucre, soit 7 morceaux. Ce n'est pas une boisson de repas.", ta: "À savoir" },
  { a: "Manger de tout, varier, limiter le sucre, le sel et le gras, bouger chaque jour." }] },

{ id: "psr-comportements", titre: "Les comportements alimentaires", intro: "Le client choisit avec ses sens, ses habitudes, sa santé et ses convictions. Il faut savoir répondre à chacun.",
  blocs: [
  { o: ["Expliquer le rôle des cinq sens dans le choix d'un plat.", "Distinguer allergie et intolérance.", "Citer les 14 allergènes et adapter l'offre aux régimes."] },
  { h: "Pour bien comprendre", p: "Le client choisit d'abord avec les yeux (couleurs, présentation), puis l'odorat, le goût, le toucher (texture) et même l'ouïe (le croustillant). Une vitrine bien présentée donne envie ; un plat terne reste dans le bac." },
  { h: "Les cinq sens", l: [
    "Goût : sucré, salé, acide, amer, umami.",
    "Vue : forme, couleur, présentation.",
    "Odorat : les odeurs ouvrent l'appétit.",
    "Toucher : texture, température. Ouïe : croustillant, croquant."] },
  { h: "Allergie ou intolérance ?", t: { c: ["", "Allergie", "Intolérance"], r: [
    ["Ce qui se passe", "Réaction du système immunitaire", "Mauvaise digestion d'un aliment"],
    ["Gravité", "Peut être grave (choc anaphylactique)", "Gênante, surtout digestive"],
    ["Exemples", "Arachide, crustacés, œuf…", "Lactose, gluten"]] } },
  { h: "Les 14 allergènes à déclarer", p: "Gluten, crustacés, œufs, poissons, arachides, soja, lait, fruits à coque, céleri, moutarde, sésame, sulfites, lupin, mollusques. Face à un client allergique : on consulte la liste des allergènes du plat, on prévient la cuisine, on ne répond jamais au hasard." },
  { h: "Les régimes", l: [
    "Végétarien : pas de chair animale, mais œufs et produits laitiers.",
    "Végétalien (vegan) : aucun produit d'origine animale.",
    "Flexitarien : un peu de tout, avec moins de viande.",
    "Méditerranéen : beaucoup de végétaux, huile d'olive, céréales complètes."] },
  { ex: "Un client te demande si le wrap contient du sésame. Tu regardes la fiche produit ou le tableau des allergènes affiché, tu lui réponds précisément. Si tu ne sais pas, tu le dis et tu vas vérifier.", tx: "Exemple" },
  { at: "Une allergie peut provoquer un choc grave avec une simple trace. Une pince qui a touché un produit au sésame ne doit pas servir pour le produit sans sésame.", ta: "Danger" },
  { a: "Allergie = immunitaire et potentiellement grave. Intolérance = digestive. 14 allergènes réglementaires." }] },

{ id: "psr-conservation", titre: "Conserver les aliments", intro: "Conserver, c'est empêcher les microbes de se multiplier, en jouant sur la température, l'eau ou l'air.",
  blocs: [
  { o: ["Classer les modes de conservation.", "Utiliser le matériel de conservation (cellule, sous vide).", "Respecter les températures et les durées."] },
  { h: "Pour bien comprendre", p: "Conserver, c'est empêcher les microbes de se multiplier. On joue sur la température (froid, chaleur), sur l'eau (séchage, sel, sucre) ou sur l'air (sous vide). La cellule de refroidissement fait passer un plat de + 63 °C à + 10 °C en moins de 2 heures." },
  { h: "Par le froid et la chaleur", t: { c: ["Technique", "Principe", "Conservation"], r: [
    ["Réfrigération", "Froid positif, ralentit les microbes", "Quelques jours"],
    ["Congélation / surgélation", "−18 °C ; la surgélation descend très vite et garde mieux la qualité", "Plusieurs mois"],
    ["Pasteurisation", "Chauffage modéré (+63 à +88 °C)", "Quelques jours au froid"],
    ["Stérilisation, appertisation", "Plus de +100 °C, dans un emballage étanche", "Plusieurs mois à température ambiante"]] } },
  { s: {"type": "thermo", "titre": "Conserver : jouer sur la température", "zones": [{"temp": "plus de + 100 °C", "t": "Stérilisation", "d": "En emballage étanche : plusieurs mois à température ambiante.", "ton": "brun"}, {"temp": "+ 63 à + 88 °C", "t": "Pasteurisation", "d": "Chauffage modéré : quelques jours au froid.", "ton": "chaud"}, {"temp": "+ 10 à + 63 °C", "t": "Zone dangereuse", "d": "Les microbes se multiplient : on n'y laisse rien.", "ton": "sale"}, {"temp": "0 à + 8 °C", "t": "Réfrigération", "d": "Ralentit les microbes : quelques jours.", "ton": "froid"}, {"temp": "− 18 °C", "t": "Congélation", "d": "Bloque les microbes : plusieurs mois.", "ton": "neutre"}]} },
  { h: "Par l'eau ou l'air", l: [
    "Retirer l'eau : séchage, déshydratation, lyophilisation, salage, confisage, fumage.",
    "Retirer l'air : sous vide, ou atmosphère modifiée (gaz à la place de l'oxygène). Toujours au froid."] },
  { h: "Le matériel", l: [
    "Enceinte positive : 0 à +8 °C selon les produits. Enceinte négative : −18 °C ou moins.",
    "Thermostat, ventilation, alarme et relevés de température.",
    "Cellule de refroidissement : de +63 à +10 °C en moins de 2 heures."] },
  { ex: "Il reste 3 kg de sauté de porc cuit pour le lendemain. Tu le répartis dans des bacs peu profonds, tu le passes en cellule de refroidissement, puis tu le ranges à 0/+ 3 °C avec une étiquette : nom, date de fabrication, date limite.", tx: "Exemple" },
  { at: "Un produit décongelé ne se recongèle jamais. On le décongèle au réfrigérateur, pas sur le plan de travail.", ta: "La règle" },
  { a: "Zone dangereuse : +10 à +63 °C. Le froid ralentit ou bloque, la chaleur détruit." }] },

{ id: "psr-preliminaires", titre: "Les opérations préliminaires", intro: "Peser, laver, éplucher, tailler : ces étapes préparent la production. Elles demandent hygiène et sécurité.",
  blocs: [
  { o: ["Utiliser le matériel de préparation en sécurité.", "Décontaminer les fruits et légumes.", "Réaliser les tailles de base."] },
  { h: "Pour bien comprendre", p: "Les opérations préliminaires préparent les produits avant la cuisson ou l'assemblage : peser, laver, éplucher, tailler, décongeler. Elles se font en zone dédiée (légumerie) ou, à défaut, à un moment séparé des tâches propres (marche en avant dans le temps)." },
  { h: "Le matériel", l: [
    "Couteau d'office, économe, mandoline (avec protège-main), hachoir, trancheur.",
    "Trancheur : gants anti-coupure, protecteurs en place, débranché avant nettoyage.",
    "Pesée : balance adaptée et un récipient propre par denrée, en suivant la fiche technique."] },
  { h: "Décontaminer les végétaux", l: [
    "Laver à l'eau potable.",
    "Tremper environ 5 minutes dans une solution désinfectante (eau chlorée pour les crudités, eau vinaigrée pour les légumes qui seront cuits).",
    "Rincer abondamment."] },
  { h: "Tailles et protection", t: { c: ["Taille", "Dimension"], r: [["Brunoise", "1 à 2 mm"], ["Macédoine", "3 à 4 mm"], ["Mirepoix", "environ 1 cm"]] } },
  { l: [
    "Contre le noircissement (oxydation) : citron, vinaigre, film au contact ou sous vide.",
    "Conserve : nettoyer le dessus de la boîte et l'ouvre-boîte ; le reste se transvase dans un bac étiqueté.",
    "Surgelés : cuisson directe ou décongélation au réfrigérateur (+3 °C), avec étiquette et nouvelle date."] },
  { ex: "Pour une salade de crudités : tu laves les légumes, tu les épluches, tu les décontamines (trempage dans une eau avec un produit autorisé, puis rinçage) et tu les tailles sur une planche propre, au dernier moment.", tx: "Exemple" },
  { at: "Avec la mandoline ou le coupe-légumes, utilise toujours le poussoir ou le protège-doigts. La dernière tranche est la plus dangereuse.", ta: "Sécurité" },
  { a: "Laver, tremper, rincer. Un bac étiqueté pour chaque produit entamé. Jamais de décongélation à température ambiante." }] },

{ id: "psr-cuisson", titre: "La cuisson des aliments", intro: "Cuire rend les aliments plus sûrs, plus digestes et plus savoureux. Le choix du mode de cuisson et de l'appareil change le résultat.",
  blocs: [
  { o: ["Expliquer comment la chaleur passe dans l'aliment.", "Choisir un mode de cuisson.", "Utiliser les appareils de cuisson en sécurité."] },
  { h: "Pour bien comprendre", p: "La chaleur arrive par contact (plaque, poêle : conduction), par l'air ou l'eau qui circulent (four ventilé, bouillon : convection) ou par des rayons (gril, salamandre : rayonnement). Chaque appareil utilise un ou plusieurs de ces modes." },
  { h: "Comment la chaleur passe", l: [
    "Conduction : par contact (plancha, poêle, plaque).",
    "Convection : par un liquide ou de l'air en mouvement (eau, four ventilé).",
    "Rayonnement : par ondes (salamandre, grill, micro-ondes)."] },
  { s: {"type": "cartes", "titre": "Comment la chaleur arrive jusqu'à l'aliment", "items": [{"t": "Conduction", "d": "Par contact direct avec une surface chaude.", "e": "Plaque, poêle, plancha", "ico": "conduction", "ton": "chaud"}, {"t": "Convection", "d": "Par de l'air ou un liquide chaud qui circule.", "e": "Four ventilé, eau, friture", "ico": "convection", "ton": "sale"}, {"t": "Rayonnement", "d": "Sans contact, par des rayons.", "e": "Salamandre, gril, braises", "ico": "rayonnement", "ton": "dore"}]} },
  { h: "Les modes de cuisson", l: [
    "Départ à froid : pommes de terre, légumes secs, fonds (échanges entre l'aliment et l'eau).",
    "Départ à chaud : légumes verts, pâtes (on garde les nutriments dans l'aliment).",
    "Vapeur : rapide, garde couleur, goût et vitamines ; sous pression, l'eau monte vers +120 °C.",
    "Coloration : réaction de Maillard (viande, pain) et caramélisation (sucre)."] },
  { h: "Les appareils", t: { c: ["Appareil", "À savoir"], r: [
    ["Induction", "Rapide et précise ; casseroles à fond magnétique obligatoires."],
    ["Gaz", "Bon contrôle, mais risque de fuite et de monoxyde de carbone : ventiler et régler les brûleurs."],
    ["Four mixte (polycuiseur)", "Air chaud, vapeur ou les deux."],
    ["Friteuse", "Zone froide où tombent les résidus sans brûler ; ne pas dépasser le point de fumée de l'huile."]] } },
  { ex: "Pour 100 cuisses de poulet, le four mixte est idéal : un peu de vapeur pour garder le moelleux, de l'air chaud pour colorer. Tu vérifies la cuisson à cœur avec la sonde : 75 °C minimum pour la volaille.", tx: "Exemple" },
  { at: "La couleur ne prouve pas qu'une viande est cuite. Seule la sonde le prouve, surtout pour la volaille et la viande hachée.", ta: "Le piège" },
  { a: "Maintien au chaud : bain-marie, table chaude, salamandre, chafing dish, toujours au-dessus de +63 °C." }] },

{ id: "psr-autocontroles", titre: "La qualité sanitaire de la production", intro: "Il ne suffit pas de bien travailler : il faut pouvoir prouver que la production est sûre. C'est le rôle des autocontrôles.",
  blocs: [
  { o: ["Réaliser et noter les autocontrôles.", "Prélever un plat témoin.", "Informer le client sur les allergènes et l'origine des viandes."] },
  { h: "Pour bien comprendre", p: "Les autocontrôles, ce sont les vérifications faites par l'équipe : températures à la réception, au stockage, à la cuisson, au refroidissement, au service ; état des huiles ; nettoyage. On note chaque résultat et ce qu'on a fait si ce n'était pas bon." },
  { h: "Les autocontrôles", l: [
    "Contrôles visuels et relevés de températures notés sur les fiches.",
    "Prélèvements de surface : écouvillon (résultat rapide) ou lame gélosée mise à incuber, puis on compte les colonies.",
    "Analyses par un laboratoire agréé."] },
  { h: "Les plats témoins", l: [
    "Obligatoires en restauration collective, conseillés ailleurs.",
    "Au moins 100 g de chaque préparation, prélevés avec des ustensiles propres en fin de production.",
    "Contenant fermé, étiqueté (produit, date, service), gardé à +3 °C au moins 5 jours.",
    "Ils servent à retrouver la cause en cas de TIAC."] },
  { h: "Informer le client", l: [
    "Allergènes présents dans chaque plat.",
    "Origine des viandes bovines (pays d'élevage et d'abattage).",
    "Prix affichés.",
    "Huile de friture à changer dès que le testeur indique plus de 25 % de composés polaires."] },
  { ex: "Plat témoin : tu prélèves environ 100 g de chaque plat servi, avec des ustensiles propres, dans un sachet ou une boîte fermée, étiqueté (nom du plat, date, service), et tu le gardes 5 jours entre 0 et + 3 °C.", tx: "Exemple" },
  { at: "Si un contrôle n'est pas bon (huile trop dégradée, température trop haute), on agit tout de suite et on l'écrit. Un problème non noté, c'est un problème caché.", ta: "La règle" },
  { a: "Ce qui n'est pas noté n'est pas prouvé. Plat témoin : 100 g, +3 °C, 5 jours." }] },

{ id: "psr-distribution", titre: "Conditionner et distribuer", intro: "Entre la cuisine et le client, le plat doit garder sa température et sa qualité.",
  blocs: [
  { o: ["Distinguer les modes de distribution.", "Respecter les températures de maintien.", "Assurer un service rapide et propre."] },
  { h: "Pour bien comprendre", p: "Le plat chaud se garde au-dessus de + 63 °C (bain-marie, armoire chauffante), le plat froid en dessous de + 3 °C (vitrine réfrigérée). En liaison froide, on remet en température jusqu'à + 63 °C à cœur en moins d'une heure." },
  { h: "Les modes de distribution", l: [
    "Libre-service linéaire : plateaux, puis plats froids, puis plats chauds en dernier.",
    "Libre-service en îlots (scramble) : plusieurs points de distribution dans un même espace.",
    "Service au comptoir."] },
  { h: "Les liaisons", t: { c: ["Liaison", "Règle"], r: [
    ["Chaude", "Plus de +63 °C à cœur jusqu'au service."],
    ["Froide réfrigérée", "Refroidir de +63 à +10 °C en moins de 2 h ; garder 0 à +3 °C, 3 jours au plus ; réchauffer de +10 à +63 °C en moins d'1 h."],
    ["Froide surgelée", "Surgeler, stocker au négatif, remettre en température."]] } },
  { s: {"type": "frise", "titre": "La liaison froide, de la cuisson au service", "items": [{"t": "Cuire", "d": "+ 63 °C et plus à cœur", "ton": "chaud"}, {"t": "Refroidir vite", "d": "de + 63 à + 10 °C en moins de 2 h", "ton": "froid"}, {"t": "Stocker", "d": "0 à + 3 °C, 3 jours au plus", "ton": "froid"}, {"t": "Remettre en température", "d": "+ 63 °C à cœur en moins d'1 h", "ton": "chaud"}, {"t": "Servir", "d": "toujours au-dessus de + 63 °C", "ton": "chaud"}]} },
  { h: "Le service", l: [
    "Réassort régulier ; un ustensile de service par plat au buffet.",
    "Vitrine réfrigérée : +10 °C maximum, 2 heures au plus.",
    "Ce qui a été présenté au client ne se ressert pas ; ce qui a été remis en température non plus.",
    "Vente à emporter : emballage adapté, plats chauds préparés en dernier."] },
  { ex: "Au self, tu ne remplis pas le bac de frites jusqu'au bord à 11 h 30 : tu sers des petites quantités, remplacées au fur et à mesure. Les frites restent croustillantes et les restes sont limités.", tx: "Exemple" },
  { at: "Ce qui a été présenté aux clients ne repart jamais en cuisine pour le lendemain : on le jette.", ta: "La règle" },
  { a: "PCEA (plats cuisinés à l'avance) : éviter le plus possible la zone +10 / +63 °C, au refroidissement comme au réchauffage." }] },

{ id: "psr-communiquer", titre: "Communiquer en professionnel", intro: "Une information bien transmise évite des erreurs en cuisine, en caisse et avec le client.",
  blocs: [
  { o: ["Distinguer communication descendante, ascendante et horizontale.", "Utiliser les écrits professionnels (cahier de liaison, consignes).", "Transmettre une information claire."] },
  { h: "Pour bien comprendre", p: "Une information bien transmise évite des erreurs : un produit en rupture, une allergie, une panne. On parle clairement, on vérifie que l'autre a compris, et on écrit ce qui doit rester (cahier de liaison, fiche de suivi)." },
  { h: "Les directions de la communication", l: [
    "Descendante : du responsable vers toi (consignes, notes de service).",
    "Ascendante : de toi vers le responsable (rendre compte, signaler un problème).",
    "Horizontale : entre collègues, pour organiser le travail commun."] },
  { h: "Les écrits", l: [
    "Note d'information : elle informe. Note de service : elle donne une consigne obligatoire.",
    "Mail : objet clair, bon destinataire, formule de politesse ; on ne tutoie que ceux qu'on tutoie déjà.",
    "Message téléphonique : qui appelle, pour qui, pourquoi, quoi faire, date et heure.",
    "Bon de commande lisible et complet pour la cuisine et la caisse."] },
  { h: "À éviter", p: "Insulter, dénigrer, colporter des rumeurs, divulguer des informations de l'entreprise. Pour bien communiquer : choisir le bon moment, un message clair, une attitude ouverte." },
  { ex: "Il ne reste que 10 parts de lasagnes à 12 h 15. Tu préviens ton responsable (communication ascendante) et tes collègues de caisse (horizontale) pour qu'ils proposent le plat de remplacement.", tx: "Exemple" },
  { at: "Évite le langage familier et les messages vagues (« y a un souci avec le frigo »). Dis précisément : « La vitrine réfrigérée affiche + 7 °C depuis 11 h. »", ta: "Le bon réflexe" },
  { a: "Informations obligatoires pour le client : allergènes et prix. Les autres (conseils, promotions, tri) sont un plus." }] },

{ id: "psr-vente", titre: "Les opérations de vente", intro: "Vendre, c'est présenter l'offre, encaisser juste et garder une trace de chaque opération.",
  blocs: [
  { o: ["Utiliser les supports de vente.", "Calculer un prix TTC.", "Encaisser et rendre la monnaie sans erreur."] },
  { h: "Pour bien comprendre", p: "Le prix affiché au client est toujours TTC. En restauration, la TVA est de 10 % sur place, 5,5 % pour certains produits à emporter non consommés tout de suite, et 20 % pour l'alcool. Prix TTC = prix HT × (1 + taux)." },
  { h: "Les supports de vente", l: [
    "Carte, ardoise, affichage, set de table, chevalet de table (pour mettre en avant un produit ou une formule).",
    "Numérique : borne de commande, QR code, écrans muraux.",
    "Le logiciel de caisse calcule la facture, reconnaît les formules et donne les statistiques de vente."] },
  { h: "Prix et TVA", t: { c: ["Taux", "Pour quoi ?"], r: [
    ["5,5 %", "Produits alimentaires à emporter pour être consommés plus tard."],
    ["10 %", "Repas et boissons sans alcool consommés sur place ou à emporter pour être mangés tout de suite."],
    ["20 %", "Boissons alcoolisées, et aussi confiseries ou produits chocolatés vendus à emporter."]] } },
  { p: "Prix TTC = prix HT + TVA. La facture indique la date, un numéro, le vendeur, le détail des produits, les prix et les taux de TVA." },
  { h: "Encaisser", l: [
    "Annoncer le montant avant d'encaisser.",
    "Moyens de paiement : carte (avec ou sans contact), espèces, chèque (avec pièce d'identité), téléphone, titres-restaurant, chèques-vacances.",
    "Rendre la monnaie en comptant à voix haute ; compter la caisse en fin de service."] },
  { ex: "Un menu à 8,00 € HT sur place : 8,00 × 1,10 = 8,80 € TTC. Le client paie avec un billet de 10 € : tu rends 1,20 € en comptant à partir de 8,80 (« 9, 10 »).", tx: "Exemple de calcul" },
  { at: "Annonce la somme reçue à voix haute (« sur 10 € ») et ne range le billet qu'après avoir rendu la monnaie.", ta: "Le bon réflexe" },
  { a: "Le bon de commande vient de l'acheteur, le bon de livraison du fournisseur. Les bons d'entrée et de sortie suivent le stock." }] },

{ id: "psr-client", titre: "La relation client", intro: "Le client se souvient de l'accueil autant que du repas. Ton attitude fait partie du produit.",
  blocs: [
  { o: ["Accueillir un client avec les bons gestes.", "Conseiller et proposer des ventes additionnelles.", "Gérer un client mécontent."] },
  { h: "Pour bien comprendre", p: "Le client se souvient de ton attitude autant que du produit : regard, sourire, bonjour, rapidité, politesse. Même au comptoir, en plein rush, chaque client doit se sentir pris en compte." },
  { h: "Accueillir", l: [
    "Saluer, sourire, regarder le client.",
    "Vérifier la réservation, accompagner à la table, présenter la carte, proposer de l'eau.",
    "Communication verbale (les mots) et non verbale (posture, gestes, tenue) comptent autant.",
    "Pas de mots familiers ni de jargon de cuisine."] },
  { h: "Conseiller et vendre", l: [
    "Écouter et observer le client pour lui proposer ce qui lui convient.",
    "Connaître la carte, les ingrédients, les allergènes et les accords.",
    "Argumenter avec des mots qui donnent envie ; proposer un dessert ou une boisson (vente additionnelle)."] },
  { h: "Le client mécontent", l: [
    "Écouter calmement, sans couper, et reformuler.",
    "S'excuser et proposer une solution, puis la mettre en œuvre.",
    "Revenir vérifier ; un geste commercial se décide selon les consignes de la maison."] },
  { ex: "« Bonjour, sur place ou à emporter ? … Je vous propose la formule avec la boisson et le dessert, elle vous fait économiser 1,50 €. » C'est une vente additionnelle qui rend service au client.", tx: "Exemple" },
  { at: "Face à un client mécontent : écouter sans couper, reformuler, s'excuser, proposer une solution, appeler le responsable si besoin. Ne jamais hausser le ton.", ta: "La méthode" },
  { a: "Une réclamation bien traitée peut transformer un client mécontent en client fidèle." }] },

{ id: "psr-environnement", titre: "Respecter l'environnement", intro: "La restauration consomme beaucoup d'eau, d'énergie et produit beaucoup de déchets. Chaque geste compte.",
  blocs: [
  { o: ["Lutter contre le gaspillage alimentaire.", "Économiser l'eau et l'énergie.", "Trier les déchets correctement."] },
  { h: "Pour bien comprendre", p: "Le gaspillage vient de la surproduction, des restes dans les assiettes et des produits périmés. On le réduit en produisant au plus juste, en servant au fur et à mesure, en adaptant les portions et en pesant les déchets pour suivre les progrès." },
  { h: "Lutter contre le gaspillage", l: [
    "En France, environ 10 millions de tonnes de nourriture sont perdues ou gaspillées chaque année.",
    "Ajuster les quantités, bien gérer les stocks, proposer un contenant pour les restes.",
    "Vendre moins cher les produits à date proche plutôt que les jeter."] },
  { h: "Économiser eau et énergie", l: [
    "Mitigeurs, réducteurs de débit, fuites réparées vite.",
    "Couvercle sur les casseroles, portes des chambres froides fermées, appareils éteints après usage."] },
  { h: "Gérer les déchets", l: [
    "Trier : biodéchets, emballages, verre, cartons, huiles usagées.",
    "Local à déchets fermé, ventilé, nettoyé ; poubelles à pédale.",
    "Valoriser : recyclage, compost, méthanisation.",
    "Plan de lutte contre les nuisibles obligatoire."] },
  { ex: "Le self pèse ses restes pendant une semaine : 40 kg de pain jeté. Il installe un panier avec du pain coupé en petits morceaux et une affiche « Prenez ce que vous mangerez ». La semaine suivante, le gaspillage de pain est divisé par deux.", tx: "Exemple" },
  { at: "Les biodéchets (restes, épluchures) se trient à part : c'est obligatoire pour les professionnels. L'huile de friture usagée ne part jamais dans l'évier.", ta: "La règle" },
  { a: "Menus plus durables : produits locaux et de saison, moins de viande, moins d'emballages, produits écolabellisés." }] }
];
