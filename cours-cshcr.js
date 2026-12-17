// Cours résumés CAP CSHCR — culture professionnelle, organisée selon les thèmes du référentiel (C1 à C6). Rédaction originale (17/12/2026).
// Blocs : h (titre), p (paragraphe), l (liste), t ({c: colonnes, r: lignes}), a (encadré « À retenir »)
window.COURS_CSHCR = [
{ id: "cshcr-secteur", titre: "Le secteur HCR", intro: "Hôtels, cafés-brasseries, restaurants : le serveur polyvalent du CAP CSHCR peut travailler dans les trois. Il faut connaître ces établissements et leurs règles.",
  blocs: [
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
  { a: "Étoiles = classement de l'hôtel (Atout France, 5 ans). Labels = démarches qualité en plus. L'environnement touristique proche (sites, événements) se conseille au client." }] },

{ id: "cshcr-entreprise", titre: "L'entreprise et l'équipe", intro: "Savoir qui décide, qui fait quoi et avec qui tu travailles évite les malentendus pendant le service.",
  blocs: [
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
  { h: "Liens dans l'équipe", l: [
    "Hiérarchiques : qui donne les consignes à qui (organigramme vertical).",
    "Fonctionnels : collaboration entre services (salle, cuisine, étages, réception).",
    "L'image de l'entreprise dépend de chacun : tenue, sourire, qualité du service.",
    "Outils de communication : cahier de liaison, notes de service, réunions de briefing, site, réseaux sociaux."] },
  { a: "En CAP, tu es commis : tu aides le chef de rang et tu fais le lien entre la salle et la cuisine." }] },

{ id: "cshcr-produits", titre: "Connaître les produits", intro: "Pour conseiller le client, il faut connaître ce qu'on sert : d'où ça vient, quand c'est de saison, ce qui en fait la qualité.",
  blocs: [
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
  { a: "Connaître les spécialités de ta région permet de conseiller les clients, surtout les touristes." }] },

{ id: "cshcr-approvisionnement", titre: "Approvisionner et stocker", intro: "Au bar, à l'office ou à la lingerie, le serveur reçoit et range des marchandises. Un bon stock évite les ruptures pendant le service.",
  blocs: [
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
  { a: "Circuit court = peu ou pas d'intermédiaires entre producteur et restaurant. Circuit long = grossistes, centrales d'achat." }] },

{ id: "cshcr-hygiene", titre: "Hygiène et sécurité en salle", intro: "Le serveur touche la vaisselle, les verres, le pain, les plats : il est lui aussi responsable de la sécurité alimentaire et de sa propre sécurité.",
  blocs: [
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
  { a: "La marche en avant existe aussi en salle : la vaisselle sale ne croise pas la vaisselle propre." }] },

{ id: "cshcr-locaux", titre: "Les locaux et le matériel", intro: "Une bonne mise en place commence par des locaux bien rangés et un matériel connu.",
  blocs: [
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
  { a: "Le matériel doit être propre, complet et rangé avant le service : on ne cherche rien pendant le coup de feu." }] },

{ id: "cshcr-prestations", titre: "Les prestations", intro: "Le même serveur peut servir un menu, un buffet de petit-déjeuner, un cocktail ou un banquet. Chaque prestation demande une organisation différente.",
  blocs: [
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
  { a: "Avant tout service : lire le planning, la réservation et les fiches pour savoir quoi mettre en place." }] },

{ id: "cshcr-clientele", titre: "Connaître la clientèle", intro: "Un client d'affaires pressé, une famille en vacances, un touriste étranger : chacun attend autre chose.",
  blocs: [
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
  { a: "Repérer le type de client dès l'accueil permet d'adapter le rythme, le ton et les propositions." }] },

{ id: "cshcr-accueil", titre: "Accueillir et réserver", intro: "La première minute donne l'image de tout le repas ou du séjour.",
  blocs: [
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
  { a: "Une réservation mal notée = une table qui manque. On note, on reformule, on confirme." }] },

{ id: "cshcr-vente", titre: "Vendre et conseiller", intro: "Le serveur est aussi un vendeur. Bien conseiller, c'est satisfaire le client et augmenter le ticket moyen.",
  blocs: [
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
  { a: "Vente additionnelle : apéritif, vin conseillé, dessert, café, digestif. Toujours proposer, jamais forcer." }] },

{ id: "cshcr-fidelisation", titre: "Satisfaire et fidéliser", intro: "Un client satisfait revient et en parle. Un client mécontent en parle encore plus.",
  blocs: [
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
  { a: "Une réclamation bien traitée peut créer un client fidèle." }] },

{ id: "cshcr-mise-en-place", titre: "La mise en place", intro: "Une salle prête à l'heure, c'est un service calme. La mise en place suit toujours le même ordre.",
  blocs: [
  { h: "Les étapes en salle", l: [
    "Aérer, nettoyer, aligner tables et chaises.",
    "Napper (molleton puis nappe, plis bien droits).",
    "Dresser le couvert de base : assiette de présentation, couverts, verres, serviette.",
    "Préparer les consoles : couverts de rechange, serviettes, pain, carafes, sel et poivre.",
    "Vérifier l'ambiance."] },
  { h: "Le couvert de base", t: { c: ["Élément", "Place"], r: [
    ["Fourchette", "À gauche de l'assiette, dents vers le haut."],
    ["Couteau", "À droite, tranchant vers l'assiette."],
    ["Cuillère à soupe", "À droite du couteau, si potage."],
    ["Verres", "Au-dessus du couteau : verre à eau puis verre(s) à vin."],
    ["Serviette", "Pliée, sur l'assiette ou à gauche."]] } },
  { h: "Les facteurs d'ambiance", p: "Lumière, musique douce, température agréable, décoration et fleurs, propreté. Ils changent selon le moment (petit-déjeuner, déjeuner d'affaires, dîner)." },
  { h: "Autres mises en place", l: [
    "Buffet : nappage jusqu'au sol, plats en hauteur, ordre logique (entrées, plats, desserts), ustensile de service pour chaque plat.",
    "Brunch, banquet, cocktail : plan de table, matériel compté à l'avance."] },
  { a: "Ordre : propreté → nappage → couverts → verres → consoles → ambiance. Tout est vérifié avant l'ouverture." }] },

{ id: "cshcr-service", titre: "Les techniques de service", intro: "Selon l'établissement, le plat arrive dressé ou il est servi devant le client. Chaque méthode a ses gestes.",
  blocs: [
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
  { a: "Règle simple : on sert l'assiette par la droite, on présente le plat par la gauche, on débarrasse par la droite." }] },

{ id: "cshcr-boissons", titre: "Les boissons", intro: "Le service des boissons est une part importante du chiffre d'affaires, au bar comme en salle.",
  blocs: [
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
  { a: "Champagne frais (6-8 °C), blanc frais (8-12 °C), rouge pas trop chaud (14-18 °C)." }] },

{ id: "cshcr-hebergement", titre: "L'hébergement", intro: "En hôtel, le serveur polyvalent peut aussi préparer les chambres et servir les petits-déjeuners.",
  blocs: [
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
  { h: "Le linge", p: "Il est lavé sur place (lingerie, buanderie) ou par un prestataire extérieur. On compte le linge sale qui part et le propre qui revient." },
  { a: "Le statut de chaque chambre est transmis à la réception : elle ne vend que les chambres libres et vérifiées." }] },

{ id: "cshcr-facturation", titre: "Facturer et encaisser", intro: "La facture termine la prestation. Elle doit être juste, claire et encaissée sans erreur.",
  blocs: [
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
  { a: "Prix TTC = prix HT + TVA. L'alcool est toujours à 20 %." }] },

{ id: "cshcr-environnement", titre: "Environnement et entretien", intro: "Un établissement responsable trie ses déchets, économise l'eau et l'énergie et lutte contre le gaspillage.",
  blocs: [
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
  { a: "Moins de gaspillage = moins de déchets et plus de marge pour l'entreprise." }] },

{ id: "cshcr-emploi", titre: "Emploi et parcours", intro: "Le CAP ouvre la porte du métier. Il faut savoir chercher un emploi et connaître ses droits.",
  blocs: [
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
  { a: "Ponctualité, politesse, tenue impeccable : les règles du savoir-être sont attendues dès le premier jour." }] }
];
