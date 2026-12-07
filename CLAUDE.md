# Mini-site CAP Cuisine — MFR de Peyregoux

Site statique (HTML/CSS/JS sans dépendance) publié avec GitHub Pages depuis la branche `main`, dossier racine.
Public : apprentis de CAP Cuisine. Langue : français, tutoiement pour les élèves. Le formateur n'est pas développeur :
lui répondre simplement, sans jargon.

## Structure

- `index.html` : accueil + fiches de révision CAP Cuisine, CAP CSHCR (`#cshcr`) et CAP PSR (`#psr`).
  Quiz CSHCR/PSR dans `quizzes-data.js` (matières « CAP CSHCR » et « CAP PSR »), rédigés sans cours du formateur : à faire relire.
- `quiz.html` + `quiz-app.js` : quiz. Questions dans `quizzes-data.js` (un bloc par quiz, `bonne` = index de la bonne réponse).
  Rappels de cours (2-4 lignes, affichés sous chaque réponse) dans `quizzes-rappels.js` : une liste par quiz, dans le
  même ordre que les questions. Tout nouveau quiz ou nouvelle question doit avoir son rappel.
- Quiz par séance du séquençage (30/11/2026) : `quizzes-seq-techno.js`, `quizzes-seq-gestion.js`, `quizzes-seq-sciences.js`
  (49 quiz : Technologie cuisine, Gestion appliquée, Sciences appliquées, CAP 1 et CAP 2, titre « Séance N · Fiche N — … »).
  Format court par question : q, c (choix), b (bonne), e (explication), r (rappel de cours, dans le même fichier).
  `quiz-app.js` les fusionne et les affiche avant les quiz de révision. Séquençages fournis par le formateur (Word).
  Vérifier que la bonne réponse n'est pas trop souvent la plus longue (objectif < 20 %).
- `calories.html` + `calories.js` : compteur de calories et de macros (recette, par portion) et calcul du besoin énergétique
  par jour (Black et al. dès 18 ans, Schofield de 10 à 17 ans, × niveau d'activité). Carnet et besoin gardés sur le téléphone (voir `localStorage`).
  Aliments : `calories-data.js`, généré depuis la table **Ciqual 2025 de l'Anses** (licence Etalab 2.0, citer la source sur
  la page) par `python3 -I outils/convertir_ciqual.py <fichier .xlsx> calories-data.js`. Fichier .xlsx sur
  entrepot.recherche.data.gouv.fr (doi:10.57745/RDMHWY) ; environnement cloud « cap-cuisine » autorisé à le télécharger.
- `fiches.html` + `fiches.js` : fiches techniques, **protégées par un code d'accès** (code de classe donné par le formateur).
  Tout le contenu des fiches est chiffré dans `protege/` (AES-GCM, clé dérivée du code, voir `outils/chiffrer.py`) ;
  le navigateur déchiffre après saisie du code.
- Fichiers EN CLAIR, jamais commités (`.gitignore`) : `fiches-data.js`, `schemas/`, `media/`, `sources/` (fiches Word).
- `outils/convertir_fiches.py` : convertit `sources/` en `fiches-data.js`, `schemas/` (PDF) et `media/` (vidéos).
- `outils/liens_videos.json` : liens vers des vidéos sur Internet, par fiche (id → liste {titre, source, url}),
  fusionnés par le convertisseur. **Consigne du formateur : toujours lui DEMANDER AVANT d'ajouter des liens vidéo.**
  Lui proposer la liste (titre, chaîne, lien) et n'ajouter que les vidéos qu'il valide. Ne jamais en ajouter de
  sa propre initiative, même lors de la mise à jour hebdomadaire. Sources acceptées : **Afpa**, **Chefs en ligne**,
  **Eloy Spinnler** et **La Pâte de Dom** (chaînes YouTube « Afpa », « Chefsenligne », « Eloy Spinnler » @eloyspinnler et
  « La Pâte de Dom » @lapatededom, pâtisserie, ajoutée le 29/11/2026) en priorité ; vérifier la chaîne de chaque vidéo avant de la proposer.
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
   `index.html` si besoin (bon « Fiches techniques » de l'accueil, « 206 fiches »).

## Points d'attention

- Après toute modification du site : `python3 -I outils/maj_version.py` avant le commit (cache des téléphones).
- Commits : utiliser la configuration git du dépôt (adresse anonyme GitHub `users.noreply.github.com`), **jamais** l'adresse Gmail du formateur.
- Signature du site : « CAP Cuisine » (ou « CAP Cuisine · CSHCR · PSR ») suivie, dans le pied de page, de
  « Frédéric Andrès, formateur cuisine » (nom remis sur le site le 30/11/2026 à sa demande, une fois les fiches réécrites).
  **Toujours ne pas mentionner la MFR** sur les pages, les fiches, les PDF ou les vidéos. Les PDF des semaines restent
  nettoyés par `outils/retirer_mfr_pdf.py` (logo et bandeau MFR).
- **Design (05/12/2026)** : titres en *Barlow Condensed*, texte en *Atkinson Hyperlegible* (polices libres OFL, hébergées
  dans `polices/`, rien chargé de l'extérieur). Fond gris inox clair. Sur l'accueil, les trois entrées (Réviser, Quiz,
  Fiches techniques) sont des « bons » accrochés à la barre du passe (`.passe`, `.bon`) : les nombres de quiz et de fiches
  y sont écrits à la main (« 89 quiz », « 206 fiches »), à mettre à jour.
- Photos d'en-tête (`images/accueil.jpg`, `quiz.jpg`, `fiches.jpg`) : Unsplash, licence libre, auteur crédité dans le pied
  de page de chaque page. Pour en changer : outil Unsplash (search_photos puis download_asset), image ~1400 px, < 200 Ko.
- **Code couleur MFR** (demandé le 30/11/2026), à utiliser pour tout le site et tout nouveau document : variables `--mfr-*`
  en tête de `style.css`. Pantone → CMJN → écran : 129 C jaune (0/18/80/0) #F3D03E · 7407 C ocre doré (15/40/85/0) #CBA052 ·
  7516 C ocre brun (30/65/90/10) #9C5221 · 4695 C brun foncé (40/75/80/35) #5B2B21 · 4625 C brun terre (45/70/80/45) #4F2C1D ·
  7746 C vert clair (50/35/100/15) #737B2C · 574 C vert forêt (65/45/95/30) #4A5A1C · 428 C gris bleuté (20/10/10/0) #C1C6C8 ·
  549 C bleu ardoise (65/30/25/5) #6A9FB5 · 533 C bleu nuit (90/75/40/30) #1F2A44 · 1815 C rouge brique (35/90/80/35) #7C2529 ·
  Black 6 C #101820 · blanc. Usage sur le site : en-tête bleu nuit avec liseré jaune, boutons et titres ocre brun,
  bonne réponse vert forêt, erreur rouge brique, points de vigilance ocre doré, rappels de cours bleu ardoise.
- Le site est masqué des moteurs de recherche (`<meta name="robots" content="noindex, nofollow">` sur chaque page) : le garder sur toute nouvelle page.

- Les fiches sont adaptées d'un livre : elles ne doivent jamais être publiées en clair (seulement dans `protege/`).
  Vérifier avec `git status` qu'aucun fichier de `.gitignore` n'est ajouté par erreur.
- `localStorage` (toujours dans un try/catch) sert aux scores des quiz et, sur la page Calories (demande du formateur, 07/12/2026),
  au carnet de ce que l'élève a mangé (total par jour et par semaine), à son profil (sexe, âge, poids, taille, activité) et à
  l'historique daté de son besoin (le poids peut changer dans l'année : chaque jour du carnet est comparé au besoin valable ce jour-là).
  Rien n'est envoyé : tout reste sur le téléphone.
- Ne jamais inclure d'informations personnelles dans des requêtes vers des services extérieurs.

## À faire (demandé par le formateur)

- **Vidéos pour les fiches : FAIT (28/11/2026)**. 86 fiches ont des liens (playlists consultées : MOOC Afpa
  « 101 techniques » 01 à 05 et « Comment réaliser vos garnitures », Chefs en ligne « La pâtisserie »,
  Eloy Spinnler « Apprendre à cuisiner » et « Recettes »). Les autres fiches n'avaient pas de vidéo correspondante.
  Pour une nouvelle fiche : proposer d'abord, n'ajouter qu'après validation. Vérification de la chaîne d'une vidéo :
  scraper `https://www.youtube.com/oembed?url=<lien>&format=json` (champ author_name, 1 crédit Firecrawl).
