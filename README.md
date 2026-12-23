# Mini-site CAP Cuisine

Cours, guide HACCP, quiz et fiches techniques pour les apprentis.

## Modifier le contenu

- **Fiches de révision** : dans `cours.html` (chaque fiche est un bloc `<details>`).
- **Cours** : page `cours.html`, contenu dans les fichiers `cours-*.js`. **Guide HACCP** : `hygiene-data.js`.
- **Fiches techniques** (647) : page `fiches.html`, protégée par un code d'accès. Le contenu est chiffré dans `protege/` ; il est généré depuis les fiches Word avec `outils/convertir_fiches.py` puis `outils/chiffrer.py`. Pour mettre à jour : demander à Claude, en lui donnant le code.
- **Quiz** (page `quiz.html`) : grands quiz par matière (`quizzes-grands.js`), quiz par séance (`quizzes-seq-*.js`) et quiz CAP PSR par chapitre (`quizzes-psr.js`). Format : `q` question, `c` choix, `b` numéro de la bonne réponse (0 = la première), `e` explication, `r` rappel de cours ; l'ordre des réponses est mélangé à l'affichage.
- **Couleurs** : dans `style.css`, variables en haut du fichier (`--accent` = couleur principale).

## Mise en ligne

Le site est publié avec GitHub Pages (Settings → Pages → branche `main`, dossier racine).

Les fiches Word d'origine sont dans une archive chiffrée (`protege/sources.tar.gz.enc`). Les règles et la mise à jour hebdomadaire sont dans `CLAUDE.md`.
