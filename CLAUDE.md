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
- Réécriture des fiches du livre (demandée le 30/11/2026, en cours : 3 fiches d'essai faites, attente de validation du
  style avant de faire les ~190 autres par lots, thème par thème ; ne pas toucher aux fiches personnelles du formateur).
  Textes réécrits dans `sources/reecritures/<id>.json` (donc chiffrés avec les sources, jamais en clair dans git) :
  `description`, `remarques`, `notes`, `etapes` [{n, gestes, schema?}], `vigilance`, `types` (couleur de chaque étape,
  lue dans le schéma d'origine avec `python3 -I outils/types_schema.py schemas/<id>.pdf`). Le convertisseur les applique.
  Garder titres d'étapes, termes culinaires, quantités, températures, durées et matériel. Puis redessiner les schémas :
  `node outils/generer_schemas.js <fiches-data.js> sources/reecritures schemas` (police `outils/polices/`, Excalifont, OFL).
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
   `index.html` si besoin (« 197 fiches »).

## Points d'attention

- Après toute modification du site : `python3 -I outils/maj_version.py` avant le commit (cache des téléphones).
- Commits : utiliser la configuration git du dépôt (adresse anonyme GitHub `users.noreply.github.com`), **jamais** l'adresse Gmail du formateur.
- Signature du site : « CAP Cuisine » (ou « CAP Cuisine · CSHCR · PSR »). **Ne mentionner ni la MFR, ni le nom du
  formateur** (demande du 28/11/2026) : pas de « M. Andrès » ni de « Frédéric Andrès » sur les pages, les fiches, les PDF
  ou les vidéos (texte à l'image et métadonnées).
- Le site est masqué des moteurs de recherche (`<meta name="robots" content="noindex, nofollow">` sur chaque page) : le garder sur toute nouvelle page.

- Les fiches sont adaptées d'un livre : elles ne doivent jamais être publiées en clair (seulement dans `protege/`).
  Vérifier avec `git status` qu'aucun fichier de `.gitignore` n'est ajouté par erreur.
- `localStorage` sert seulement au meilleur score des quiz (toujours dans un try/catch).
- Ne jamais inclure d'informations personnelles dans des requêtes vers des services extérieurs.

## À faire (demandé par le formateur)

- **Vidéos pour les fiches : FAIT (28/11/2026)**. 86 fiches ont des liens (playlists consultées : MOOC Afpa
  « 101 techniques » 01 à 05 et « Comment réaliser vos garnitures », Chefs en ligne « La pâtisserie »,
  Eloy Spinnler « Apprendre à cuisiner » et « Recettes »). Les autres fiches n'avaient pas de vidéo correspondante.
  Pour une nouvelle fiche : proposer d'abord, n'ajouter qu'après validation. Vérification de la chaîne d'une vidéo :
  scraper `https://www.youtube.com/oembed?url=<lien>&format=json` (champ author_name, 1 crédit Firecrawl).
