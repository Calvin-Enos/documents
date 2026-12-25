# Résolution de conflits Git

Un conflit apparaît lorsque Git ne peut pas fusionner automatiquement deux modifications du même passage d'un fichier. Ce n'est pas une erreur fatale : c'est une demande de décision humaine.

## Quand un conflit survient

Cas fréquents :

- Deux branches ont modifié les mêmes lignes.
- Un fichier a été modifié d'un côté et supprimé de l'autre.
- Un rebase rejoue un commit sur une base qui a déjà changé ce fichier.

```bash
git switch main
git merge cursor/guide-linux
# CONFLICT (content): Merge conflict in linux/README.md
git status
```

## Lire les marqueurs

```markdown
<<<<<<< HEAD
Guide des commandes Linux pour Debian.
=======
Guide des commandes Linux pour Debian et Ubuntu.
>>>>>>> cursor/guide-linux
```

| Marqueur | Signification |
| --- | --- |
| `<<<<<<< HEAD` | Début de votre version actuelle |
| `=======` | Séparation entre les deux versions |
| `>>>>>>> branche` | Fin de la version entrante |

La version finale peut conserver l'une des deux, ou une combinaison rédigée à la main.

## Résoudre pas à pas

1. Ouvrez chaque fichier listé par `git status`.
2. Supprimez les marqueurs `<<<<<<<`, `=======`, `>>>>>>>`.
3. Rédigez le contenu correct.
4. Indexez le fichier résolu.
5. Terminez la fusion ou le rebase.

```bash
git add linux/README.md
git status                 # plus aucun fichier "both modified"
git commit                 # pour une fusion
# ou, pendant un rebase :
git rebase --continue
```

Pour abandonner et revenir à l'état précédent :

```bash
git merge --abort
git rebase --abort
```

## Outils d'aide

```bash
git diff                   # voir ce qui reste en conflit
git checkout --ours fichier.md
git checkout --theirs fichier.md
git mergetool
```

`--ours` et `--theirs` dépendent de l'opération :

| Opération | `ours` | `theirs` |
| --- | --- | --- |
| `merge` | Branche actuelle | Branche fusionnée |
| `rebase` | Branche sur laquelle on rebase | Commits rejoués |

Vérifiez toujours le fichier après avoir choisi un côté entier.

## Conflits de suppression ou de renommage

```bash
git status
# deleted by us / deleted by them
```

Décidez si le fichier doit rester ou disparaître :

```bash
git rm ancien-guide.md          # confirmer la suppression
git add nouveau-guide.md        # conserver le fichier
```

## Exemple concret

Deux personnes modifient le titre de `git/README.md`.

Version `main` :

```markdown
# Git et GitHub
```

Version de la branche :

```markdown
# 🌿 Git & GitHub
```

Résolution possible, en conservant le style du dépôt :

```markdown
# 🌿 Git & GitHub
```

Puis :

```bash
git add git/README.md
git commit -m "Fusionne la mise à jour du titre Git"
```

## Prévenir les conflits

- Mettez à jour votre branche souvent avec `main`.
- Découpez le travail : un guide, un dossier, une responsabilité.
- Évitez de reformater tout un fichier si vous ne changez que quelques lignes.
- Communiquez lorsqu'un fichier central (`Readme.md`) est en cours de modification.

## Bonnes pratiques

- Relisez le fichier entier après résolution, pas seulement la zone en conflit.
- Lancez une vérification simple : liens, titres, rendu Markdown.
- Faites un commit de fusion clair, sans mélanger d'autres changements.
- En cas de doute, `git merge --abort` et recommencez calmement.

## Pièges courants

- Committer en laissant les marqueurs de conflit dans le fichier.
- Utiliser `--ours` ou `--theirs` sans relire le résultat.
- Résoudre le conflit puis oublier `git add`.
- Faire `git rebase --continue` alors qu'un fichier n'est pas indexé.

[← Retour à l'index Git](./README.md)
