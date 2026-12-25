# Branches et workflows Git

Une branche est une ligne de développement indépendante. Elle permet de préparer une fonctionnalité, un correctif ou une documentation sans perturber `main`.

## Gérer les branches

```bash
git branch                         # lister les branches locales
git branch -a                      # locales et distantes
git switch -c cursor/guide-git     # créer et basculer
git switch main
git branch -d cursor/guide-git     # supprimer une branche fusionnée
git branch -D cursor/brouillon     # suppression forcée
```

Pousser une nouvelle branche :

```bash
git push -u origin cursor/guide-git
```

## Fusionner

```bash
git switch main
git pull origin main
git merge cursor/guide-git
```

| Type de fusion | Résultat |
| --- | --- |
| Fast-forward | `main` avance simplement jusqu'au dernier commit de la branche |
| Merge commit | Git crée un commit de fusion avec deux parents |
| Conflit | La fusion s'arrête jusqu'à résolution manuelle |

## Rebaser

Le rebase rejoue vos commits au-dessus d'une autre base, pour un historique plus linéaire.

```bash
git switch cursor/guide-git
git fetch origin
git rebase origin/main
```

Si un conflit apparaît :

```bash
# corriger les fichiers, puis :
git add fichier-corrige.md
git rebase --continue
# ou abandonner :
git rebase --abort
```

Ne rebasez pas une branche déjà partagée et utilisée par d'autres, sauf accord explicite : le rebase réécrit les identifiants de commits.

## Workflow simple recommandé

1. Partir de `main` à jour.
2. Créer une branche descriptive : `cursor/ajout-guide-ssh`.
3. Committer régulièrement.
4. Pousser la branche et ouvrir une pull request.
5. Corriger selon la revue.
6. Fusionner dans `main`, puis supprimer la branche.

```bash
git switch main
git pull origin main
git switch -c cursor/ajout-guide-ssh
# ... modifications ...
git add tutoriels/configurer-ssh-github.md
git commit -m "Ajoute le tutoriel de configuration SSH GitHub"
git push -u origin cursor/ajout-guide-ssh
```

## Workflows d'équipe

| Workflow | Principe | Adapté à |
| --- | --- | --- |
| Trunk-based | Branches très courtes vers `main` | Équipes avec CI rapide |
| GitHub Flow | Une branche par sujet, PR, fusion | Documentation et produits web |
| Git Flow | `develop`, `release`, `hotfix` | Livraisons versionnées plus lourdes |

Pour ce dépôt de documentation, GitHub Flow suffit : `main` reste publiable, chaque contribution passe par une branche et une pull request.

## Mettre à jour une branche de travail

```bash
git switch cursor/ajout-guide-ssh
git fetch origin
git merge origin/main
# ou :
git rebase origin/main
```

## Branches distantes

```bash
git fetch origin
git switch -c cursor/guide-git origin/cursor/guide-git
git push origin --delete cursor/ancienne-branche
```

## Bonnes pratiques

- Nommez les branches clairement : `cursor/fix-liens-linux`, `feature/api-auth`.
- Gardez les branches courtes pour limiter les conflits.
- Mettez à jour votre branche avant d'ouvrir ou de finaliser une PR.
- Supprimez les branches fusionnées pour garder le dépôt lisible.
- Protégez `main` : pas de push direct si le projet est collaboratif.

## Pièges courants

- Travailler directement sur `main` puis découvrir un conflit au moment du push.
- Rebaser une branche déjà poussée et forcer le push sans prévenir l'équipe.
- Fusionner `main` dans une branche avec des fichiers non commités.
- Oublier `-u` au premier push : les commandes suivantes ne savent pas quelle branche distante suivre.

[← Retour à l'index Git](./README.md)
