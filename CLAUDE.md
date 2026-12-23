# Mini-site CAP Cuisine

Site statique (HTML/CSS/JS sans dépendance), publié par GitHub Pages depuis `main`, dossier racine.
Public : apprentis de CAP Cuisine, CSHCR et PSR ; français, tutoiement. Le formateur n'est pas développeur : lui répondre
simplement, sans jargon.

## Règles essentielles

1. **Code d'accès des fiches** : il n'est écrit nulle part. Le demander au formateur à chaque session ; ne jamais l'inscrire
   dans un fichier, un commit ou un message de commit.
2. **Fiches jamais publiées en clair** (adaptées de livres) : seulement chiffrées dans `protege/`. `fiches-data.js`,
   `schemas/`, `media/` et `sources/` sont dans `.gitignore` ; vérifier avec `git status` avant chaque commit.
3. **Vidéos** : proposer la liste (titre, chaîne, lien) et n'ajouter que ce que le formateur valide, même lors de la mise à
   jour hebdomadaire.
4. **Ne jamais mentionner la MFR** sur les pages, fiches, PDF ou vidéos. Signature du pied de page : « CAP Cuisine » (ou
   « CAP Cuisine · CSHCR · PSR ») suivie de « Frédéric Andrès, formateur cuisine ».
5. **Avant de travailler** : `git pull` (une autre session a pu publier).
6. **Avant chaque commit qui touche au site** : `python3 -I outils/maj_version.py`, sinon les téléphones gardent l'ancienne version.
7. **Commits** : configuration git du dépôt, jamais l'adresse Gmail du formateur.
8. **Vie privée** : aucune information personnelle dans une requête vers un service extérieur.
9. **Droits d'auteur** : textes reformulés, jamais recopiés d'un livre ou d'un site (voir « Sources et droits »).

## Pages et fichiers

**Toute nouvelle page** doit avoir : le menu complet, la balise GoatCounter en bas de page (`frederic.goatcounter.com`, compteur
anonyme sans cookie) et `<meta name="robots" content="noindex, nofollow">`.

- `index.html` : accueil. Les entrées sont des « bons » (`.passe`, `.bon`) dont les nombres sont **écrits à la main** (103 cours,
  10 parties, 76 quiz, 647 fiches au 20/12/2026) : les mettre à jour. Les anciens liens `#revision|cshcr|psr` redirigent vers `cours.html`.
- `cours.html` + `cours.js` : trois onglets, route par `#id`.
  - CAP Cuisine, un cours par séance : `cours-techno.js` (16, ids `t-`), `cours-gestion.js` (15, `g-`), `cours-sciences.js`
    (18, `s-`), et 13 « Bases culinaires » (`cours-data.js`), plus les fiches de révision (`#revision`).
  - CAP CSHCR : `cours-cshcr.js` (18, `cshcr-`, plan calé sur les thèmes C1-C6), plus gestion et sciences, recopiées par
    `cours.js` avec le préfixe `cshcr-`.
  - CAP PSR : `cours-psr.js` (23, `psr-`, une par chapitre du livre Nathan).
  - Blocs : `o` objectifs, `ex`/`tx` exemple, `at`/`ta` piège, `n` étapes, `p2`, `s` schéma.
  - `cours-schemas.js` dessine les schémas : `frise`, `thermo`, `croissance`, `assiette`, `cycle`, `arbre`, `cartes`
    (pictos ou `lettre`), `couvert`.
  - Si le formateur dépose ses cours Word sur son Drive, les comparer aux cours du site.
- `hygiene.html` + `hygiene.js` + `hygiene-data.js` : « Guide de bonnes pratiques et méthode HACCP » (nom choisi par le
  formateur), 10 parties, mêmes blocs que les cours. Sur téléphone, le menu affiche « Guide HACCP » (`.nav-long` / `.nav-court`).
  Le guide source date de 2003 : les règles qui ont changé sont signalées « Aujourd'hui ».
- `quiz.html` + `quiz-app.js` : voir « Quiz ».
- `fiches.html` + `fiches.js` : voir « Fiches techniques ». Contient aussi l'aide-mémoire des pâtes (`memo-pates.js`,
  route `#aide-memoire`), tiré d'un document personnel du formateur ; la vapeur y est classée en « concentration », comme sur
  son document (signalé au formateur).
- `calories.html` : simple renvoi vers le dépôt séparé `calories`. Ne pas remettre la page Calories ici.
- `sw.js` : application installée et mode hors ligne. Réseau d'abord pour `protege/`, cache seulement hors ligne ; `fiches.js` lit
  les fichiers chiffrés avec `cache: "no-cache"`. Changer `VERSION` seulement pour forcer le nettoyage des caches.
- `localStorage` : seulement pour les scores des quiz, toujours dans un try/catch.

## Quiz

- Seuls restent les quiz liés aux séances ou au programme ; les anciens quiz de révision ont été supprimés à la demande du formateur.
  - `quizzes-grands.js` : 4 quiz de 40 questions (gestion, sciences, technologie, connaissance des produits), en haut de la page.
  - `quizzes-seq-techno.js`, `-gestion.js`, `-sciences.js` : 49 quiz par séance (CAP 1 et 2), titre « Séance N · Fiche N — … ».
  - `quizzes-psr.js` : 23 quiz de 15 questions, un par chapitre du livre Nathan.
- Format (`window.QUIZZES_SEQ`) : `q` question, `c` choix, `b` bonne réponse (0 = la première), `e` explication,
  `r` rappel de cours. **Le rappel `r` est obligatoire.** L'ordre des réponses est mélangé à l'affichage ; les quiz sont fusionnés
  dans l'ordre de chargement des scripts.
- La bonne réponse ne doit pas être trop souvent la plus longue (objectif : moins de 20 % des questions).
- Fin de quiz : formulaire Tally « Résultats des quiz CAP Cuisine » (id `Kp6BkD`, champs cachés `quiz` et `score`). L'élève donne
  son prénom et son nom : élèves à prévenir (RGPD).

## Fiches techniques

### Organisation
- Deux grands onglets : « Cuisine traditionnelle » et « Cuisine collective (PSR) ». Les thèmes collectifs s'appellent
  « Collectivité · … » et sont regroupés par `DATA.groupes`. Dans un thème, ordre alphabétique ; la recherche garde son propre ordre.
- Thèmes déclarés dans `CATS` du convertisseur, dont « 12 - Végétarien (CAP PSR) » (12 fiches, affichées dans « Plat végétarien »)
  et « 13 - Boulangerie » (29 fiches).
- Recettes collectives : `sources/collectivite/recettes.txt` (format décrit en tête du fichier), lu par `lire_collectivite()`.
  Livre entièrement traité : 367 recettes.
- **Recettes supprimées à la demande du formateur (trop simples), ne pas les remettre** : Assortiment salé, Cocktail jus de fruits et
  canapés, Salade de haricots verts au gruyère, Cervelas au gruyère, Salade de fromages, Gruyère en salade, Cinq légumes,
  Milk-shake au caramel, Coupe écarlate, Fromage blanc au miel, Crème de pruneaux, Crème rose, Coupe bicolore, Mousse d'ananas,
  Brioche fourrée dessert (la Brioche fourrée salée, entrée chaude, est gardée).

### Outils (`outils/`)
- `chiffrer.py` : `extraire CODE` restaure `sources/` ; `publier CODE` chiffre vers `protege/` (AES-GCM, clé dérivée du code).
  Chiffrement déterministe : un fichier inchangé garde le même `.enc`.
- `convertir_fiches.py` : `sources/` → `fiches-data.js`, `schemas/` (PDF), `media/` (vidéos, photos).
- `retirer_mfr_pdf.py schemas` : retire logo MFR et nom du formateur des PDF (`pip install pymupdf`).
- `generer_schemas.js <fiches-data.js> sources/reecritures schemas` : redessine les schémas (police Excalifont dans `outils/polices/`).
- `types_schema.py schemas/<id>.pdf` : lit la couleur de chaque étape dans le schéma d'origine.
- `reecrire_docx.py <sources> <fiches-data.js> <schemas> <sortie>` puis `compacter_docx.py <sortie>` : versions Word
  (~2 pages) pour le PC du formateur, dossier `OneDrive - MFR\Bureau\cours\FT cuisine` (à remplacer).
- `video_diaporama.py <id> <sortie.mp4>` : vidéo verticale à partir d'une fiche (ffmpeg et Pillow).
- `maj_version.py` : numéro de version sur les .css/.js.

### Ajouter une fiche tirée d'un livre
Réécrire les textes et redessiner le schéma, comme pour les 191 fiches déjà faites (les fiches personnelles du formateur ne sont pas réécrites).
1. Créer `sources/reecritures/<id>.json` : `description`, `remarques`, `notes`, `etapes` [{n, gestes, schema?}], `vigilance`,
   `types` (couleurs, avec `types_schema.py`).
2. Garder titres d'étapes, termes culinaires, quantités, températures, durées et matériel.
3. Lancer `generer_schemas.js`.

Pour une fiche sans document Word, partir du modèle d'une fiche existante (ex. la fiche 31 pour le carré de porc) et copier le schéma
en « … - schéma.pdf » à côté du .docx.

### Photos
- Fiches : `sources/photos/<nom>.jpg` (~1000 px, < 130 Ko) + une ligne dans `credits.json` (nom du fichier Word → photo, auteur,
  lien). Sans lien, pas de légende (photo du formateur). Masquées à l'impression.
- En-têtes de page (`images/`) : Unsplash, ~1400 px, < 200 Ko, auteur crédité dans le pied de page.

### Vidéos
- Liens dans `outils/liens_videos.json` (id → liste {titre, source, url}).
- Sources habituelles, à chercher d'abord (YouTube) : Afpa, Chefs en ligne (`Chefsenligne`), Eloy Spinnler (`@eloyspinnler`),
  La Pâte de Dom (`@lapatededom`), TP CUISINE (`@tpcuisine5071`).
- Aussi acceptées : WebTV hôtellerie-restauration de l'académie de Versailles (`spip.php?article4576`), L'Académie du Goût
  (`@AcademiedugoutFrance`). Ailleurs : seulement des sources sérieuses, en précisant la chaîne.
- Vérifier la chaîne avant de proposer : `https://www.youtube.com/oembed?url=<lien>&format=json`, champ `author_name`.
- Retirées à sa demande, ne pas les remettre : « Habiller un carré » (YouSchool) et le bavarois au café (TP CUISINE).

## Mise à jour hebdomadaire des fiches

Le formateur ajoute environ chaque semaine un dossier (ex. `semaine 30 novembre cap 1`) avec des fiches Word, parfois des PDF
ou une vidéo. Il est synchronisé sur son Google Drive : « Ordinateurs › Mon ordinateur portable › … › fiches techniques données ».

1. `git pull`, demander le code, puis `python3 -I outils/chiffrer.py extraire CODE`.
2. Trouver le nouveau dossier avec le connecteur Google Drive (`search_files`). Fiche déjà au catalogue (même nom, même
   taille) : la copier depuis `sources/<thème>/` au lieu de la télécharger.
3. Télécharger le reste dans `sources/fiches techniques données/<nom du dossier>/` :
   `curl -sSL "https://drive.usercontent.google.com/download?id=<ID>&export=download&confirm=t"`.
   Vérifier avec `file` que c'est un .docx. Si c'est une page HTML, demander au formateur de partager le dossier par
   lien ; ne pas changer le partage soi-même.
4. `python3 -I outils/convertir_fiches.py sources <dossier temporaire>`, puis copier `fiches-data.js`, `schemas/` et `media/` à
   la racine. Une nouvelle fiche reçoit un thème deviné ; s'il est faux, l'ajouter dans `NEW_FORMAT`.
5. `python3 -I outils/retirer_mfr_pdf.py schemas`, à relancer après chaque copie des schémas. Sans nouveau schéma, on peut plutôt
   remettre `protege/schemas` avec `git checkout`.
6. `python3 -I outils/chiffrer.py publier CODE`.
7. Tester avec Playwright (vue téléphone) via `python3 -m http.server`, sur une copie des seuls fichiers suivis par git : le code
   ouvre les fiches, la nouvelle semaine s'affiche, chaque nouvelle fiche s'ouvre sans erreur JS.
8. Mettre à jour le nombre de fiches dans `index.html`, lancer `maj_version.py`, commit et push sur `main` (en ligne en 1 à 2 minutes).

## Design

- Titres en Barlow Condensed, texte en Atkinson Hyperlegible, hébergées dans `polices/` : rien n'est chargé de l'extérieur.
  Fond gris inox clair. Menu réduit sous 520 px pour que les 5 entrées tiennent.
- **Couleurs MFR** (variables `--mfr-*` en tête de `style.css`), pour le site et les fiches techniques. Les cours Word et PowerPoint du
  formateur ont leur propre code couleur par matière.

| Couleur | Pantone | CMJN | Écran | Usage sur le site |
|---|---|---|---|---|
| Bleu nuit | 533 C | 90/75/40/30 | #1F2A44 | en-tête |
| Jaune | 129 C | 0/18/80/0 | #F3D03E | liseré de l'en-tête |
| Ocre brun | 7516 C | 30/65/90/10 | #9C5221 | boutons, titres |
| Ocre doré | 7407 C | 15/40/85/0 | #CBA052 | points de vigilance |
| Vert forêt | 574 C | 65/45/95/30 | #4A5A1C | bonne réponse |
| Rouge brique | 1815 C | 35/90/80/35 | #7C2529 | erreur |
| Bleu ardoise | 549 C | 65/30/25/5 | #6A9FB5 | rappels de cours |
| Brun foncé | 4695 C | 40/75/80/35 | #5B2B21 | |
| Brun terre | 4625 C | 45/70/80/45 | #4F2C1D | |
| Vert clair | 7746 C | 50/35/100/15 | #737B2C | |
| Gris bleuté | 428 C | 20/10/10/0 | #C1C6C8 | |
| Noir | Black 6 C | | #101820 | |

## Sources et droits

- Livres fournis par le formateur (Nathan PSR, menus pour collectivités, boulangerie, préparation au CAP) : non stockés dans le dépôt,
  contenu reformulé, sans mention de source dans les fiches (sa demande).
- Livret de recettes végétariennes du CNRC (2020) : source citée dans la remarque de chaque fiche.
- Tarte Tatin façon William Lamagnère : recette publiée du chef, texte rédigé à neuf, chef nommé dans le titre.
- Guide MOOC de technologie : licence CC BY-NC-ND, ne rien en recopier. Les cours du site sont originaux.
- Dossier « Site Cuisine » (copie de basesdelacuisine.com) : reproduction interdite sans autorisation de l'auteur, ne pas en reprendre
  les recettes.
