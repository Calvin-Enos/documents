# Gestionnaires de paquets

Un gestionnaire de paquets installe, met à jour et supprime des logiciels en gérant les dépendances. Chaque écosystème a le sien : système, Python, Node.js, etc.

## Vue d'ensemble

| Écosystème | Outil | Fichier de manifeste |
| --- | --- | --- |
| Debian / Ubuntu | `apt` | système |
| Fedora / RHEL | `dnf` | système |
| macOS | Homebrew (`brew`) | `Brewfile` |
| Python | `pip` / `venv` | `requirements.txt`, `pyproject.toml` |
| Node.js | `npm` | `package.json`, `package-lock.json` |
| Rust | `cargo` | `Cargo.toml` |
| Conteneurs | registre d'images | `Dockerfile`, tag |

## apt (Debian / Ubuntu)

```bash
sudo apt update
sudo apt upgrade
apt search ripgrep
apt show nginx
sudo apt install nginx
sudo apt remove nginx
sudo apt autoremove
apt list --installed | head
```

| Commande | Rôle |
| --- | --- |
| `apt update` | Rafraîchir la liste des paquets |
| `apt upgrade` | Mettre à jour les paquets installés |
| `apt install` | Installer |
| `apt remove` | Désinstaller en gardant parfois la config |
| `apt purge` | Désinstaller et retirer la configuration |

`apt update` ne met pas à jour les logiciels : il met à jour l'index.

## Python : venv et pip

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install requests
pip install -r requirements.txt
pip freeze > requirements.txt
deactivate
```

N'installez pas les dépendances d'un projet dans le Python système.

## Node.js : npm

```bash
node --version
npm --version
npm init -y
npm install express
npm install --save-dev typescript
npm ci
npm outdated
npm audit
```

`npm ci` installe exactement le lockfile, utile en CI.

## Homebrew (macOS / Linux)

```bash
brew update
brew install jq
brew upgrade
brew list
```

## Bonnes pratiques

- Préférez le gestionnaire officiel de la distribution pour les services système.
- Verrouillez les versions applicatives (`requirements.txt`, `package-lock.json`).
- Lisez ce qu'un script d'installation distant va exécuter avant de le lancer.
- Mettez à jour régulièrement, surtout les correctifs de sécurité.
- Supprimez les paquets devenus inutiles.

## Pièges courants

- `curl ... | sudo bash` sans relecture.
- Mélanger `pip` système et `apt` pour la même bibliothèque Python.
- Oublier de committer le lockfile.
- `sudo pip install` qui casse des outils de la distribution.
- Ajouter un dépôt tiers sans vérifier sa provenance.

## Exemple : préparer un poste de documentation

```bash
sudo apt update
sudo apt install git python3 python3-venv jq ripgrep
git --version
python3 --version
```

[← Retour à l'index Outils](./README.md)
