# Utilitaires CLI modernes

Plusieurs outils récents remplacent avantageusement des commandes classiques pour la recherche, la lecture et le traitement de données. Ils restent optionnels : les commandes POSIX suffisent, mais ceux-ci font gagner du temps.

## Installation (Debian / Ubuntu)

```bash
sudo apt update
sudo apt install ripgrep fd-find bat fzf jq
```

Sur Debian/Ubuntu, `fd` s'appelle souvent `fdfind` et `bat` peut s'appeler `batcat`.

```bash
mkdir -p ~/.local/bin
ln -sf "$(command -v fdfind)" ~/.local/bin/fd
ln -sf "$(command -v batcat)" ~/.local/bin/bat
```

## Tableau de correspondance

| Besoin | Classique | Moderne |
| --- | --- | --- |
| Chercher du texte | `grep -R` | `rg` |
| Chercher des fichiers | `find` | `fd` |
| Lire un fichier | `cat` / `less` | `bat` |
| Filtrer interactivement | — | `fzf` |
| Traiter du JSON | `python` | `jq` |
| Lister un dossier | `ls` | `eza` / `lsd` (optionnel) |

## ripgrep (`rg`)

```bash
rg "systemd" linux/
rg -n "README" --glob '*.md'
rg -i "postgresql" bases-de-donnees/
rg --files | rg 'README.md$'
```

`rg` ignore par défaut `.git` et respecte souvent `.gitignore`.

## fd

```bash
fd README
fd -e md linux/
fd -t f -e yml
```

## bat

```bash
bat Readme.md
bat -n linux/commandes-essentielles.md
```

`bat` ajoute coloration et numéros de ligne. Pour un tube simple, `cat` reste adapté.

## fzf

```bash
# Ouvrir un fichier Markdown choisi interactivement
fd -e md | fzf

# Rechercher dans l'historique (souvent déjà intégré)
# Ctrl+R si le binding fzf est installé
```

Exemple d'usage avec Git :

```bash
git branch | fzf | xargs git switch
```

## jq

```bash
echo '{"domaine":"linux","guides":4}' | jq .
curl -sS https://api.example.com/articles | jq '.[].titre'
jq '.guides[] | select(.publie == true) | .titre' index.json
```

| Filtre | Effet |
| --- | --- |
| `.` | Identité |
| `.champ` | Extraire un champ |
| `.[]` | Itérer un tableau |
| `select(...)` | Filtrer |
| `length` | Taille |

## Autres outils utiles

```bash
# Espace disque interactif
ncdu /var

# Remplacement de sed pour des cas simples
sd 'ancien' 'nouveau' fichier.txt

# Compter, trier, dédoublonner
sort fichier.txt | uniq -c | sort -nr
```

## Bonnes pratiques

- Installez ces outils sur votre poste ; ne supposez pas qu'ils existent sur chaque serveur.
- Dans un script portable, préférez `grep`, `find` et `python`/`jq` selon la disponibilité.
- Vérifiez le nom réel de la commande (`fdfind`, `batcat`).
- Combinez `rg` et `fzf` pour naviguer dans une documentation Markdown.

## Pièges courants

- Script qui échoue en production parce que `rg` n'est pas installé.
- `jq` sur un JSON invalide : lisez d'abord un extrait brut.
- Alias `cat=bat` qui casse un script attendant une sortie sans décoration.
- `fd` trop large lancé à la racine du système.

[← Retour à l'index Outils](./README.md)
