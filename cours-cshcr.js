// Cours de culture professionnelle CAP CSHCR — 18 parties. Rédaction originale, enrichie le 17/12/2026 (objectifs, explications, exemples, pièges).
// Blocs : h (titre), p (paragraphe), l (liste), t ({c: colonnes, r: lignes}), a (encadré « À retenir »)
window.COURS_CSHCR = [
{ id: "cshcr-secteur", titre: "Le secteur HCR", intro: "Hôtels, cafés-brasseries, restaurants : le serveur polyvalent du CAP CSHCR peut travailler dans les trois. Il faut connaître ces établissements et leurs règles.",
  blocs: [
  { o: ["Distinguer les grands types d'établissements du secteur HCR.", "Situer ton futur poste de serveur polyvalent.", "Citer les obligations d'affichage et d'information du client."] },
  { h: "Pour bien comprendre", p: "Le secteur HCR (hôtels, cafés, restaurants) regroupe des établissements très différents : un café de village, une brasserie de gare, un hôtel-restaurant, une cafétéria. Le serveur polyvalent du CAP CSHCR peut y servir au bar, en salle, au petit-déjeuner et préparer les chambres. Plus l'établissement est petit, plus tu touches à tout." },
  { h: "Les types de restauration", t: { c: ["Type", "Exemples"], r: [
    ["Commerciale traditionnelle", "Bistrot, brasserie, restaurant à thème, restaurant gastronomique."],
    ["Commerciale rapide", "Fast-food, sandwicherie, vente à emporter, livraison."],
    ["Collective", "Restaurants scolaires, d'entreprise, hôpitaux, maisons de retraite."],
    ["Café-brasserie", "Boissons toute la journée, petite restauration, service en continu."]] } },
  { h: "L'hébergement", l: [
    "Hôtels, résidences de tourisme, chambres d'hôtes, gîtes, campings.",
    "Les hôtels peuvent être classés de 1 à 5 étoiles par Atout France ; le classement est volontaire et valable 5 ans.",
    "Un hôtel 5 étoiles d'exception peut obtenir la distinction Palace.",
    "Labels possibles : Tourisme & Handicap, Écolabel européen, Maître Restaurateur, Fait maison…"] },
  { h: "Les obligations du restaurateur", l: [
    "Afficher les prix (à l'extérieur et à l'intérieur) et la licence de débit de boissons.",
    "Informer sur les allergènes et sur l'origine des viandes bovines.",
    "Respecter l'hygiène (PMS), la sécurité incendie et l'accessibilité.",
    "Afficher l'interdiction de fumer et la protection des mineurs contre l'alcool."] },
  { ex: "Dans un hôtel-restaurant de 20 chambres, ta journée peut commencer à 7 h au service du petit-déjeuner, continuer à 10 h par les chambres et finir par le service du midi en salle.", tx: "Exemple de journée" },
  { at: "Les prix affichés à l'extérieur sont toujours TTC, service compris. Un client ne peut pas te demander de payer plus que le prix affiché.", ta: "À savoir" },
  { a: "Étoiles = classement de l'hôtel (Atout France, 5 ans). Labels = démarches qualité en plus. L'environnement touristique proche (sites, événements) se conseille au client." }] },

{ id: "cshcr-entreprise", titre: "L'entreprise et l'équipe", intro: "Savoir qui décide, qui fait quoi et avec qui tu travailles évite les malentendus pendant le service.",
  blocs: [
  { o: ["Lire l'organigramme de ton établissement.", "Nommer les postes de la brigade de salle.", "Savoir à qui t'adresser selon la question."] },
  { h: "Pour bien comprendre", p: "Le lien hiérarchique, c'est celui qui te donne des ordres (le maître d'hôtel, le gérant). Le lien fonctionnel, c'est celui qui te conseille sans être ton chef (le sommelier pour les vins, le chef de cuisine pour la composition d'un plat). Connaître ces liens t'évite de demander à la mauvaise personne." },
  { h: "Les formes d'entreprise", l: [
    "Entreprise individuelle ou micro-entreprise : un seul exploitant.",
    "Sociétés (SARL, SAS…) : plusieurs associés, patrimoine de l'entreprise séparé.",
    "Indépendant, franchise ou chaîne intégrée : plus ou moins de liberté dans l'offre et l'image."] },
  { h: "La brigade de salle", t: { c: ["Poste", "Rôle"], r: [
    ["Directeur de restaurant", "Gère l'établissement, le personnel et les résultats."],
    ["Maître d'hôtel", "Accueille, place, prend les commandes, dirige la salle."],
    ["Chef de rang", "Responsable d'un rang de tables : service, conseil, découpes."],
    ["Commis de salle", "Aide le chef de rang, fait la liaison avec l'office et la cuisine, débarrasse."],
    ["Sommelier", "Conseille et sert les vins."],
    ["Barman", "Prépare et sert les boissons au bar."]] } },
  { s: {"type": "arbre", "titre": "La brigade de salle", "niveaux": [["Directeur de restaurant"], [{"t": "Maître d'hôtel"}], [{"t": "Chef de rang", "ton": "dore"}, {"t": "Sommelier", "d": "conseille les vins", "f": true, "ton": "dore"}, {"t": "Barman", "ton": "dore"}], [{"t": "Commis de salle", "ton": "vert"}]], "note": "Cadre en pointillés : le sommelier conseille sans donner d'ordres (lien fonctionnel)."} },
  { h: "Liens dans l'équipe", l: [
    "Hiérarchiques : qui donne les consignes à qui (organigramme vertical).",
    "Fonctionnels : collaboration entre services (salle, cuisine, étages, réception).",
    "L'image de l'entreprise dépend de chacun : tenue, sourire, qualité du service.",
    "Outils de communication : cahier de liaison, notes de service, réunions de briefing, site, réseaux sociaux."] },
  { ex: "Un client demande si le plat du jour contient des noix. Tu ne réponds pas au hasard : tu vas demander au chef de cuisine (lien fonctionnel), puis tu reviens donner la réponse au client.", tx: "Exemple" },
  { at: "Pendant le service, on ne règle pas un désaccord devant les clients. On en parle après, calmement, avec son responsable.", ta: "Le bon réflexe" },
  { a: "En CAP, tu es commis : tu aides le chef de rang et tu fais le lien entre la salle et la cuisine." }] },

{ id: "cshcr-produits", titre: "Connaître les produits", intro: "Pour conseiller le client, il faut connaître ce qu'on sert : d'où ça vient, quand c'est de saison, ce qui en fait la qualité.",
  blocs: [
  { o: ["Présenter un produit au client : origine, saison, mode de production.", "Reconnaître les signes officiels de qualité.", "Lire une étiquette."] },
  { h: "Pour bien comprendre", p: "Le client pose souvent des questions : d'où vient la viande ? le poisson est-il frais ? ce fromage est-il au lait cru ? Le serveur qui sait répondre rassure le client et vend mieux. Il apprend ces informations au briefing, auprès du chef." },
  { h: "Les familles de produits", l: [
    "Viandes, volailles, poissons et fruits de mer, œufs, produits laitiers et fromages.",
    "Fruits et légumes : privilégier la saison et la production locale.",
    "Produits d'épicerie, de boulangerie et de pâtisserie.",
    "Boissons : eaux, softs, boissons chaudes, bières, vins, spiritueux."] },
  { h: "Les signes de qualité", t: { c: ["Signe", "Ce qu'il garantit"], r: [
    ["AOP", "Un produit dont tout se fait dans une zone précise, avec un savoir-faire reconnu."],
    ["IGP", "Un lien avec une région pour au moins une étape de fabrication."],
    ["Label Rouge", "Une qualité supérieure."],
    ["Agriculture biologique", "Une production sans produits chimiques de synthèse."]] } },
  { h: "Traçabilité et étiquetage", p: "L'étiquette donne la dénomination, la liste des ingrédients et des allergènes, la date (DLC ou DDM), le numéro de lot et l'origine. On garde les étiquettes : en cas de problème, on retrouve d'où vient le produit." },
  { ex: "« Notre agneau vient de l'Aveyron, il a le Label Rouge. Il est servi rosé avec des haricots tarbais. » En une phrase, tu donnes l'origine, la qualité et la garniture.", tx: "Exemple de présentation" },
  { at: "Ne dis jamais « c'est fait maison » ou « c'est frais » si tu n'en es pas sûr. Ces mots sont encadrés par la loi.", ta: "Attention" },
  { a: "Connaître les spécialités de ta région permet de conseiller les clients, surtout les touristes." }] },

{ id: "cshcr-approvisionnement", titre: "Approvisionner et stocker", intro: "Au bar, à l'office ou à la lingerie, le serveur reçoit et range des marchandises. Un bon stock évite les ruptures pendant le service.",
  blocs: [
  { o: ["Contrôler une livraison au bar ou à l'office.", "Utiliser les documents d'approvisionnement.", "Ranger en appliquant « premier entré, premier sorti »."] },
  { h: "Pour bien comprendre", p: "Au bar, tu reçois les boissons, le café, les produits du petit-déjeuner. Tu compares le bon de livraison avec la commande, tu vérifies les dates et l'état des produits, puis tu ranges. Le stock bien tenu évite de manquer de jus d'orange en plein petit-déjeuner." },
  { h: "Recevoir une livraison", l: [
    "Comparer le bon de livraison au bon de commande.",
    "Contrôler quantités, état des emballages, dates et températures.",
    "Noter les écarts sur le bon de livraison, refuser si besoin.",
    "Ranger vite : froid d'abord, puis le reste ; premier entré, premier sorti."] },
  { h: "Les documents", t: { c: ["Document", "Qui l'établit ?"], r: [
    ["Bon de commande", "L'établissement (l'acheteur)."],
    ["Bon de livraison", "Le fournisseur, il accompagne la marchandise."],
    ["Facture", "Le fournisseur, pour se faire payer."],
    ["Fiche de stock", "L'établissement : entrées, sorties, stock restant."]] } },
  { h: "Ce qu'on stocke en salle", l: [
    "Boissons (cave du jour, réserve, armoires réfrigérées).",
    "Linge (nappes, serviettes, draps) et produits d'accueil (savons, chocolats…).",
    "Consignes : fûts, caisses et bouteilles consignées à rendre au fournisseur.",
    "Produits d'entretien toujours rangés à part."] },
  { ex: "La livraison annonce 6 caisses d'eau gazeuse. Tu en comptes 5. Tu l'écris sur le bon de livraison (« 1 caisse manquante »), le livreur signe, et tu préviens ton responsable.", tx: "Exemple" },
  { at: "Les bouteilles neuves se rangent derrière les anciennes, dans le réfrigérateur comme sur l'étagère. Sinon, les anciennes finissent périmées.", ta: "Le piège" },
  { a: "Circuit court = peu ou pas d'intermédiaires entre producteur et restaurant. Circuit long = grossistes, centrales d'achat." }] },

{ id: "cshcr-hygiene", titre: "Hygiène et sécurité en salle", intro: "Le serveur touche la vaisselle, les verres, le pain, les plats : il est lui aussi responsable de la sécurité alimentaire et de sa propre sécurité.",
  blocs: [
  { o: ["Appliquer les règles d'hygiène du serveur.", "Servir chaque produit à la bonne température.", "Prévenir les accidents en salle et au bar."] },
  { h: "Pour bien comprendre", p: "Le serveur touche les verres, les couverts, le pain, les assiettes : ses mains passent d'un client à l'autre et de l'argent aux aliments. Il se lave les mains souvent, tient les verres par le pied et les couverts par le manche, et ne touche jamais l'intérieur d'un verre ni le bord d'une assiette." },
  { h: "Hygiène du personnel", l: [
    "Tenue propre et repassée, cheveux attachés, ongles courts, pas de bijoux superflus.",
    "Lavage des mains à la prise de poste, après les toilettes, après avoir débarrassé ou touché de l'argent.",
    "Prendre les verres par la jambe, les couverts par le manche, les assiettes par le bord.",
    "Signaler toute plaie ou maladie à son responsable."] },
  { h: "Températures de service", t: { c: ["Produit", "Température"], r: [
    ["Plats chauds", "Au moins +63 °C"],
    ["Plats froids, desserts frais", "0 à +3 °C"],
    ["Glaces et sorbets", "Environ −18 °C en stock"]] } },
  { h: "Prévenir les accidents", l: [
    "Chutes : sol sec, chaussures antidérapantes, pas de course.",
    "Coupures : verre cassé ramassé avec une pelle, jamais à la main.",
    "Brûlures : assiettes chaudes, cafetière, flambage.",
    "Dos : plateau bien chargé et porté près du corps, charges lourdes à deux ou avec un chariot."] },
  { ex: "Tu viens d'encaisser un client en espèces. Avant de servir le pain à la table suivante, tu te laves les mains ou tu utilises la pince à pain.", tx: "Exemple" },
  { at: "Un verre ébréché se retire tout de suite du service et se jette dans un contenant prévu. Un éclat dans une boisson peut blesser gravement un client.", ta: "Attention" },
  { a: "La marche en avant existe aussi en salle : la vaisselle sale ne croise pas la vaisselle propre." }] },

{ id: "cshcr-locaux", titre: "Les locaux et le matériel", intro: "Une bonne mise en place commence par des locaux bien rangés et un matériel connu.",
  blocs: [
  { o: ["Nommer les locaux du service et leur usage.", "Reconnaître le matériel de salle.", "Entretenir le matériel selon le plan de nettoyage."] },
  { h: "Pour bien comprendre", p: "Chaque local a son rôle : la salle reçoit les clients, l'office stocke la vaisselle et prépare les boissons chaudes, le bar sert les boissons, la cave conserve les vins, la lingerie stocke le linge. Savoir où se trouve chaque chose fait gagner du temps pendant le service." },
  { h: "Les locaux", l: [
    "Côté client : hall, salle, bar, terrasse, chambres, sanitaires.",
    "Côté service : office (stockage et préparation du matériel de salle), cave, lingerie, plonge.",
    "La circulation va de la cuisine vers la salle, et la vaisselle sale revient par un autre chemin si possible."] },
  { h: "Le matériel de salle", t: { c: ["Famille", "Exemples"], r: [
    ["Mobilier", "Tables, chaises, consoles, guéridons, chariots (fromages, desserts, digestifs)."],
    ["Linge", "Molleton, nappes, napperons, serviettes, liteaux."],
    ["Vaisselle et couverts", "Assiettes, couverts de table, de service, à poisson, à entremets."],
    ["Verrerie", "Verres à eau, à vin, flûtes, verres à bière, à cocktail."],
    ["Petit matériel", "Plateaux, ramasse-miettes, seaux à glace, carafes, rafraîchisseurs."]] } },
  { h: "Entretien", l: [
    "Équipements et matériels : selon le plan de nettoyage, avec les bons produits.",
    "Verres essuyés à la vapeur avec un liteau propre, sans traces.",
    "Argenterie et inox brillants, sans traces de doigts."] },
  { ex: "Avant le service, tu vérifies l'office : piles d'assiettes, couverts essuyés, plateaux, carafes, seaux à glace. Pendant le coup de feu, tu n'auras pas le temps de chercher.", tx: "Exemple" },
  { at: "L'argenterie et les verres s'essuient avec un liteau propre et sec, réservé à cet usage. Le liteau qui a nettoyé une table ne touche jamais un verre.", ta: "Attention" },
  { a: "Le matériel doit être propre, complet et rangé avant le service : on ne cherche rien pendant le coup de feu." }] },

{ id: "cshcr-prestations", titre: "Les prestations", intro: "Le même serveur peut servir un menu, un buffet de petit-déjeuner, un cocktail ou un banquet. Chaque prestation demande une organisation différente.",
  blocs: [
  { o: ["Citer les prestations proposées au restaurant, au café et à l'hôtel.", "Lire une fiche de travail.", "S'adapter à la prestation demandée."] },
  { h: "Pour bien comprendre", p: "Une prestation, c'est ce que l'établissement vend : un repas à la carte, un menu, un buffet, un petit-déjeuner, un cocktail, un banquet, une nuit d'hôtel. Chacune a sa mise en place et son déroulement. La fiche de travail dit ce qu'il faut préparer, pour combien de personnes et à quelle heure." },
  { h: "Au restaurant", l: [
    "Carte : choix libre, plats à prix séparés.",
    "Menu : un prix pour un ensemble de plats.",
    "Formule : quelques combinaisons à prix fixe (entrée-plat ou plat-dessert)."] },
  { h: "Au café-brasserie", l: [
    "Boissons chaudes et froides toute la journée.",
    "Petite restauration : sandwichs, croque-monsieur, salades, plat du jour.",
    "Service en terrasse et au comptoir."] },
  { h: "À l'hôtel", l: [
    "Petit-déjeuner en buffet, à table ou en chambre (room-service).",
    "Séminaires : salle équipée, pauses café, déjeuner de travail.",
    "Événements : banquet, buffet, cocktail, mariage."] },
  { h: "Les fiches de travail", l: [
    "Fiche technique : la recette et le dressage d'une boisson ou d'un plat.",
    "Fiche de poste : les tâches d'un poste pendant le service.",
    "Fiche de procédure : comment faire une tâche précise.",
    "Bon d'économat ou d'approvisionnement : ce qu'il faut sortir de la réserve."] },
  { ex: "Banquet de 60 personnes à 12 h 30 : la fiche de travail indique le menu, le plan de table, le matériel (60 couverts, 3 verres par personne) et l'heure de l'apéritif. Tu prépares tout pour 12 h.", tx: "Exemple" },
  { at: "Pour un buffet de petit-déjeuner, les produits frais (yaourts, jambon, beurre) restent au froid jusqu'à leur mise en place et sont remplacés au fur et à mesure.", ta: "Hygiène" },
  { a: "Avant tout service : lire le planning, la réservation et les fiches pour savoir quoi mettre en place." }] },

{ id: "cshcr-clientele", titre: "Connaître la clientèle", intro: "Un client d'affaires pressé, une famille en vacances, un touriste étranger : chacun attend autre chose.",
  blocs: [
  { o: ["Identifier les besoins de différents types de clients.", "Prendre en compte un régime ou une allergie.", "Repérer les tendances de consommation."] },
  { h: "Pour bien comprendre", p: "Le client d'affaires veut être servi vite et recevoir une facture. La famille veut un menu enfant et de la patience. Le touriste a besoin d'explications, parfois en anglais. La personne âgée apprécie le calme et l'attention. Observer le client permet de lui offrir ce qu'il attend." },
  { h: "Les types de clientèle", t: { c: ["Clientèle", "Attentes"], r: [
    ["Affaires", "Rapidité, discrétion, facture précise."],
    ["Famille", "Accueil des enfants, menus adaptés, prix raisonnables."],
    ["Tourisme", "Découverte des spécialités, conseils sur la région, langues étrangères."],
    ["Groupes", "Organisation, menu fixé à l'avance, service rapide."],
    ["Habitués", "Reconnaissance, attentions personnalisées."]] } },
  { h: "Santé et régimes", l: [
    "14 allergènes doivent être signalés : gluten, crustacés, œufs, poissons, arachides, soja, lait, fruits à coque, céleri, moutarde, sésame, sulfites, lupin, mollusques.",
    "Végétarien, végan, sans porc, sans gluten, sans lactose : savoir ce que contient chaque plat.",
    "Face à un client allergique : vérifier la fiche, prévenir la cuisine, ne jamais deviner."] },
  { h: "Les tendances", p: "Produits locaux et de saison, fait maison, plats végétariens, boissons sans alcool élaborées, commande et paiement sur téléphone, vente à emporter et livraison." },
  { ex: "Une famille arrive avec un enfant de 3 ans : tu proposes une chaise haute, tu apportes de l'eau rapidement et tu présentes le menu enfant en premier.", tx: "Exemple" },
  { at: "Une allergie annoncée par le client se transmet par écrit en cuisine, sur le bon de commande. Ne compte jamais sur ta mémoire.", ta: "Attention" },
  { a: "Repérer le type de client dès l'accueil permet d'adapter le rythme, le ton et les propositions." }] },

{ id: "cshcr-accueil", titre: "Accueillir et réserver", intro: "La première minute donne l'image de tout le repas ou du séjour.",
  blocs: [
  { o: ["Accueillir un client en salle et au téléphone.", "Prendre une réservation complète.", "Installer le client à une table adaptée."] },
  { h: "Pour bien comprendre", p: "L'accueil se joue en quelques secondes : regarder le client, sourire, saluer, proposer de le débarrasser de son manteau, l'accompagner à sa table. Au téléphone, on se présente avec le nom de l'établissement et on parle clairement." },
  { h: "Les règles de l'accueil", l: [
    "Saluer dès l'arrivée, sourire, regarder le client.",
    "Vérifier la réservation, débarrasser du manteau, accompagner à la table.",
    "Présenter la carte, proposer l'apéritif ou de l'eau.",
    "Pas de mots familiers ; le vouvoiement est la règle."] },
  { h: "Prendre une réservation", t: { c: ["Information", "Pourquoi"], r: [
    ["Nom et téléphone", "Pouvoir recontacter le client."],
    ["Date, heure, nombre de couverts", "Préparer la table et le personnel."],
    ["Demandes particulières", "Allergies, anniversaire, chaise haute, accessibilité."],
    ["Confirmation", "Répéter les informations au client."]] } },
  { l: [
    "Outils : cahier ou planning de réservation, logiciel, plateforme en ligne, téléphone, mail.",
    "Au téléphone : se présenter (nom de l'établissement, prénom), noter, reformuler, remercier."] },
  { ex: "« Restaurant Le Moulin, bonjour, Léa à l'appareil. » Pour une réservation, tu notes : nom, nombre de personnes, date, heure, numéro de téléphone, demandes particulières (anniversaire, allergie, chaise haute), puis tu répètes tout pour vérifier.", tx: "Exemple au téléphone" },
  { at: "Un client qui attend à l'entrée sans être vu se sent ignoré. Même en plein service, un regard et un « je suis à vous dans un instant » suffisent.", ta: "Le piège" },
  { a: "Une réservation mal notée = une table qui manque. On note, on reformule, on confirme." }] },

{ id: "cshcr-vente", titre: "Vendre et conseiller", intro: "Le serveur est aussi un vendeur. Bien conseiller, c'est satisfaire le client et augmenter le ticket moyen.",
  blocs: [
  { o: ["Suivre les étapes de la vente.", "Conseiller un plat ou une boisson.", "Prendre une commande claire et la transmettre."] },
  { h: "Pour bien comprendre", p: "Vendre, ce n'est pas forcer le client : c'est l'aider à choisir. Tu poses des questions (viande ou poisson ? plutôt léger ?), tu proposes deux ou trois choix, tu décris avec des mots qui donnent envie, et tu proposes l'accompagnement (vin, dessert, café)." },
  { h: "Les étapes de la vente", l: [
    "Prendre contact : accueil, sourire, disponibilité.",
    "Découvrir les besoins : poser des questions ouvertes (« Plutôt viande ou poisson ? »), écouter, observer.",
    "Proposer et argumenter : décrire le plat avec des mots qui donnent envie, en lien avec le besoin du client.",
    "Répondre aux objections calmement.",
    "Conclure : confirmer la commande, proposer une boisson ou un accompagnement (vente additionnelle).",
    "Prendre congé : remercier, demander si tout s'est bien passé, inviter à revenir."] },
  { h: "Les supports de vente", l: [
    "Carte, menu, ardoise, chevalet de table, chariot ou présentoir de desserts.",
    "Supports numériques : site, réseaux sociaux, QR code, borne, écran.",
    "Animations commerciales : suggestion du jour, happy hour, soirée à thème, produit mis en avant."] },
  { h: "Prendre la commande", l: [
    "Bon de commande manuel lisible ou terminal numérique.",
    "Noter la table, le nombre de couverts, les plats, les cuissons, les demandes particulières.",
    "Transmettre tout de suite à la cuisine et au bar."] },
  { ex: "« Ce soir, je vous conseille le filet de bar, cuit sur la peau, avec une purée de céleri. Il se marie très bien avec un verre de blanc sec de Gaillac. » Tu as vendu le plat et la boisson.", tx: "Exemple de vente" },
  { at: "Sur le bon, chaque commande indique le numéro de table, le nombre de couverts, la cuisson des viandes et les allergies. Un bon incomplet fait perdre du temps à toute la brigade.", ta: "Attention" },
  { a: "Vente additionnelle : apéritif, vin conseillé, dessert, café, digestif. Toujours proposer, jamais forcer." }] },

{ id: "cshcr-fidelisation", titre: "Satisfaire et fidéliser", intro: "Un client satisfait revient et en parle. Un client mécontent en parle encore plus.",
  blocs: [
  { o: ["Citer des moyens de fidéliser un client.", "Mesurer la satisfaction.", "Traiter une réclamation calmement."] },
  { h: "Pour bien comprendre", p: "Garder un client coûte moins cher que d'en trouver un nouveau. On fidélise par la qualité constante, l'accueil personnalisé (se souvenir du prénom, de la table préférée), une carte de fidélité, une attention le jour d'un anniversaire." },
  { h: "Fidéliser", l: [
    "Se souvenir des habitudes du client et l'appeler par son nom.",
    "Carte de fidélité, offres aux habitués, newsletter.",
    "Petites attentions : mise en bouche, mignardises, souhaiter un anniversaire."] },
  { h: "Mesurer la satisfaction", l: [
    "Demander au client pendant et après le repas.",
    "Questionnaires, avis en ligne, livre d'or.",
    "Remonter les remarques à son responsable."] },
  { h: "Traiter une réclamation", l: [
    "Écouter sans couper, rester calme et poli.",
    "S'excuser et reformuler le problème.",
    "Proposer une solution (refaire le plat, changer de table…) et prévenir son responsable.",
    "Revenir vérifier que tout va bien ; un geste commercial se décide selon les consignes."] },
  { ex: "Un client se plaint que sa viande est trop cuite. Tu écoutes sans l'interrompre, tu t'excuses, tu proposes de la refaire tout de suite, tu préviens la cuisine et ton responsable. Au moment du café, tu vérifies qu'il est satisfait.", tx: "Exemple de réclamation" },
  { at: "Ne te justifie pas et ne rejette jamais la faute sur la cuisine devant le client. C'est l'établissement entier qui s'excuse.", ta: "Le piège" },
  { a: "Une réclamation bien traitée peut créer un client fidèle." }] },

{ id: "cshcr-mise-en-place", titre: "La mise en place", intro: "Une salle prête à l'heure, c'est un service calme. La mise en place suit toujours le même ordre.",
  blocs: [
  { o: ["Suivre l'ordre logique de la mise en place de la salle.", "Dresser un couvert de base.", "Créer une ambiance agréable."] },
  { h: "Pour bien comprendre", p: "La mise en place suit toujours le même ordre, du plus sale au plus propre : aérer, nettoyer, installer les tables, poser le linge (nappes, napperons), dresser les couverts, les verres, puis les éléments de décor. Ainsi, rien de propre n'est sali par le nettoyage." },
  { h: "Les étapes en salle", l: [
    "Aérer, nettoyer, aligner tables et chaises.",
    "Napper (molleton puis nappe, plis bien droits).",
    "Dresser le couvert de base : assiette de présentation, couverts, verres, serviette.",
    "Préparer les consoles : couverts de rechange, serviettes, pain, carafes, sel et poivre.",
    "Vérifier l'ambiance."] },
  { s: {"type": "frise", "titre": "La mise en place, dans l'ordre", "items": [{"t": "Aérer, nettoyer", "d": "aligner tables et chaises", "ton": "sale"}, {"t": "Napper", "d": "molleton puis nappe", "ton": "dore"}, {"t": "Dresser le couvert", "d": "assiette, couverts, verres, serviette", "ton": "chaud"}, {"t": "Préparer les consoles", "d": "rechanges, pain, carafes", "ton": "froid"}, {"t": "Vérifier l'ambiance", "d": "lumière, musique, température", "ton": "propre"}]} },
  { h: "Le couvert de base", t: { c: ["Élément", "Place"], r: [
    ["Fourchette", "À gauche de l'assiette, dents vers le haut."],
    ["Couteau", "À droite, tranchant vers l'assiette."],
    ["Cuillère à soupe", "À droite du couteau, si potage."],
    ["Verres", "Au-dessus du couteau : verre à eau puis verre(s) à vin."],
    ["Serviette", "Pliée, sur l'assiette ou à gauche."]] } },
  { s: {"type": "couvert", "titre": "Le couvert de base, vu du dessus", "note": "Le tranchant du couteau est tourné vers l'assiette. Les verres sont au-dessus du couteau : l'eau d'abord, puis le vin."} },
  { h: "Les facteurs d'ambiance", p: "Lumière, musique douce, température agréable, décoration et fleurs, propreté. Ils changent selon le moment (petit-déjeuner, déjeuner d'affaires, dîner)." },
  { h: "Autres mises en place", l: [
    "Buffet : nappage jusqu'au sol, plats en hauteur, ordre logique (entrées, plats, desserts), ustensile de service pour chaque plat.",
    "Brunch, banquet, cocktail : plan de table, matériel compté à l'avance."] },
  { ex: "Couvert de base à la carte : assiette de présentation au centre, fourchette à gauche, couteau à droite lame vers l'assiette, verre à eau en haut à droite au-dessus de la pointe du couteau, serviette pliée sur l'assiette.", tx: "Exemple" },
  { at: "Vérifie chaque verre et chaque couvert à la lumière avant de le poser : une trace de doigt se voit tout de suite pour le client.", ta: "Le détail qui compte" },
  { a: "Ordre : propreté → nappage → couverts → verres → consoles → ambiance. Tout est vérifié avant l'ouverture." }] },

{ id: "cshcr-service", titre: "Les techniques de service", intro: "Selon l'établissement, le plat arrive dressé ou il est servi devant le client. Chaque méthode a ses gestes.",
  blocs: [
  { o: ["Distinguer les principaux types de service.", "Appliquer les règles de base du service à table.", "Servir les boissons à la bonne température."] },
  { h: "Pour bien comprendre", p: "Au service à l'assiette, le plat arrive dressé de la cuisine. Au service au plat (à l'anglaise), le serveur sert le client à la table avec une pince ou un couvert de service. Au guéridon, il termine le plat devant le client (découpe, flambage). Le choix dépend du standing et de la vitesse attendue." },
  { h: "Les types de service", t: { c: ["Service", "Comment"], r: [
    ["À l'assiette", "Plat dressé en cuisine, posé par la droite. Le plus courant."],
    ["À l'anglaise", "Le serveur sert le client à la pince, depuis un plat, par la gauche."],
    ["À la française", "Le client se sert lui-même dans le plat présenté par la gauche."],
    ["Au guéridon", "Finition devant le client : découpe, flambage, dressage."],
    ["Au plateau", "Pour le bar et le café."]] } },
  { h: "Les règles du service", l: [
    "Servir les dames d'abord, puis les messieurs, et l'hôte en dernier.",
    "Débarrasser quand tout le monde a terminé, par la droite.",
    "Vider la table avant le dessert : on enlève sel, poivre, pain, et on passe le ramasse-miettes.",
    "Annoncer les plats en les posant ; servir toute la table en même temps."] },
  { h: "Dosages et températures", l: [
    "Respecter les doses : café, apéritifs, verre de vin au verre.",
    "Assiettes chaudes pour les plats chauds, froides pour les plats froids.",
    "Maintien au chaud au-dessus de +63 °C."] },
  { ex: "Service à l'assiette : tu sers par la droite, avec la main droite, en commençant par les dames et les personnes âgées, et l'hôte en dernier. Tu débarrasses aussi par la droite quand tout le monde a terminé.", tx: "Exemple" },
  { at: "On ne débarrasse pas l'assiette d'un client tant que toute la table n'a pas fini, sauf s'il le demande.", ta: "Le piège" },
  { a: "Règle simple : on sert l'assiette par la droite, on présente le plat par la gauche, on débarrasse par la droite." }] },

{ id: "cshcr-boissons", titre: "Les boissons", intro: "Le service des boissons est une part importante du chiffre d'affaires, au bar comme en salle.",
  blocs: [
  { o: ["Classer les boissons en familles.", "Servir un vin à la bonne température.", "Respecter les règles de vente de l'alcool."] },
  { h: "Pour bien comprendre", p: "Chaque boisson a sa température et son verre. Un vin rouge trop chaud paraît lourd et alcoolisé, un blanc trop froid perd ses arômes. Au bar, tu dois aussi connaître les doses : 4 cl pour un alcool fort (whisky, rhum), 12 cl pour un verre de vin, 25 cl pour une bière pression (un « demi »)." },
  { h: "Les familles", l: [
    "Eaux plates et gazeuses, sodas, jus de fruits.",
    "Boissons chaudes : café (expresso, allongé, noisette), thé, infusions, chocolat.",
    "Bières (pression ou bouteille), cidres.",
    "Vins (rouges, blancs, rosés, effervescents), apéritifs, liqueurs, eaux-de-vie.",
    "Cocktails avec ou sans alcool."] },
  { h: "Températures de service des vins", t: { c: ["Vin", "Température"], r: [
    ["Effervescents (champagne, crémant)", "6 à 8 °C"],
    ["Blancs secs, rosés", "8 à 12 °C"],
    ["Rouges légers", "12 à 14 °C"],
    ["Rouges charpentés", "15 à 18 °C"]] } },
  { h: "Les grandes régions viticoles", p: "Bordeaux, Bourgogne, Champagne, Loire, Rhône, Alsace, Languedoc-Roussillon, Sud-Ouest, Provence, Beaujolais, Jura. Chaque région a ses cépages et ses vins typiques : savoir les citer aide à conseiller." },
  { h: "Les règles", l: [
    "Présenter la bouteille au client, ouvrir devant lui, faire goûter à l'hôte.",
    "Servir les dames, puis les messieurs, l'hôte en dernier ; remplir les verres au tiers ou à la moitié.",
    "Alcool : interdit aux moins de 18 ans ; ne pas servir une personne ivre ; affichage obligatoire.",
    "Proposer toujours une boisson sans alcool."] },
  { ex: "Une table commande une bouteille de vin rouge. Tu la présentes à l'hôte étiquette visible, tu l'ouvres devant lui, tu lui sers un fond de verre pour qu'il goûte, puis tu sers les invités et tu finis par l'hôte.", tx: "Exemple de service du vin" },
  { at: "La vente d'alcool est interdite aux mineurs. En cas de doute, demande une pièce d'identité. On ne sert pas non plus une personne visiblement ivre.", ta: "La loi" },
  { a: "Champagne frais (6-8 °C), blanc frais (8-12 °C), rouge pas trop chaud (14-18 °C)." }] },

{ id: "cshcr-hebergement", titre: "L'hébergement", intro: "En hôtel, le serveur polyvalent peut aussi préparer les chambres et servir les petits-déjeuners.",
  blocs: [
  { o: ["Reconnaître l'état d'une chambre (à blanc, en recouche, prête).", "Nettoyer une chambre dans le bon ordre.", "Gérer le linge propre et sale."] },
  { h: "Pour bien comprendre", p: "Une chambre « à blanc » est libérée par un client qui part : on change tout. Une chambre « en recouche » est occupée par un client qui reste : on refait le lit, on nettoie, on remplace ce qui est utilisé, sans toucher à ses affaires. Le planning de la gouvernante indique l'état de chaque chambre." },
  { h: "Les chambres", t: { c: ["Chambre", "Équipement"], r: [
    ["Single", "Un lit pour une personne."],
    ["Double", "Un grand lit pour deux."],
    ["Twin", "Deux lits séparés."],
    ["Familiale, suite", "Plusieurs couchages ou plusieurs pièces."]] } },
  { h: "L'état des chambres", l: [
    "En départ : le client part, nettoyage complet et changement du linge.",
    "En recouche : le client reste, remise en ordre (lit, salle de bain, poubelles).",
    "Libre : prête à vendre.",
    "Hors service : en travaux ou en panne, non louable."] },
  { h: "Nettoyer une chambre", l: [
    "Aérer, débarrasser (poubelles, plateaux), enlever le linge sale.",
    "Faire le lit, dépoussiérer du haut vers le bas.",
    "Salle de bain : sanitaires nettoyés et désinfectés, linge et produits d'accueil remplacés.",
    "Aspirer le sol, vérifier l'ensemble, signaler les pannes et les objets oubliés."] },
  { s: {"type": "frise", "titre": "Nettoyer une chambre", "items": [{"t": "Aérer, débarrasser", "d": "poubelles, plateaux, linge sale", "ton": "sale"}, {"t": "Faire le lit", "ton": "dore"}, {"t": "Dépoussiérer", "d": "du haut vers le bas", "ton": "chaud"}, {"t": "Salle de bain", "d": "nettoyer, désinfecter, réassortir", "ton": "froid"}, {"t": "Aspirer, vérifier", "d": "signaler pannes et objets oubliés", "ton": "propre"}]} },
  { h: "Le linge", p: "Il est lavé sur place (lingerie, buanderie) ou par un prestataire extérieur. On compte le linge sale qui part et le propre qui revient." },
  { ex: "Ordre de nettoyage : aérer, retirer le linge sale et les déchets, faire le lit, dépoussiérer de haut en bas, nettoyer la salle de bains (du plus propre au plus sale, les toilettes en dernier), réapprovisionner, aspirer le sol en reculant vers la porte, vérifier.", tx: "Exemple" },
  { at: "Les lavettes et gants des toilettes ne servent jamais pour le lavabo ou la baignoire. On respecte le code couleur.", ta: "Hygiène" },
  { a: "Le statut de chaque chambre est transmis à la réception : elle ne vend que les chambres libres et vérifiées." }] },

{ id: "cshcr-facturation", titre: "Facturer et encaisser", intro: "La facture termine la prestation. Elle doit être juste, claire et encaissée sans erreur.",
  blocs: [
  { o: ["Établir une note juste.", "Appliquer les taux de TVA.", "Encaisser et rendre la monnaie sans erreur."] },
  { h: "Pour bien comprendre", p: "La facture (ou note) reprend tout ce que le client a consommé, avec les prix TTC. Le caissier vérifie la note avec les bons de commande avant de l'apporter, pour éviter les oublis et les erreurs qui fâchent les clients." },
  { h: "La facture", l: [
    "Date, numéro, nom de l'établissement.",
    "Détail des consommations, prix HT ou TTC, taux et montant de TVA.",
    "On la contrôle avant de la présenter : nombre de couverts, boissons, suppléments."] },
  { h: "Les taux de TVA", t: { c: ["Taux", "S'applique à"], r: [
    ["10 %", "Repas, boissons sans alcool consommés sur place ; vente à emporter pour une consommation immédiate."],
    ["20 %", "Boissons alcoolisées."],
    ["5,5 %", "Produits alimentaires vendus à emporter pour être consommés plus tard (hors alcool)."]] } },
  { h: "Encaisser", l: [
    "Moyens de paiement : carte bancaire, espèces, chèque, paiement mobile, titres-restaurant, chèques-vacances.",
    "Annoncer le montant, compter la monnaie à voix haute.",
    "Cas particuliers : remise, offert de la maison, compte client (débiteur), note partagée.",
    "En fin de service : comptage de caisse et comparaison avec le total du logiciel."] },
  { ex: "Une note de 47,50 € payée avec un billet de 50 € : tu annonces « 50 € », tu poses le billet à côté de la caisse, tu rends 2,50 € en comptant à voix haute à partir de 47,50 (« 48, 50 ») et seulement ensuite tu ranges le billet.", tx: "Exemple de rendu de monnaie" },
  { at: "Ne range jamais le billet du client avant d'avoir rendu la monnaie : en cas de désaccord, tu pourras montrer ce qu'il t'a donné.", ta: "Le piège" },
  { a: "Prix TTC = prix HT + TVA. L'alcool est toujours à 20 %." }] },

{ id: "cshcr-environnement", titre: "Environnement et entretien", intro: "Un établissement responsable trie ses déchets, économise l'eau et l'énergie et lutte contre le gaspillage.",
  blocs: [
  { o: ["Trier les déchets de la salle, du bar et des chambres.", "Proposer des gestes pour économiser l'eau et l'énergie.", "Lutter contre le gaspillage."] },
  { h: "Pour bien comprendre", p: "Un établissement responsable trie ses déchets (verre, carton, biodéchets), économise l'eau et l'énergie, et limite le gaspillage. Ces gestes plaisent aux clients et réduisent les factures." },
  { h: "Les déchets", l: [
    "Trier : verre, cartons, emballages, biodéchets, huiles, capsules.",
    "Rendre les emballages consignés (fûts, caisses).",
    "Proposer un contenant pour emporter les restes du repas."] },
  { h: "Économiser", l: [
    "Eau : lave-verres et lave-vaisselle pleins, fuites signalées.",
    "Énergie : éteindre lumières et appareils inutiles, fermer les portes des armoires froides.",
    "Linge : ne changer les serviettes de toilette en hôtel que si le client le demande."] },
  { h: "L'entretien des locaux", l: [
    "Salle, bar, sanitaires, office, terrasse, couloirs : chacun a son plan de nettoyage.",
    "Toujours du plus propre vers le plus sale, du haut vers le bas.",
    "Produits adaptés, bien dosés, EPI si nécessaire."] },
  { ex: "À l'hôtel, tu proposes aux clients de garder leurs serviettes de bain plusieurs jours (petit carton dans la salle de bains). Au bar, tu ne sers le pain et l'eau que si le client en veut.", tx: "Exemple" },
  { at: "Les bouteilles en verre du bar se trient à part. Les casser dans une poubelle ordinaire peut blesser le personnel d'entretien.", ta: "Attention" },
  { a: "Moins de gaspillage = moins de déchets et plus de marge pour l'entreprise." }] },

{ id: "cshcr-emploi", titre: "Emploi et parcours", intro: "Le CAP ouvre la porte du métier. Il faut savoir chercher un emploi et connaître ses droits.",
  blocs: [
  { o: ["Distinguer les contrats de travail.", "Trouver des offres et préparer une candidature.", "Connaître les possibilités d'évolution."] },
  { h: "Pour bien comprendre", p: "Dans le service, les saisons recrutent beaucoup (été au bord de mer, hiver à la montagne). C'est une bonne façon d'apprendre vite, souvent avec un logement. Ensuite, on peut évoluer vers chef de rang, maître d'hôtel, barman, sommelier ou gouvernante." },
  { h: "Le contrat de travail", l: [
    "CDI (durée indéterminée), CDD (durée déterminée), contrat saisonnier, contrat d'apprentissage.",
    "La convention collective des hôtels, cafés, restaurants fixe les salaires minimum, les horaires, les repos, les avantages en nature (repas).",
    "La fiche de paie détaille le salaire brut, les cotisations et le salaire net."] },
  { h: "Chercher un emploi", l: [
    "France Travail, agences d'intérim, sites d'offres spécialisés, réseau professionnel, candidature spontanée.",
    "CV clair d'une page, lettre de motivation adaptée à l'établissement.",
    "Entretien : tenue soignée, ponctualité, connaître l'établissement, préparer ses questions."] },
  { h: "Évoluer", l: [
    "Après le CAP : mention complémentaire, Brevet professionnel Arts du service et commercialisation, Bac pro.",
    "Formation continue, VAE (faire reconnaître son expérience).",
    "Suivre les tendances du métier : salons, presse professionnelle, réseaux."] },
  { ex: "Après son CAP CSHCR, Inès fait deux saisons dans un hôtel de montagne, puis une mention complémentaire sommellerie. Trois ans plus tard, elle est sommelière dans une brasserie.", tx: "Exemple de parcours" },
  { at: "Les cours détaillés sur les contrats, la paie et la recherche d'emploi sont dans la matière « Gestion appliquée » de cet onglet.", ta: "Pour aller plus loin" },
  { a: "Ponctualité, politesse, tenue impeccable : les règles du savoir-être sont attendues dès le premier jour." }] }
];
