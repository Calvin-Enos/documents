# Commandes essentielles Linux

Ce guide regroupe les commandes Linux les plus utiles pour se déplacer, inspecter un système, manipuler des fichiers et diagnostiquer un problème courant.

## Navigation et fichiers

```bash
pwd                         # répertoire courant
ls -lah                     # liste détaillée, y compris les fichiers cachés
cd /var/log                 # changer de répertoire
cd -                        # revenir au répertoire précédent
mkdir -p projets/app/src    # créer une arborescence
cp -a source/ dest/         # copie récursive en conservant les attributs
mv ancien.txt nouveau.txt   # déplacer ou renommer
rm -i fichier.txt           # suppression interactive
```

| Commande | Usage typique |
| --- | --- |
| `ls -lah` | Voir tailles, droits et fichiers cachés |
| `find` | Rechercher par nom, type, date ou taille |
| `du -sh *` | Mesurer l'espace occupé |
| `df -h` | Voir l'espace libre des systèmes de fichiers |
| `file` | Identifier le type réel d'un fichier |

### Recherche

```bash
find /etc -name "*.conf" -type f
find . -type f -mtime -1          # fichiers modifiés depuis 24 h
find /var -type f -size +100M     # fichiers de plus de 100 Mo
grep -RIn "Listen" /etc/nginx     # recherche récursive avec numéros de ligne
```

## Lecture et édition

```bash
cat /etc/os-release
less /var/log/syslog              # q pour quitter
head -n 20 application.log
tail -n 50 application.log
tail -f /var/log/nginx/error.log  # suivi en direct
wc -l access.log                  # compter les lignes
```

Pour éditer un fichier système, préférez un éditeur connu (`nano`, `vim`) et une copie de sauvegarde :

```bash
sudo cp /etc/ssh/sshd_config /etc/ssh/sshd_config.bak
sudo nano /etc/ssh/sshd_config
```

## Processus et ressources

```bash
ps aux | grep nginx
top                               # ou htop si disponible
pgrep -a python
kill 1234                         # demande d'arrêt propre (SIGTERM)
kill -9 1234                      # arrêt forcé, en dernier recours
free -h
uptime
```

| Signal | Effet |
| --- | --- |
| `SIGTERM` (15) | Arrêt propre, signal par défaut de `kill` |
| `SIGHUP` (1) | Souvent utilisé pour recharger une configuration |
| `SIGKILL` (9) | Arrêt immédiat, sans nettoyage |

## Disques et archives

```bash
df -hT
du -xh --max-depth=1 /var | sort -h
lsblk
tar -czf sauvegarde.tar.gz /etc/nginx
tar -tzf sauvegarde.tar.gz        # lister le contenu
tar -xzf sauvegarde.tar.gz -C /tmp
```

## Réseau de base

```bash
ip addr
ip route
ss -tulpn                         # ports en écoute
ping -c 4 1.1.1.1
curl -I https://example.com
```

## Utilisateurs et droits (aperçu)

```bash
whoami
id
sudo -l
chmod 640 fichier.txt
```

Le détail des droits est traité dans [Permissions et utilisateurs](permissions-utilisateurs.md).

## Bonnes pratiques

- Lisez le manuel d'une commande avec `man ls` ou un résumé avec `ls --help`.
- Utilisez `rm -i` ou vérifiez le chemin avant une suppression récursive.
- Préférez `ss` à `netstat` sur les systèmes récents.
- Redirigez les sorties utiles : `commande > sortie.txt 2> erreurs.txt`.
- Travaillez avec un utilisateur non root, et `sudo` seulement lorsque c'est nécessaire.

## Pièges courants

- `rm -rf /chemin/` avec une variable vide peut supprimer trop large.
- `>` écrase un fichier ; `>>` ajoute à la fin.
- Un `grep` sans guillemets peut être interprété par le shell.
- `kill -9` empêche le processus de fermer proprement fichiers et sockets.

## Exemple concret : trouver ce qui remplit le disque

```bash
df -h /
sudo du -xh --max-depth=1 /var | sort -h
sudo find /var/log -type f -size +50M -printf '%s %p\n' | sort -n
```

[← Retour à l'index Linux](./README.md)
