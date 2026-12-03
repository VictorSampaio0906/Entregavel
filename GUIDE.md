# Plan de vol · Espace membre PPL(A)

Ouvrez `index.html` après extraction complète de l’archive. L’application utilise Bootstrap 5.3.3, inclus dans le dossier vendor. Les huit PDF, les images et le code fonctionnent localement. Sur un hébergement statique, déposez le contenu du dossier à la même adresse.

## Contenu

| Module | Source | Pages du PDF |
| --- | --- | --- |
| 01 · Les règles du vol à vue | modulo 01.pdf | 1–10 |
| 02 · Les fondamentaux du pilote | modulo 01.pdf | 11–20 |
| 03 · L’avion et les phases du vol | modulo 02.pdf | 1–20 |
| 04 · Espace aérien et météo VFR | modulo 03.pdf | 1–20 |
| 05 · Navigation et situations dégradées | modulo 04.pdf | 1–20 |
| 06 · Facteurs humains et sécurité du vol | modulo 05.pdf | 1–20 |
| 07 · Performances et suivi du vol | modulo 06.pdf | 1–10 |
| 08 · Choisir et utiliser un aérodrome | modulo 07.pdf | 1–10 |
| 09 · Conduire une navigation VFR | modulo 07.pdf | 11–20 |
| 10 · Bonus météo, guide pratique METAR & TAF | modulo 08.pdf | 1–10 |

Les dix modules sont accessibles dès l’entrée. Le lecteur présente les fiches dans l’ordre de leur numéro imprimé. La page physique du PDF est indiquée séparément. Les fiches 51 à 60 figurent dans deux fichiers sources et sont conservées dans les deux modules correspondants.

## Édition des fiches

Dans `fiches.js`, le tableau titresParPdf suit l’ordre des pages physiques. Chaque ligne commence par le numéro imprimé de la fiche, suivi de son titre. Le tableau parcours associe chaque module au PDF et à son intervalle de pages. Le lecteur affiche la page correspondante du dossier fiches. Le lien « Ouvrir le PDF original » mène au document complet et indique la page au lecteur PDF du navigateur.

Chaque entrée de quizParModule associe le numéro d’une fiche à la question, à la bonne réponse, à deux distracteurs et à une explication. Séparez les champs par le caractère vertical |. Gardez cinq à huit questions par module. Les simulations et les quiz puisent dans la même banque. Les choix sont mélangés à chaque tentative.

## Progression

Une première bonne réponse dans un quiz vaut 10 XP. Lire toutes les fiches et terminer le quiz rapporte 100 XP supplémentaires. Chaque simulation terminée rapporte 50 XP et 10 XP par bonne réponse. L’examen blanc général tire deux questions de chacun des dix modules.

Les résultats sont conservés dans le stockage local du navigateur. L’édition des PDF dispose de sa propre progression pour que les résultats de la démonstration ne valident pas les nouvelles fiches.
