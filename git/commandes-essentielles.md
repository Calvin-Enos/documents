# Commandes essentielles Git

Git enregistre l'historique d'un projet sous forme de commits. Ce guide présente le cycle de travail local et la synchronisation avec un dépôt distant.

## Configuration initiale

```bash
git --version
git config --global user.name "Prenom Nom"
git config --global user.email "prenom.nom@example.com"
git config --global init.defaultBranch main
git config --global core.editor "nano"
git config --list --show-origin
```

Pour un dépôt précis, omettez `--global` afin de surcharger la configuration locale.

## Créer ou cloner un dépôt

```bash
git init
git clone git@github.com:Calvin-Enos/documents.git
git clone https://github.com/Calvin-Enos/documents.git
```

Pour un dépôt volumineux dont vous n'avez besoin que de certains dossiers, utilisez un [clone partiel avec sparse-checkout](sparse-checkout.md).

## Cycle quotidien

```bash
git status
git diff                      # modifications non indexées
git diff --staged             # modifications déjà indexées
git add Readme.md
git add linux/                # indexer un dossier
git add -p                    # indexer par morceaux
git commit -m "Ajoute le guide des commandes Linux"
git log --oneline --graph --decorate -n 15
```

| Zone | Rôle |
| --- | --- |
| Répertoire de travail | Fichiers que vous modifiez |
| Index (staging) | Modifications préparées pour le prochain commit |
| Dépôt local | Historique des commits |
| Dépôt distant | Copie partagée (`origin`) |

## Inspecter l'historique

```bash
git log --oneline
git log -p -- linux/commandes-essentielles.md
git show HEAD
git blame CONTRIBUTING.md
git shortlog -sn
```

## Annuler sans perdre le fil

```bash
git restore fichier.md                 # annuler les modifications non indexées
git restore --staged fichier.md        # retirer de l'index, garder le fichier
git commit --amend -m "Message corrigé" # uniquement si le commit n'est pas poussé
git revert HEAD                        # créer un commit qui inverse le dernier
```

`git reset --hard` réécrit l'état local et peut faire perdre du travail. Réservez-le aux cas où vous êtes certain de ne plus avoir besoin des modifications.

## Dépôts distants

```bash
git remote -v
git fetch origin
git pull origin main
git push -u origin main
git push origin cursor/ma-branche
```

| Commande | Effet |
| --- | --- |
| `fetch` | Récupère les commits distants sans fusionner |
| `pull` | `fetch` puis fusion (ou rebase selon la config) |
| `push` | Envoie les commits locaux |

## Fichiers ignorés

Exemple de `.gitignore` :

```gitignore
*.log
.env
node_modules/
__pycache__/
.venv/
dist/
```

```bash
git check-ignore -v .env
git rm --cached secret.env    # cesser de suivre un fichier déjà indexé
```

## Exemple concret : premier envoi

```bash
mkdir mon-projet && cd mon-projet
git init
printf '# Mon projet\n' > Readme.md
git add Readme.md
git commit -m "Initialise le projet"
git branch -M main
git remote add origin git@github.com:utilisateur/mon-projet.git
git push -u origin main
```

## Bonnes pratiques

- Faites des commits petits et cohérents, avec un message à l'impératif.
- Relisez `git status` et `git diff` avant chaque commit.
- Ne committez jamais de secrets (`.env`, clés privées, jetons).
- Tirez les changements distants avant de pousser un travail partagé.
- Utilisez `.gitignore` dès le début du projet.

## Pièges courants

- `git add .` peut indexer des fichiers temporaires si `.gitignore` est incomplet.
- `git commit --amend` après un `push` oblige à un push forcé.
- Un `git pull` avec des modifications locales non commitées peut créer un conflit.
- Confondre `restore` (fichiers) et `revert` (commits déjà dans l'historique).

[← Retour à l'index Git](./README.md)
