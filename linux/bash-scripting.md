# Scripts Bash

Bash permet d'automatiser des tâches d'administration : sauvegardes, contrôles, déploiements simples. Ce guide couvre les bases pour écrire des scripts lisibles et plus sûrs.

## Premier script

```bash
#!/usr/bin/env bash
set -euo pipefail

echo "Hôte : $(hostname)"
echo "Date : $(date --iso-8601=seconds)"
```

```bash
chmod +x bonjour.sh
./bonjour.sh
```

| Option | Effet |
| --- | --- |
| `set -e` | Arrête le script si une commande échoue |
| `set -u` | Erreur si une variable non définie est utilisée |
| `set -o pipefail` | Un pipeline échoue si une commande du tube échoue |
| `set -x` | Affiche les commandes exécutées (debug) |

## Variables et arguments

```bash
#!/usr/bin/env bash
set -euo pipefail

nom="${1:-monde}"
readonly APP_ENV="${APP_ENV:-production}"

echo "Bonjour, ${nom}"
echo "Environnement : ${APP_ENV}"
echo "Nombre d'arguments : $#"
echo "Nom du script : $0"
```

Toujours entourer les variables de guillemets : `"$fichier"`.

## Conditions

```bash
if [[ -f /etc/nginx/nginx.conf ]]; then
  echo "Nginx est installé"
elif command -v apache2 >/dev/null; then
  echo "Apache est présent"
else
  echo "Aucun serveur web détecté"
fi

if [[ "$USER" == "root" ]]; then
  echo "Évitez d'exécuter ce script en root" >&2
  exit 1
fi
```

| Test | Signification |
| --- | --- |
| `-f fichier` | Fichier ordinaire existant |
| `-d dossier` | Répertoire existant |
| `-z "$var"` | Chaîne vide |
| `-n "$var"` | Chaîne non vide |
| `-x fichier` | Fichier exécutable |
| `[[ "$a" == "$b" ]]` | Égalité de chaînes |

## Boucles

```bash
for service in nginx ssh cron; do
  systemctl is-active --quiet "$service" && echo "$service : actif" || echo "$service : inactif"
done

while IFS= read -r ligne; do
  echo "Ligne : $ligne"
done < /etc/hosts

compteur=1
while (( compteur <= 3 )); do
  echo "Essai ${compteur}"
  ((compteur++))
done
```

## Fonctions

```bash
log() {
  printf '[%s] %s\n' "$(date '+%F %T')" "$*"
}

require_cmd() {
  if ! command -v "$1" >/dev/null 2>&1; then
    log "Commande manquante : $1"
    exit 1
  fi
}

require_cmd curl
log "curl est disponible"
```

## Codes de retour et erreurs

```bash
if ! curl -fsS https://example.com >/dev/null; then
  echo "Le site ne répond pas" >&2
  exit 2
fi
```

```bash
nettoyer() {
  rm -f /tmp/mon-script.$$
}
trap nettoyer EXIT
```

## Exemple concret : sauvegarde d'un répertoire

```bash
#!/usr/bin/env bash
set -euo pipefail

SOURCE="${1:-/var/www/app}"
DEST="${2:-/var/backups/app}"
STAMP="$(date +%F-%H%M%S)"
ARCHIVE="${DEST}/app-${STAMP}.tar.gz"

if [[ ! -d "$SOURCE" ]]; then
  echo "Source introuvable : $SOURCE" >&2
  exit 1
fi

mkdir -p "$DEST"
tar -czf "$ARCHIVE" -C "$(dirname "$SOURCE")" "$(basename "$SOURCE")"
echo "Archive créée : $ARCHIVE"

# Conserver uniquement les 7 archives les plus récentes
ls -1t "${DEST}"/app-*.tar.gz | tail -n +8 | xargs -r rm -f
```

## Bonnes pratiques

- Commencez par `#!/usr/bin/env bash` et `set -euo pipefail`.
- Validez les arguments et affichez un usage clair.
- Journalisez sur la sortie d'erreur (`>&2`) les messages d'échec.
- Utilisez des chemins absolus dans les tâches planifiées (`cron`, systemd).
- Testez d'abord avec `bash -n script.sh` (syntaxe) puis `bash -x script.sh` (trace).

## Pièges courants

- `for f in $(ls)` casse dès qu'un nom contient un espace. Utilisez `for f in ./*`.
- `[ $var = oui ]` échoue si `var` est vide. Préférez `[[ "$var" == "oui" ]]`.
- Un pipeline sans `pipefail` peut masquer l'échec de la première commande.
- `cd` dans un script sans vérifier le succès peut faire exécuter la suite au mauvais endroit.

```bash
cd /var/www/app || exit 1
```

[← Retour à l'index Linux](./README.md)
