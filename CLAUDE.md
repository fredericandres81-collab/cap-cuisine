# Mini-site CAP Cuisine — MFR de Peyregoux

Site statique (HTML/CSS/JS sans dépendance) publié avec GitHub Pages depuis la branche `main`, dossier racine.
Public : apprentis de CAP Cuisine. Langue : français, tutoiement pour les élèves. Le formateur n'est pas développeur :
lui répondre simplement, sans jargon.

## Structure

- `index.html` : accueil seul. Depuis le 17/12/2026, les révisions sont dans `cours.html`, à trois onglets :
  « Cours CAP Cuisine » (13 parties `cours-data.js` + « Fiches de révision » `#revision`), « Cours CAP CSHCR »
  (18 parties de culture professionnelle `cours-cshcr.js`, plan calé sur les thèmes du référentiel C1-C6, + `#cshcr`),
  « Cours CAP PSR » (23 parties `cours-psr.js`, une par chapitre du livre Nathan, reformulées, + `#psr`).
  Ids des parties préfixés `cshcr-` / `psr-`.
  **Depuis le 17/12/2026 (demande : « sois plus explicite, retrouve les cours que j'ai déjà donnés »)**, chaque onglet a
  des matières : le CAP Cuisine suit le séquençage du formateur, un cours par séance comme les quiz :
  `cours-techno.js` (16, ids `t-`), `cours-gestion.js` (15, `g-`), `cours-sciences.js` (18, `s-`), plus les 13 « Bases
  culinaires » (`cours-data.js`). Gestion et sciences sont aussi dans l'onglet CSHCR (ids recopiés avec le préfixe
  `cshcr-` par `cours.js`). Blocs en plus : `o` objectifs, `ex`/`tx` exemple, `at`/`ta` piège, `n` étapes, `p2`.
  Les parties CSHCR et PSR ont reçu objectifs, « Pour bien comprendre », exemple et piège. 103 cours en tout (bon
  « Cours » de l'accueil).
  **Schémas (18/12/2026)** : bloc `s` dessiné par `cours-schemas.js` (aux couleurs MFR, rien d'extérieur), types `frise`,
  `thermo`, `croissance`, `assiette`, `cycle`, `arbre`, `cartes` (pictos ou `lettre`), `couvert`. 33 schémas dans les parties
  où ils aident (marche en avant, températures, HACCP, facture, brigade, cycle du froid, assiette équilibrée…). Les cours Word du formateur n'étaient pas sur son Drive : s'il les dépose, les comparer. Les anciens liens `index.html#revision|cshcr|psr` redirigent vers `cours.html`.
- `quiz.html` + `quiz-app.js` : quiz. **Depuis le 08/12/2026, seuls restent les quiz liés aux séances** (les anciens quiz
  de révision `quizzes-data.js` / `quizzes-rappels.js` ont été supprimés à la demande du formateur), plus :
  - `quizzes-grands.js` : 4 grands quiz de 40 questions sur tout le programme (Gestion appliquée, Sciences appliquées,
    Technologie cuisine, Connaissance des produits), affichés en haut de la page (groupe « Grands quiz · tout le programme ») ;
  - `quizzes-psr.js` : 23 quiz CAP PSR de 15 questions, un par chapitre du livre Nathan « CAP PSR, tome unique »
    (livre du professeur fourni en PDF par le formateur, non stocké dans le dépôt). Questions reformulées, pas de texte copié.
  Tous au format court q / c / b / e / r (window.QUIZZES_SEQ). Tout nouveau quiz ou nouvelle question doit avoir son rappel (r).
- Quiz par séance du séquençage (30/11/2026) : `quizzes-seq-techno.js`, `quizzes-seq-gestion.js`, `quizzes-seq-sciences.js`
  (49 quiz : Technologie cuisine, Gestion appliquée, Sciences appliquées, CAP 1 et CAP 2, titre « Séance N · Fiche N — … »).
  Format court par question : q, c (choix), b (bonne), e (explication), r (rappel de cours, dans le même fichier).
  `quiz-app.js` les fusionne dans l'ordre de chargement des scripts. Séquençages fournis par le formateur (Word).
  Vérifier que la bonne réponse n'est pas trop souvent la plus longue (objectif < 20 %).
- `calories.html` : simple renvoi vers le site séparé « calories » (dépôt `calories`, créé le 07/12/2026 à la demande du
  formateur). La page Calories ne fait plus partie de ce site : ne pas la remettre.
- Fin de quiz : formulaire Tally « Résultats des quiz CAP Cuisine » (id `Kp6BkD`, champs cachés `quiz` et `score`) intégré
  dans `quiz-app.js` : l'élève tape son prénom et son nom, le formateur voit les résultats dans Tally (demandé le 08/12/2026,
  élèves à prévenir, RGPD).
- `fiches.html` + `fiches.js` : fiches techniques, **protégées par un code d'accès** (code de classe donné par le formateur).
  Tout le contenu des fiches est chiffré dans `protege/` (AES-GCM, clé dérivée du code, voir `outils/chiffrer.py`) ;
  le navigateur déchiffre après saisie du code.
- Fichiers EN CLAIR, jamais commités (`.gitignore`) : `fiches-data.js`, `schemas/`, `media/`, `sources/` (fiches Word).
- `outils/convertir_fiches.py` : convertit `sources/` en `fiches-data.js`, `schemas/` (PDF) et `media/` (vidéos).
- `outils/liens_videos.json` : liens vers des vidéos sur Internet, par fiche (id → liste {titre, source, url}),
  fusionnés par le convertisseur. **Consigne du formateur : toujours lui DEMANDER AVANT d'ajouter des liens vidéo.**
  Lui proposer la liste (titre, chaîne, lien) et n'ajouter que les vidéos qu'il valide. Ne jamais en ajouter de
  sa propre initiative, même lors de la mise à jour hebdomadaire. Sources acceptées : **Afpa**, **Chefs en ligne**,
  **Eloy Spinnler**, **La Pâte de Dom** et **TP CUISINE** (chaînes YouTube « Afpa », « Chefsenligne », « Eloy Spinnler » @eloyspinnler et
  « La Pâte de Dom » @lapatededom, pâtisserie, ajoutée le 29/11/2026, et « TP CUISINE » @tpcuisine5071,
  bases de cuisine et pâtisserie, ajoutée le 19/12/2026) en priorité ; vérifier la chaîne de chaque vidéo avant de la proposer.
  Si ces chaînes n'ont rien, le formateur accepte qu'on cherche ailleurs (28/11/2026) : proposer alors des sources
  sérieuses (WebTV hôtellerie-restauration des académies, filières professionnelles…) en précisant la chaîne, et
  n'ajouter que ce qu'il valide.
- Réécriture des fiches du livre : **FAITE (30/11/2026)**, les 191 fiches du livre sont réécrites et leurs schémas redessinés
  (fiches personnelles du formateur non touchées). Pour une nouvelle fiche du livre, faire de même.
  Textes réécrits dans `sources/reecritures/<id>.json` (donc chiffrés avec les sources, jamais en clair dans git) :
  `description`, `remarques`, `notes`, `etapes` [{n, gestes, schema?}], `vigilance`, `types` (couleur de chaque étape,
  lue dans le schéma d'origine avec `python3 -I outils/types_schema.py schemas/<id>.pdf`). Le convertisseur les applique.
  Garder titres d'étapes, termes culinaires, quantités, températures, durées et matériel. Puis redessiner les schémas :
  `node outils/generer_schemas.js <fiches-data.js> sources/reecritures schemas` (police `outils/polices/`, Excalifont, OFL).
- `outils/reecrire_docx.py <sources> <fiches-data.js> <schemas> <sortie>` : applique les réécritures et le code couleur MFR
  aux fiches Word du livre (copies dans <sortie>, avec les nouveaux schémas) pour le PC du formateur. Version du 30/11/2026
  donnée en .zip (la session cloud n'avait pas accès au dossier du PC).
- `outils/compacter_docx.py <dossier>` : met en page les fiches Word comme l'impression du site (colonnes Word : denrées |
  technique, matériel à la fin, texte plus petit, ~2 pages). À lancer sur la sortie de `reecrire_docx.py`. Sur le PC du
  formateur, les fiches sont dans `OneDrive - MFR\Bureau\cours\FT cuisine` (dossier à remplacer).
- `outils/chiffrer.py` : `publier CODE` chiffre ces fichiers dans `protege/` (dont l'archive `sources.tar.gz.enc`) ;
  `extraire CODE` restaure `sources/` depuis l'archive chiffrée. Chiffrement déterministe : un fichier inchangé
  garde exactement le même `.enc` (pas de gonflement du dépôt).

**Le code d'accès n'est écrit nulle part dans le dépôt : le demander au formateur à chaque session.** Ne jamais
l'inscrire dans un fichier, un commit ou un message de commit.

## Mise à jour hebdomadaire des fiches (demande récurrente)

Chaque semaine environ, le formateur ajoute un dossier de semaine (ex. `semaine 30 novembre cap 1`) contenant les
fiches Word des menus, parfois des PDF et une vidéo. Sur son PC, c'est dans
`OneDrive - MFR\Bureau\cours\Fiches techniques CAP Cuisine\fiches techniques données`, qu'une session cloud ne voit pas.
Il dépose une copie du dossier de la semaine sur son Google Drive, dans le dossier
`Fiches techniques CAP Cuisine/fiches techniques données`.

0. **Récupérer d'abord la dernière version de GitHub** (`git pull`) : une autre session a pu publier entre-temps.
   Demander le code d'accès au formateur, puis `python3 -I outils/chiffrer.py extraire CODE` (restaure `sources/`).
1. Trouver le nouveau dossier avec le connecteur Google Drive (`search_files`). Depuis novembre, il est synchronisé
   automatiquement depuis le PC dans « Ordinateurs › Mon ordinateur portable › … › fiches techniques données ».
   Si une fiche de la semaine porte le même nom qu'une fiche du catalogue, inutile de la télécharger : la copier
   depuis `sources/<thème>/` (vérifier que la taille est la même que sur le Drive).
2. Télécharger chaque fichier dans `sources/fiches techniques données/<nom du dossier>/` avec
   `curl -sSL "https://drive.usercontent.google.com/download?id=<ID>&export=download&confirm=t"`
   (marche si le dossier Drive est partagé « Tous les utilisateurs disposant du lien » ; sinon, demander au formateur
   de le faire — ne pas tenter de changer le partage soi-même). Vérifier avec `file` que c'est bien un .docx et pas une page HTML.
3. Régénérer : `python3 -I outils/convertir_fiches.py sources <dossier temporaire>`, puis copier `fiches-data.js`,
   `schemas/` et `media/` à la racine.
   - Fiche déjà présente dans un thème (même nom de fichier) : simplement référencée dans la semaine.
   - Nouvelle fiche : ajoutée au catalogue ; thème deviné (bandeau « Fiche technique — <Thème> », sinon mots-clés
     `MOTS_THEMES`). Si le thème deviné est faux, l'ajouter dans `NEW_FORMAT` (nom de fichier → thème).
   - Les semaines sont triées de la plus récente à la plus ancienne (année scolaire, septembre en premier).
3 bis. Retirer la MFR et le nom du formateur des PDF : `python3 -I outils/retirer_mfr_pdf.py schemas` (il ne reste
   que « CAP Cuisine », logo MFR masqué).
4. Chiffrer : `python3 -I outils/chiffrer.py publier CODE`.
5. Tester avec Playwright (vue téléphone) **via un serveur local** (`python3 -m http.server`, `fetch` ne marche pas en
   `file://`), sur une copie ne contenant que les fichiers suivis par git : saisir le code, la nouvelle semaine
   s'affiche, chaque nouvelle fiche s'ouvre sans erreur JS.
6. Lancer `python3 -I outils/maj_version.py` (numéro de version sur les .css/.js, sinon les téléphones gardent
   l'ancienne version en cache), puis commit et push sur `main` ; GitHub Pages republie en 1 à 2 minutes. Mettre à jour le nombre de fiches dans
   `index.html` si besoin (bon « Fiches techniques » de l'accueil, « 647 fiches »).

## Points d'attention

- Après toute modification du site : `python3 -I outils/maj_version.py` avant le commit (cache des téléphones).
- Commits : utiliser la configuration git du dépôt (adresse anonyme GitHub `users.noreply.github.com`), **jamais** l'adresse Gmail du formateur.
- Signature du site : « CAP Cuisine » (ou « CAP Cuisine · CSHCR · PSR ») suivie, dans le pied de page, de
  « Frédéric Andrès, formateur cuisine » (nom remis sur le site le 30/11/2026 à sa demande, une fois les fiches réécrites).
  **Toujours ne pas mentionner la MFR** sur les pages, les fiches, les PDF ou les vidéos. Les PDF des semaines restent
  nettoyés par `outils/retirer_mfr_pdf.py` (logo et bandeau MFR).
- **Design (05/12/2026)** : titres en *Barlow Condensed*, texte en *Atkinson Hyperlegible* (polices libres OFL, hébergées
  dans `polices/`, rien chargé de l'extérieur). Fond gris inox clair. Sur l'accueil, les trois entrées (Cours, Quiz,
  Fiches techniques) sont des « bons » accrochés à la barre du passe (`.passe`, `.bon`) : les nombres de quiz et de fiches
  y sont écrits à la main (« 76 quiz », « 206 fiches »), à mettre à jour.
- Photos d'en-tête (`images/accueil.jpg`, `quiz.jpg`, `fiches.jpg`) : Unsplash, licence libre, auteur crédité dans le pied
  de page de chaque page. Pour en changer : outil Unsplash (search_photos puis download_asset), image ~1400 px, < 200 Ko.
- **Code couleur MFR** (demandé le 30/11/2026), à utiliser pour tout le site et tout nouveau document : variables `--mfr-*`
  en tête de `style.css`. Pantone → CMJN → écran : 129 C jaune (0/18/80/0) #F3D03E · 7407 C ocre doré (15/40/85/0) #CBA052 ·
  7516 C ocre brun (30/65/90/10) #9C5221 · 4695 C brun foncé (40/75/80/35) #5B2B21 · 4625 C brun terre (45/70/80/45) #4F2C1D ·
  7746 C vert clair (50/35/100/15) #737B2C · 574 C vert forêt (65/45/95/30) #4A5A1C · 428 C gris bleuté (20/10/10/0) #C1C6C8 ·
  549 C bleu ardoise (65/30/25/5) #6A9FB5 · 533 C bleu nuit (90/75/40/30) #1F2A44 · 1815 C rouge brique (35/90/80/35) #7C2529 ·
  Black 6 C #101820 · blanc. Usage sur le site : en-tête bleu nuit avec liseré jaune, boutons et titres ocre brun,
  bonne réponse vert forêt, erreur rouge brique, points de vigilance ocre doré, rappels de cours bleu ardoise.
- Compteur de visites anonyme GoatCounter (compte du formateur, `frederic.goatcounter.com`, sans cookie) : balise en bas
  de `index.html`, `quiz.html`, `fiches.html`, à mettre sur toute nouvelle page (ajouté le 08/12/2026).
- Le site est masqué des moteurs de recherche (`<meta name="robots" content="noindex, nofollow">` sur chaque page) : le garder sur toute nouvelle page.

- Les fiches sont adaptées d'un livre : elles ne doivent jamais être publiées en clair (seulement dans `protege/`).
  Vérifier avec `git status` qu'aucun fichier de `.gitignore` n'est ajouté par erreur.
- `localStorage` sert seulement aux scores des quiz (toujours dans un try/catch).
- Ne jamais inclure d'informations personnelles dans des requêtes vers des services extérieurs.

## Ajouts du 17/12/2026

- `memo-pates.js` + onglet « Aide-mémoire pâtes de base » dans `fiches.html` (route `#aide-memoire`, sous-onglets
  Recettes / Aide-mémoire). Contenu = aide-mémoire personnel du formateur (scan), réorganisé en 8 familles.
  Sur son document, la vapeur est classée en « concentration » (recopié tel quel, signalé au formateur).
- `cours.html` + `cours.js` + `cours-data.js` : cours de technologie cuisine, 13 onglets (route par `#id`).
  Rédaction ORIGINALE : le guide MOOC fourni est sous licence CC BY-NC-ND (pas de modification, citation obligatoire),
  le formateur a choisi un cours original plutôt qu'une reformulation. Ne pas y recopier ce guide.
- 31 nouvelles fiches (dinde rôtie, dinde farcie, 29 recettes d'un livre de préparation au CAP en candidat libre),
  réécrites, sans mention de source (demande du formateur). Générées à partir d'un modèle Word (fiche « Poulets rôtis »).
- Le dossier « Site Cuisine » du formateur (copie du site basesdelacuisine.com) porte une mention d'interdiction de
  reproduction sans autorisation de l'auteur : ne pas en reprendre les recettes sans cette autorisation.
- Le menu de toutes les pages contient maintenant « Cours ».
- Thème « 12 - Végétarien (CAP PSR) » (CATS du convertisseur) : 12 fiches tirées du livret public de recettes
  végétariennes du CNRC (2020), pour 100 couverts, source citée dans la remarque (accord du formateur).

## Cuisine collective (PSR) (18/12/2026)

- Dans chaque dossier (thème), les fiches sont affichées par ordre alphabétique (`fiches.js`, depuis le 19/12/2026) ;
  la recherche garde son propre ordre (titres qui correspondent en premier).
- Depuis le 18/12/2026, la page des fiches a deux grands onglets : « Cuisine traditionnelle » (tous les thèmes qui ne
  sont pas dans un groupe, regroupés par `fiches.js`) et « Cuisine collective (PSR) », chacun avec ses parties.
- Onglet « Cuisine collective (PSR) » dans les fiches (bouton de groupe, puis sous-thèmes : Entrées froides, Entrées
  chaudes, Potages, Plats principaux, Légumes, Féculents, Desserts, Plat végétarien). Thèmes nommés « Collectivité · … »
  dans les données, `DATA.groupes` regroupe ; `fiches.js` n'affiche que la partie après le préfixe.
- Source : livre « 100 semaines de menus pour collectivités » (PDF scanné fourni par le formateur, non stocké).
  Recettes RÉÉCRITES, sans mention de source, dans `sources/collectivite/recettes.txt` (format texte décrit en tête du
  fichier ; donc chiffré avec les sources). Lu par `lire_collectivite()` dans `convertir_fiches.py`. Les tableaux de
  menus du livre ne sont pas repris. Les 12 fiches végétariennes (dossier « 12 - Végétarien (CAP PSR) ») sont dans
  le sous-thème « Plat végétarien ».
- **Livre ENTIÈREMENT FAIT (18/12/2026)** : 382 recettes, 367 depuis le 20/12/2026 (livre p. 66 à 161, PDF p. 26 à 74 ; la p. 68 du PDF est un
  doublon de la p. 67), dont 106 desserts (fruit cru, fruit cuit, produit laitier, féculent).
  20/12/2026 : 15 recettes jugées trop simples SUPPRIMÉES à la demande du formateur (Assortiment salé, Cocktail jus de
  fruits et canapés, Salade de haricots verts au gruyère, Cervelas au gruyère, Salade de fromages, Gruyère en salade,
  Cinq légumes, Milk-shake au caramel, Coupe écarlate, Fromage blanc au miel, Crème de pruneaux, Crème rose, Coupe
  bicolore, Mousse d'ananas, Brioche fourrée DESSERT — la Brioche fourrée salée, entrée chaude, est gardée). Ne pas les remettre. Total de l'accueil :
  « 647 fiches ». Certaines pages du scan sont en miroir (ex. h52a) : les retourner (PIL `FLIP_LEFT_RIGHT`).
- Attention : après un `cp` des schémas du convertisseur, relancer `retirer_mfr_pdf.py` (besoin de `pip install pymupdf`),
  ou bien remettre `protege/schemas` avec `git checkout` s'il n'y a pas de nouveau schéma.

## Onglet « Guide de bonnes pratiques et méthode HACCP » (18/12/2026)

- Nom choisi par le formateur, sur la page, le menu et un bon de l'accueil (« 10 parties »). Dans le menu, le nom long
  s'affiche sur ordinateur et « Guide HACCP » sur téléphone (classes `.nav-long` / `.nav-court`).
- `hygiene.html` + `hygiene.js` + `hygiene-data.js` : page à part (pas dans les cours), lien dans le menu
  de toutes les pages, juste après « Cours ». Résumé reformulé, en 10 parties (même format de blocs que les cours, schémas
  par `cours-schemas.js`), du guide de bonnes pratiques d'hygiène / HACCP de l'académie de Poitiers (2003, PDF fourni par
  le formateur, non stocké). Le guide est ancien : les règles qui ont changé sont signalées « Aujourd'hui » (paquet
  hygiène, arrêté du 21/12/2009, DDM, formation hygiène 14 h, ARS/DDPP…).
- Menu sur téléphone : police et marges réduites sous 520 px (`style.css`) pour que les 5 entrées tiennent.

## Fiche ajoutée le 19/12/2026

- « Carré de porc basse température, jus au thym, pommes grenaille » (Viandes, n° 38), recette originale (pas de livre),
  créée à partir du modèle Word de la fiche 31 (même mise en page), pour 8 couverts : four à 80 °C, 63 °C à cœur.
  Schéma dessiné avec `generer_schemas.js` (réécriture `sources/reecritures/<id>.json`, puis PDF copié en
  « … - schéma.pdf » à côté du .docx), photo dans `sources/photos/porc-bt.jpg` : depuis le 19/12/2026, photo envoyée par le formateur (carré rôti tranché),
  sans auteur ni lien dans `credits.json` (pas de légende sous la photo ; `fiches.js` n'en met que s'il y a un lien).
  2 vidéos de la chaîne YouSchool (hors chaînes habituelles) ajoutées le 19/12/2026 après accord du formateur ;
  « Habiller un carré » retirée le 19/12/2026 à sa demande (reste « Préparation du carré de porc »).
  Vidéo Afpa « Manchonner un carré de porc » ajoutée le 19/12/2026 à sa demande.
- 19/12/2026 : 8 vidéos TP CUISINE ajoutées après accord (carrés de porc, escalopes panées, bavarois au café [retirée le 19/12/2026 à sa demande],
  miroir passion framboise, poulets sautés chasseur, poulets rôtis).
- 19/12/2026 : 26 vidéos de la WebTV hôtellerie-restauration (académie de Versailles, série Lactalis Food Service,
  61 vidéos listées sur spip.php?article4576) ajoutées sur 22 fiches après accord (quiches, crème prise, sauces,
  brioches, feuilletages, ganache, chantilly, tiramisu, pizza…). Source acceptée par le formateur.
- 19/12/2026 : 23 vidéos de « L'Académie du Goût » (YouTube @AcademiedugoutFrance, playlist « Bases et techniques »)
  ajoutées sur 19 fiches après accord (taillages, Saint-Jacques, huîtres, saumon, agrumes, artichaut, blancs en neige,
  pâte à pain, mousse au chocolat). Source acceptée par le formateur.

- « Tarte Tatin façon William Lamagnère, chantilly Dulcey vanille » (Desserts, n° 53), ajoutée le 19/12/2026 à la demande
  du formateur, d'après la recette publiée du chef (moule 18 cm, 6 couverts, pommes Pink Lady en lanières roulées en
  spirale, caramel beurre demi-sel + huile d'olive, 2 × 45 min à 160 °C), texte rédigé à neuf, chef nommé dans le titre.
  Même méthode que le carré de porc (modèle Word, réécriture, schéma). Pas de photo. Vidéo La Pâte de Dom
  « Tatin en spirale » (L6HGb6B1N_0) ajoutée le 20/12/2026 à sa demande.

## Application installée (mode hors ligne) — corrigé le 19/12/2026

- `sw.js` (enregistré par `index.html`) : les fichiers `protege/` gardent le même nom à chaque mise à jour ; ils étaient
  servis depuis le cache pour toujours (l'appli installée montrait d'anciennes fiches, le formateur pensait devoir
  la réinstaller). Désormais : réseau d'abord pour `protege/`, cache seulement hors ligne, et `fiches.js` lit les
  fichiers chiffrés avec `cache: "no-cache"`. Version du cache passée à `cap-cuisine-v2` (vide les anciens caches).
  Changer `VERSION` dans `sw.js` si un jour il faut forcer à nouveau le nettoyage.

## À faire (demandé par le formateur)

- **Vidéos pour les fiches : FAIT (28/11/2026)**. 86 fiches ont des liens (playlists consultées : MOOC Afpa
  « 101 techniques » 01 à 05 et « Comment réaliser vos garnitures », Chefs en ligne « La pâtisserie »,
  Eloy Spinnler « Apprendre à cuisiner » et « Recettes »). Les autres fiches n'avaient pas de vidéo correspondante.
  Pour une nouvelle fiche : proposer d'abord, n'ajouter qu'après validation. Vérification de la chaîne d'une vidéo :
  scraper `https://www.youtube.com/oembed?url=<lien>&format=json` (champ author_name, 1 crédit Firecrawl).
- Thème « 13 - Boulangerie » (CATS du convertisseur) : 29 fiches (levains, pâte fermentée, pains, viennoiseries,
  pains à partager) réécrites d'après un livre de boulangerie fourni par le formateur, sans mention de source.
- Photos d'illustration des fiches (17/12/2026, demandées pour la Boulangerie) : `sources/photos/` (donc chiffré avec
  les sources) = une photo .jpg par fiche (~1000 px, < 130 Ko) + `credits.json` (nom du fichier Word → photo, auteur, lien).
  Photos Unsplash (licence libre), auteur crédité sous la photo. Le convertisseur les copie dans `media/photo-<id>.jpg`
  (chiffrées) et `fiches.js` les affiche sous le titre (masquées à l'impression). Pour une autre fiche : ajouter la photo
  et sa ligne dans `credits.json`.
