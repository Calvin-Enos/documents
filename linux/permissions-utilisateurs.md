# Permissions et utilisateurs Linux

Linux contrôle l'accès aux fichiers via un propriétaire, un groupe et des droits de lecture, d'écriture et d'exécution. Ce guide montre comment lire, modifier et auditer ces droits.

## Lire les permissions

```bash
ls -l /etc/passwd
# -rw-r--r-- 1 root root 2891 déc.  1 10:00 /etc/passwd
```

| Caractère | Signification |
| --- | --- |
| `-` | Fichier ordinaire |
| `d` | Répertoire |
| `l` | Lien symbolique |
| `r` | Lecture |
| `w` | Écriture |
| `x` | Exécution (ou traversée pour un répertoire) |

Les trois triplets concernent le propriétaire, le groupe, puis les autres utilisateurs.

## Notation octale

| Droit | Valeur |
| --- | --- |
| `r` | 4 |
| `w` | 2 |
| `x` | 1 |

```bash
chmod 644 notes.txt     # rw-r--r--
chmod 755 script.sh     # rwxr-xr-x
chmod 600 ~/.ssh/id_ed25519
chmod 700 ~/.ssh
```

| Mode | Usage courant |
| --- | --- |
| `644` | Fichier lisible par tous, modifiable par le propriétaire |
| `755` | Script ou répertoire accessible |
| `600` | Fichier privé (clé, secret) |
| `700` | Répertoire privé |
| `640` | Fichier lisible par le groupe, fermé aux autres |

## Notation symbolique

```bash
chmod u+x deploy.sh          # ajoute l'exécution au propriétaire
chmod g-w partage.txt        # retire l'écriture au groupe
chmod o-rwx secret.txt       # ferme l'accès aux autres
chmod -R u+rwX,go-rwx data/  # X n'ajoute x que si c'est déjà un exécutable ou un dossier
```

## Propriétaire et groupe

```bash
sudo chown alice fichier.txt
sudo chown alice:www-data /var/www/app
sudo chown -R www-data:www-data /var/www/html
chgrp developers projet/
```

## Utilisateurs et groupes

```bash
sudo adduser bob
sudo usermod -aG sudo bob          # Debian/Ubuntu
sudo usermod -aG docker bob
id bob
getent passwd bob
sudo passwd -l bob                 # verrouiller le mot de passe
sudo deluser --remove-home bob
```

Fichiers importants :

| Fichier | Rôle |
| --- | --- |
| `/etc/passwd` | Comptes et shells |
| `/etc/shadow` | Empreintes de mots de passe (root uniquement) |
| `/etc/group` | Groupes et membres |
| `/etc/sudoers` | Règles `sudo` (éditer avec `visudo`) |

## sudo

```bash
sudo -l                 # commandes autorisées
sudo -u www-data whoami
sudo visudo             # édition sûre de /etc/sudoers
```

Exemple de règle limitée dans `/etc/sudoers.d/deploy` :

```text
deploy ALL=(root) NOPASSWD: /bin/systemctl reload nginx
```

## umask

`umask` définit les droits retirés à la création d'un fichier.

```bash
umask
# 0022  → fichiers 644, répertoires 755
umask 027
```

## ACL (aperçu)

Quand les droits Unix classiques ne suffisent pas :

```bash
sudo apt install acl
setfacl -m u:alice:rw rapport.txt
getfacl rapport.txt
setfacl -x u:alice rapport.txt
```

## Bits spéciaux

| Bit | Effet |
| --- | --- |
| setuid (`4xxx`) | Le programme s'exécute avec les droits du propriétaire |
| setgid (`2xxx`) | Hérite du groupe ; sur un dossier, les nouveaux fichiers prennent le groupe du dossier |
| sticky (`1xxx`) | Dans un dossier partagé, seul le propriétaire peut supprimer son fichier (`/tmp`) |

```bash
chmod 1777 /tmp
chmod 2775 /srv/projet
ls -ld /tmp /srv/projet
```

## Bonnes pratiques

- Donnez le minimum de droits nécessaire.
- Protégez les clés SSH : `chmod 700 ~/.ssh` et `chmod 600` pour les clés privées.
- Évitez `chmod 777` : c'est rarement justifié et souvent dangereux.
- Ajoutez un utilisateur à un groupe avec `-aG` pour ne pas écraser ses groupes existants.
- Vérifiez les droits d'un service web : le processus n'a pas besoin d'être propriétaire en écriture de tout le code.

## Pièges courants

- Oublier `x` sur un répertoire empêche d'y entrer, même avec `r`.
- `chown -R` sur un mauvais chemin peut casser un système.
- Un script sans `chmod +x` peut quand même être lancé via `bash script.sh`.
- Modifier `/etc/sudoers` sans `visudo` peut bloquer `sudo` en cas d'erreur de syntaxe.

## Exemple concret : dossier d'application web

```bash
sudo mkdir -p /var/www/app
sudo chown -R deploy:www-data /var/www/app
sudo find /var/www/app -type d -exec chmod 2755 {} \;
sudo find /var/www/app -type f -exec chmod 0644 {} \;
sudo chmod 0750 /var/www/app/bin/start.sh
```

[← Retour à l'index Linux](./README.md)
