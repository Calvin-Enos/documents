# Clone partiel avec git sparse-checkout

Un dépôt Git peut contenir à la fois le code utile et des dossiers très lourds. `git sparse-checkout` permet de cloner uniquement les fichiers dont vous avez besoin, sans télécharger le reste.

## Objectif et cas d'usage

Clonez uniquement le code d'un gros dépôt Git, sans télécharger les gros dossiers inutiles. Exemple typique : un dossier `models/` de 2 Go alors que vous n'avez besoin que de `src/`, `web/` et `include/`.

Cette approche convient lorsque :

- le dépôt distant est volumineux à cause de modèles, jeux de données ou archives ;
- vous travaillez seulement sur une partie de l'arborescence ;
- vous voulez un clone rapide, avec peu d'historique.

## Commandes

```bash
git clone --filter=blob:none --depth=1 --sparse <url-du-depot>
cd <nom-du-depot>
git sparse-checkout set src web include
```

Remplacez `<url-du-depot>` par l'URL HTTPS ou SSH, puis `<nom-du-depot>` par le dossier créé par le clone. Adaptez ensuite la liste `src web include` aux dossiers réellement utiles.

## Explication des options

| Option ou commande | Effet |
| --- | --- |
| `--filter=blob:none --depth=1 --sparse` | Ne récupère que les fichiers à la racine du dépôt, sans télécharger les sous-dossiers ni l'historique complet |
| `git sparse-checkout set src web include` | Indique à Git de ne télécharger que les sous-dossiers listés (`src`, `web`, `include`), en ignorant les dossiers lourds comme `models/` |

Détail de chaque option du clone :

- `--filter=blob:none` : clone partiel. Git récupère la structure du dépôt, puis ne télécharge le contenu d'un fichier que lorsqu'il devient nécessaire.
- `--depth=1` : clone superficiel. Seul le dernier commit est récupéré, pas l'historique complet.
- `--sparse` : active le mode sparse dès le clone. Au départ, seuls les fichiers de la racine sont extraits dans le répertoire de travail.

`git sparse-checkout set` complète ensuite cette liste : Git matérialise uniquement les dossiers indiqués. Les autres, comme `models/`, restent absents du disque.

## Commandes complémentaires

```bash
git sparse-checkout list              # dossiers actuellement extraits
git sparse-checkout add models        # ajouter un dossier plus tard
git sparse-checkout disable           # revenir à l'arborescence complète
```

| Commande | Usage |
| --- | --- |
| `git sparse-checkout list` | Vérifier quels dossiers sont inclus |
| `git sparse-checkout add <dossier>` | Ajouter un dossier sans tout reconfigurer |
| `git sparse-checkout disable` | Désactiver le mode sparse et extraire le dépôt entier |

Après `disable`, Git peut télécharger les blobs manquants. Prévoyez l'espace disque correspondant si le dépôt contient de gros fichiers.

## Exemple concret

Un dépôt d'IA contient le code dans `src/`, une interface dans `web/`, des en-têtes dans `include/` et des poids dans `models/` (2 Go). Pour ne récupérer que le code :

```bash
git clone --filter=blob:none --depth=1 --sparse <url-du-depot>
cd projet-ia
git sparse-checkout set src web include
ls
```

Vous obtenez les fichiers de la racine ainsi que `src/`, `web/` et `include/`. Le dossier `models/` n'est pas téléchargé.

Si vous avez ensuite besoin des modèles :

```bash
git sparse-checkout add models
```

## Bonnes pratiques

- Listez uniquement les dossiers nécessaires au travail en cours.
- Vérifiez le résultat avec `git sparse-checkout list` et `ls`.
- Ajoutez un dossier lourd seulement lorsqu'il devient utile.
- Préférez une URL de dépôt qui autorise le clone partiel (GitHub, GitLab et la plupart des forges récentes).
- Utilisez un Git récent : `git sparse-checkout` et `git clone --sparse` demandent une version moderne de Git.

## Pièges courants

- Oublier `git sparse-checkout set` après le clone : seuls les fichiers de la racine restent visibles.
- Indiquer un chemin incorrect (`Src` au lieu de `src`) : Git n'extrait pas le dossier attendu.
- Croire que `--depth=1` conserve tout l'historique : pour l'historique complet, clonez sans cette option, ou lancez plus tard `git fetch --unshallow`.
- Lancer `git sparse-checkout disable` sans assez d'espace disque si le dépôt contient de gros dossiers.
- Confondre `.gitignore` (fichiers non suivis) et sparse-checkout (fichiers suivis, mais non extraits localement).

[← Retour à l'index Git](./README.md)
