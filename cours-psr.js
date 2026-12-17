// Cours résumés CAP PSR — un onglet par chapitre (23 chapitres, comme les quiz PSR). Rédaction reformulée (17/12/2026).
// Blocs : h (titre), p (paragraphe), l (liste), t ({c: colonnes, r: lignes}), a (encadré « À retenir »)
window.COURS_PSR = [
{ id: "psr-concepts", titre: "Les concepts de restauration", intro: "En CAP PSR, tu travailles dans la restauration rapide, collective ou en cafétéria. Chaque concept a sa façon de servir le client et son organisation.",
  blocs: [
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
  { a: "Hiérarchique = vertical (chef → employé). Fonctionnel = horizontal (collègues de même niveau). L'image de marque dépend de chaque salarié." }] },

{ id: "psr-hygiene-perso", titre: "L'hygiène personnelle", intro: "Tes mains, tes cheveux et ta tenue peuvent transporter des microbes jusqu'aux aliments. L'hygiène du personnel est la première barrière contre les contaminations.",
  blocs: [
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
  { h: "Corps et tenue", l: [
    "Douche chaque jour, cheveux propres et attachés sous la coiffe, ongles courts sans vernis ni faux ongles.",
    "Aucun bijou ni montre : ils retiennent les microbes et peuvent provoquer un accident.",
    "Tenue propre, repassée et réservée au travail : elle te protège et protège les plats.",
    "Plaie aux mains, diarrhée, vomissements : prévenir son responsable avant de travailler."] },
  { a: "La contamination par les mains (manuportée) est la plus fréquente. Le lavage antiseptique des mains reste le geste le plus efficace." }] },

{ id: "psr-risques", titre: "Les risques au travail", intro: "Chutes, coupures, brûlures, produits chimiques, électricité : chaque poste a ses dangers. Les connaître permet de s'en protéger.",
  blocs: [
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
  { a: "Combustible + comburant + énergie = feu. EPC d'abord, EPI ensuite. On débranche toujours avant d'intervenir sur une machine." }] },

{ id: "psr-contraintes", titre: "Les contraintes au travail", intro: "Horaires décalés, coups de feu, gestes répétés, station debout : le métier fatigue le corps et l'esprit. On peut limiter ces contraintes.",
  blocs: [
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
  { a: "Ergonomie = adapter le poste à la personne. Charge près du corps, dos droit, jambes fléchies : la colonne souffre beaucoup moins." }] },

{ id: "psr-microbes", titre: "Le développement microbien", intro: "Les micro-organismes sont partout. Certains sont utiles, d'autres abîment les aliments ou rendent malade. Pour les maîtriser, il faut savoir ce qui les fait se multiplier.",
  blocs: [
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
  { h: "Les spores", p: "Quand les conditions deviennent mauvaises, certaines bactéries (Bacillus, Clostridium) forment une spore. Elle ne se multiplie pas mais résiste à presque tout. Dès que les conditions redeviennent bonnes, elle germe et redevient active." },
  { a: "Chaud : au-dessus de +63 °C. Froid : 0 à +3 °C. Surgelé : −18 °C. Refroidir de +63 à +10 °C en moins de 2 h. Un produit décongelé ne se recongèle jamais." }] },

{ id: "psr-tia", titre: "Les infections d'origine alimentaire", intro: "Un aliment contaminé peut rendre malade plusieurs personnes à la fois. Il faut savoir d'où viennent les contaminations pour les empêcher.",
  blocs: [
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
  { a: "Les 5M servent à analyser une contamination. Une TIAC se déclare. Les parasites se détruisent par une bonne cuisson ou par la congélation." }] },

{ id: "psr-reception", titre: "Réceptionner et stocker", intro: "La réception est le premier contrôle sanitaire. Un produit accepté devient de ta responsabilité.",
  blocs: [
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
  { a: "On contrôle, on refuse si besoin, on déconditionne, on étiquette, on range au bon froid. Le froid ralentit les microbes, il ne les tue pas." }] },

{ id: "psr-reglementation", titre: "La réglementation sanitaire", intro: "Le restaurateur est responsable de la sécurité des aliments qu'il sert. La loi l'oblige à organiser l'hygiène de son établissement.",
  blocs: [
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
  { a: "Circuit des denrées : réception → déconditionnement → stockage → préparation → cuisson → distribution, toujours du sale vers le propre." }] },

{ id: "psr-produits", titre: "Les produits d'entretien", intro: "Un produit bien choisi et bien dosé nettoie sans danger. Mal utilisé, il peut brûler, intoxiquer ou polluer.",
  blocs: [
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
  { a: "Le produit dépend de la salissure et du support. Respecter le dosage : plus de produit ne nettoie pas mieux, il pollue et coûte." }] },

{ id: "psr-nettoyage", titre: "Nettoyage et désinfection", intro: "Propre à l'œil ne veut pas dire sans microbes. Le bionettoyage suit une méthode précise.",
  blocs: [
  { h: "Les règles de base", l: [
    "Du plus propre vers le plus sale, du haut vers le bas.",
    "Ne jamais mettre en contact le propre et le sale.",
    "Ne pas repousser un nettoyage urgent."] },
  { h: "Le TACT", p: "Quatre facteurs font l'efficacité : Temps de contact, Action mécanique (frotter), Chaleur (température) et action chimique (concentration). Si l'un diminue, un autre doit augmenter pour garder le même résultat." },
  { h: "Les méthodes", t: { c: ["Méthode", "Étapes"], r: [
    ["3 temps (produit 2 en 1)", "Appliquer le détergent-désinfectant, laisser agir, rincer."],
    ["5 temps (deux produits)", "Nettoyer, rincer, désinfecter, laisser agir, rincer. Pour un support très sale ou l'entretien de fond."]] } },
  { h: "Organiser et contrôler", l: [
    "Protocole : comment faire. Plan : quoi nettoyer, par secteur. Planning : quand et par qui.",
    "Contrôle visuel, microbiologique (prélèvement de surface) et chimique (aucun résidu de produit).",
    "Couteaux : lavés, désinfectés, rincés, séchés, puis rangés en armoire à UV."] },
  { a: "Bionettoyage = nettoyage + désinfection. TACT : temps, action, chaleur, chimie." }] },

{ id: "psr-materiaux", titre: "Adapter l'entretien aux matériaux", intro: "Chaque matériau a ses faiblesses. Un mauvais produit peut le rayer, le ternir ou le corroder.",
  blocs: [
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
  { a: "Méthode : lister, repérer matériaux et salissures, choisir la technique, réaliser, contrôler, ranger le matériel d'entretien." }] },

{ id: "psr-aliments", titre: "Les groupes d'aliments", intro: "Chaque groupe d'aliments apporte des nutriments différents. Les connaître aide à composer des repas équilibrés.",
  blocs: [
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
  { a: "Le PNNS fixe les repères nutritionnels. Le Nutri-score aide à choisir. Les aliments ultra-transformés sont à limiter." }] },

{ id: "psr-equilibre", titre: "L'alimentation équilibrée", intro: "Manger équilibré, c'est apporter à son corps ce dont il a besoin, sans manque ni excès.",
  blocs: [
  { h: "Les besoins", p: "Ils dépendent de l'âge, du sexe, de la taille, du poids, de l'activité physique et du climat. L'énergie apportée par les repas doit compenser l'énergie dépensée. La ration du jour se répartit en 3 ou 4 repas." },
  { h: "Composer un repas équilibré", l: [
    "Un légume ou une crudité.",
    "Une source de protéines (viande, poisson, œufs ou légumes secs).",
    "Un féculent.",
    "Un produit laitier.",
    "Un fruit, et de l'eau à volonté."] },
  { h: "Équivalences et excès", l: [
    "Équivalence : remplacer un aliment par un autre de même valeur (viande ↔ poisson ou œufs, yaourt ↔ fromage blanc).",
    "Trop de sucre : surpoids, diabète, caries. Trop de sel : hypertension. Trop de graisses : maladies du cœur.",
    "Personnes âgées : risque de dénutrition ; adapter les textures et enrichir les plats.",
    "Le plan alimentaire organise les menus sur plusieurs semaines."] },
  { a: "Manger de tout, varier, limiter le sucre, le sel et le gras, bouger chaque jour." }] },

{ id: "psr-comportements", titre: "Les comportements alimentaires", intro: "Le client choisit avec ses sens, ses habitudes, sa santé et ses convictions. Il faut savoir répondre à chacun.",
  blocs: [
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
  { a: "Allergie = immunitaire et potentiellement grave. Intolérance = digestive. 14 allergènes réglementaires." }] },

{ id: "psr-conservation", titre: "Conserver les aliments", intro: "Conserver, c'est empêcher les microbes de se multiplier, en jouant sur la température, l'eau ou l'air.",
  blocs: [
  { h: "Par le froid et la chaleur", t: { c: ["Technique", "Principe", "Conservation"], r: [
    ["Réfrigération", "Froid positif, ralentit les microbes", "Quelques jours"],
    ["Congélation / surgélation", "−18 °C ; la surgélation descend très vite et garde mieux la qualité", "Plusieurs mois"],
    ["Pasteurisation", "Chauffage modéré (+63 à +88 °C)", "Quelques jours au froid"],
    ["Stérilisation, appertisation", "Plus de +100 °C, dans un emballage étanche", "Plusieurs mois à température ambiante"]] } },
  { h: "Par l'eau ou l'air", l: [
    "Retirer l'eau : séchage, déshydratation, lyophilisation, salage, confisage, fumage.",
    "Retirer l'air : sous vide, ou atmosphère modifiée (gaz à la place de l'oxygène). Toujours au froid."] },
  { h: "Le matériel", l: [
    "Enceinte positive : 0 à +8 °C selon les produits. Enceinte négative : −18 °C ou moins.",
    "Thermostat, ventilation, alarme et relevés de température.",
    "Cellule de refroidissement : de +63 à +10 °C en moins de 2 heures."] },
  { a: "Zone dangereuse : +10 à +63 °C. Le froid ralentit ou bloque, la chaleur détruit." }] },

{ id: "psr-preliminaires", titre: "Les opérations préliminaires", intro: "Peser, laver, éplucher, tailler : ces étapes préparent la production. Elles demandent hygiène et sécurité.",
  blocs: [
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
  { a: "Laver, tremper, rincer. Un bac étiqueté pour chaque produit entamé. Jamais de décongélation à température ambiante." }] },

{ id: "psr-cuisson", titre: "La cuisson des aliments", intro: "Cuire rend les aliments plus sûrs, plus digestes et plus savoureux. Le choix du mode de cuisson et de l'appareil change le résultat.",
  blocs: [
  { h: "Comment la chaleur passe", l: [
    "Conduction : par contact (plancha, poêle, plaque).",
    "Convection : par un liquide ou de l'air en mouvement (eau, four ventilé).",
    "Rayonnement : par ondes (salamandre, grill, micro-ondes)."] },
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
  { a: "Maintien au chaud : bain-marie, table chaude, salamandre, chafing dish, toujours au-dessus de +63 °C." }] },

{ id: "psr-autocontroles", titre: "La qualité sanitaire de la production", intro: "Il ne suffit pas de bien travailler : il faut pouvoir prouver que la production est sûre. C'est le rôle des autocontrôles.",
  blocs: [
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
  { a: "Ce qui n'est pas noté n'est pas prouvé. Plat témoin : 100 g, +3 °C, 5 jours." }] },

{ id: "psr-distribution", titre: "Conditionner et distribuer", intro: "Entre la cuisine et le client, le plat doit garder sa température et sa qualité.",
  blocs: [
  { h: "Les modes de distribution", l: [
    "Libre-service linéaire : plateaux, puis plats froids, puis plats chauds en dernier.",
    "Libre-service en îlots (scramble) : plusieurs points de distribution dans un même espace.",
    "Service au comptoir."] },
  { h: "Les liaisons", t: { c: ["Liaison", "Règle"], r: [
    ["Chaude", "Plus de +63 °C à cœur jusqu'au service."],
    ["Froide réfrigérée", "Refroidir de +63 à +10 °C en moins de 2 h ; garder 0 à +3 °C, 3 jours au plus ; réchauffer de +10 à +63 °C en moins d'1 h."],
    ["Froide surgelée", "Surgeler, stocker au négatif, remettre en température."]] } },
  { h: "Le service", l: [
    "Réassort régulier ; un ustensile de service par plat au buffet.",
    "Vitrine réfrigérée : +10 °C maximum, 2 heures au plus.",
    "Ce qui a été présenté au client ne se ressert pas ; ce qui a été remis en température non plus.",
    "Vente à emporter : emballage adapté, plats chauds préparés en dernier."] },
  { a: "PCEA (plats cuisinés à l'avance) : éviter le plus possible la zone +10 / +63 °C, au refroidissement comme au réchauffage." }] },

{ id: "psr-communiquer", titre: "Communiquer en professionnel", intro: "Une information bien transmise évite des erreurs en cuisine, en caisse et avec le client.",
  blocs: [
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
  { a: "Informations obligatoires pour le client : allergènes et prix. Les autres (conseils, promotions, tri) sont un plus." }] },

{ id: "psr-vente", titre: "Les opérations de vente", intro: "Vendre, c'est présenter l'offre, encaisser juste et garder une trace de chaque opération.",
  blocs: [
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
  { a: "Le bon de commande vient de l'acheteur, le bon de livraison du fournisseur. Les bons d'entrée et de sortie suivent le stock." }] },

{ id: "psr-client", titre: "La relation client", intro: "Le client se souvient de l'accueil autant que du repas. Ton attitude fait partie du produit.",
  blocs: [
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
  { a: "Une réclamation bien traitée peut transformer un client mécontent en client fidèle." }] },

{ id: "psr-environnement", titre: "Respecter l'environnement", intro: "La restauration consomme beaucoup d'eau, d'énergie et produit beaucoup de déchets. Chaque geste compte.",
  blocs: [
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
  { a: "Menus plus durables : produits locaux et de saison, moins de viande, moins d'emballages, produits écolabellisés." }] }
];
