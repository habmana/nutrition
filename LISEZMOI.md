# Application nutrition

## Essayer sur ton PC

Double-clique sur `index.html`. Pour les tests automatiques, ouvre `tests/tests.html`.

## Mettre à jour le site

1. Lance `outils/preparer-mise-en-ligne.ps1` (clic droit, « Exécuter avec PowerShell »).
2. Dépose le contenu du dossier `a-mettre-en-ligne` dans ton dépôt GitHub (Add file, puis Upload files).
3. Attends une ou deux minutes, puis rouvre l'application avec Internet.

Si tu ajoutes un fichier à l'application, ajoute-le aussi à la liste de `sw.js` pour le mode hors ligne.

## Où changer quoi

| Je veux changer… | Fichier |
|---|---|
| un seuil, un message de santé, une source | `regles/regles-sante.js` |
| les textes sur les nutriments | `regles/fiches-macros.js` |
| les questions et l'ordre des écrans | `js/accueil.js` |
| l'écran principal, l'effacement | `js/app.js` |
| l'estimation de l'énergie | `js/energie.js` |
| le compteur de calories | `js/journal.js` |
| le calcul de l'IMC | `js/imc.js` |
| ce qui est enregistré, les garde-fous | `js/profil.js` |
| ma présentation d'étudiant en médecine | `js/app.js`, partie `auteur` |
| les icônes et l'illustration | `js/icones.js` |
| les couleurs et la taille du texte | `css/style.css` |

Quand tu as contrôlé une règle dans son document officiel, remplace `aVerifier: true` par `aVerifier: false`.

## Vie privée

Âge, sexe, taille, poids, activité, objectifs et compteur (30 jours) restent dans la mémoire du navigateur. L'IMC est recalculé à chaque fois.
Les réponses sur la grossesse et les troubles alimentaires ne sont jamais enregistrées.

## Avancement

- [x] 1. Accueil
- [x] 3a. Volet « Comprendre » : nutriments, manque et excès
- [x] 2. Mise en ligne et installation sur iPhone
- [x] 3b. Énergie personnalisée, distinction femme / homme, compteur de calories
- [ ] 4. Recherche et fiche produit
- [ ] 5. Scan
- [ ] 6. Aliments bruts Ciqual
- [ ] 7. Points positifs, négatifs et alternatives
