# Les 15 premières configurations à faire juste après l'installation de Linux pour la sécurité

Juste après l'installation, un système Linux est souvent trop ouvert : compte `root` utilisable, SSH par mot de passe, services inutiles, journaux volatils. Ce guide propose **15 configurations concrètes**, dans un ordre logique, pour réduire la surface d'attaque dès les premières minutes.

Les commandes ciblent Debian/Ubuntu. L'équivalent RHEL/Fedora est indiqué lorsqu'il diffère. Adaptez les noms d'utilisateurs, d'hôtes et de ports à votre machine. Conservez un accès console (fournisseur, hyperviseur ou clavier local) pendant toute la procédure.

## Tableau récapitulatif

| N° | Étape | Objectif | Commande clé |
| --- | --- | --- | --- |
| 1 | Mettre à jour le système et activer les correctifs automatiques | Fermer les failles déjà connues | `sudo apt update && sudo apt full-upgrade` |
| 2 | Créer un utilisateur non-root avec `sudo` | Travailler sans session `root` permanente | `sudo adduser alice && sudo usermod -aG sudo alice` |
| 3 | Configurer l'authentification SSH par clé Ed25519 | Remplacer le mot de passe SSH par une clé | `ssh-keygen -t ed25519` |
| 4 | Durcir `sshd` | Interdire root, limiter les essais, n'autoriser que les comptes prévus | `sudo sshd -t && sudo systemctl reload ssh` |
| 5 | Activer le pare-feu (refus d'entrée par défaut) | N'exposer que les ports nécessaires | `sudo ufw default deny incoming && sudo ufw enable` |
| 6 | Installer Fail2ban (ou `sshguard`) | Freiner les attaques par force brute | `sudo systemctl enable --now fail2ban` |
| 7 | Désactiver les services et ports inutiles | Réduire ce qui écoute sur le réseau | `sudo ss -tulnp` |
| 8 | Configurer NTP et le fuseau horaire | Horodatage fiable des logs et de TLS | `timedatectl status` |
| 9 | Renforcer le noyau via `sysctl` | Durcir le réseau et restreindre les infos noyau | `sudo sysctl --system` |
| 10 | Activer le contrôle d'accès obligatoire | AppArmor ou SELinux en mode contraignant | `sudo aa-status` / `getenforce` |
| 11 | Sécuriser les fichiers sensibles et `/tmp` | Empêcher la lecture ou l'exécution indésirable | `sudo chmod 640 /etc/shadow` |
| 12 | Journalisation persistante, rotation et audit | Conserver des traces exploitables | `sudo mkdir -p /var/log/journal` |
| 13 | Vérifier le chiffrement du disque et des sauvegardes | Protéger les données au repos | `lsblk -f` |
| 14 | Surveillance d'intégrité et audit de durcissement | Détecter une modification ou un rootkit | `sudo lynis audit system` |
| 15 | Sauvegardes automatiques, chiffrées et testées | Pouvoir restaurer après incident | `restic backup` / `borg create` |

Guides complémentaires : [permissions et utilisateurs](permissions-utilisateurs.md), [sécurisation SSH d'un serveur](../serveurs/securisation-ssh-serveur.md), [pare-feu et VPN](../reseaux/pare-feu-vpn.md), [sauvegardes et maintenance](../serveurs/sauvegardes-maintenance.md).

---

## 1. Mettre à jour le système et activer les mises à jour de sécurité automatiques

### Pourquoi c'est important

Une image d'installation contient souvent des paquets déjà corrigés dans les dépôts. Appliquer les mises à jour tout de suite, puis automatiser les correctifs de sécurité, ferme la fenêtre d'exposition la plus simple à exploiter.

### Commandes

**Debian / Ubuntu**

```bash
sudo apt update
sudo apt full-upgrade -y
sudo apt install -y unattended-upgrades apt-listchanges
sudo dpkg-reconfigure -plow unattended-upgrades
```

Vérifiez que les mises à jour automatiques sont bien demandées dans `/etc/apt/apt.conf.d/20auto-upgrades` :

```text
APT::Periodic::Update-Package-Lists "1";
APT::Periodic::Unattended-Upgrade "1";
```

Dans `/etc/apt/apt.conf.d/50unattended-upgrades`, laissez au minimum l'origine de sécurité activée, par exemple `${distro_id}:${distro_codename}-security`.

**RHEL / Fedora**

```bash
sudo dnf upgrade --refresh -y
sudo dnf install -y dnf-automatic
sudo systemctl enable --now dnf-automatic.timer
```

Dans `/etc/dnf/automatic.conf` :

```ini
[commands]
upgrade_type = security
apply_updates = yes
```

### Vérification

```bash
# Debian / Ubuntu
apt list --upgradable
sudo unattended-upgrade --dry-run
apt-config dump | grep -E 'Periodic::(Update-Package-Lists|Unattended-Upgrade)'

# RHEL / Fedora
dnf check-update
systemctl list-timers dnf-automatic.timer
```

Après un noyau ou une bibliothèque critique (`libc`), redémarrez pendant une fenêtre prévue :

```bash
sudo reboot
```

### Pièges à éviter

- Lancer `full-upgrade` sans espace disque suffisant (`df -h`).
- Automatiser les mises à jour **et** ignorer les redémarrages noyau : le correctif n'est actif qu'après reboot.
- Sur un serveur de production, lisez les notes de version avant une mise à niveau majeure de distribution.

---

## 2. Créer un utilisateur non-root avec privilèges `sudo`

### Pourquoi c'est important

Une session `root` permanente transforme chaque erreur en incident système. Un compte nominatif avec `sudo` laisse une trace, limite les droits au quotidien, et prépare la désactivation de la connexion SSH `root`.

### Commandes

**Debian / Ubuntu**

```bash
sudo adduser alice
sudo usermod -aG sudo alice
```

**RHEL / Fedora**

```bash
sudo useradd -m -s /bin/bash alice
sudo passwd alice
sudo usermod -aG wheel alice
```

Ouvrez ensuite une **nouvelle** session avec ce compte, puis vérifiez `sudo` avant de quitter `root` :

```bash
su - alice
id
sudo -l
```

### Vérification

```bash
getent passwd alice
id alice
# Debian/Ubuntu : le groupe sudo doit apparaître
# RHEL/Fedora   : le groupe wheel doit apparaître
sudo -l -U alice
```

### Pièges à éviter

- Oublier `-a` dans `usermod -aG` : sans `-a`, les groupes existants sont écrasés.
- Travailler encore en `root` « pour aller plus vite » après avoir créé le compte.
- Donner `NOPASSWD` à tout le monde dans `/etc/sudoers`. Éditez ce fichier uniquement avec `visudo`.

Voir aussi [Permissions et utilisateurs](permissions-utilisateurs.md).

---

## 3. Configurer l'authentification SSH par clé Ed25519

### Pourquoi c'est important

Un mot de passe SSH se devine, se réutilise ou se capture. Une clé Ed25519, protégée par une phrase de passe côté poste, est le prérequis pour désactiver ensuite l'authentification par mot de passe.

Générez la clé **sur votre poste d'administration**, jamais en laissant la clé privée sur le serveur.

### Commandes

Sur le poste client :

```bash
ssh-keygen -t ed25519 -C "alice@poste-admin"
# Acceptez le chemin par défaut, puis saisissez une phrase de passe
ssh-copy-id -i ~/.ssh/id_ed25519.pub alice@serveur.example.com
```

Si `ssh-copy-id` n'est pas disponible, copiez la clé publique à la main :

```bash
ssh alice@serveur.example.com 'mkdir -p ~/.ssh && chmod 700 ~/.ssh'
cat ~/.ssh/id_ed25519.pub | ssh alice@serveur.example.com 'cat >> ~/.ssh/authorized_keys && chmod 600 ~/.ssh/authorized_keys'
```

### Vérification

**Gardez la session actuelle ouverte.** Dans un **second terminal**, testez la connexion par clé :

```bash
ssh -i ~/.ssh/id_ed25519 -o IdentitiesOnly=yes alice@serveur.example.com
```

Sur le serveur :

```bash
ls -ld ~/.ssh
ls -l ~/.ssh/authorized_keys
# ~/.ssh          → drwx------
# authorized_keys → -rw-------
```

### Pièges à éviter

- **Toujours tester la connexion SSH par clé dans un second terminal avant de désactiver l'authentification par mot de passe.**
- Copier la clé **privée** (`id_ed25519`) sur le serveur ou dans un ticket.
- Permissions trop ouvertes : OpenSSH ignore souvent `authorized_keys` si `~/.ssh` est lisible par d'autres.
- Perdre la phrase de passe de la clé sans copie de secours hors ligne.

---

## 4. Durcir la configuration SSH

### Pourquoi c'est important

Même avec une clé en place, `sshd` peut encore accepter `root`, les mots de passe, ou un nombre illimité d'essais. Un fichier de durcissement réduit ces portes, à condition de **valider la syntaxe** et de **retester une nouvelle connexion**.

### Commandes

Sauvegardez la configuration, puis créez un fichier dédié (Debian/Ubuntu et distributions qui incluent `sshd_config.d`) :

```bash
sudo cp -a /etc/ssh/sshd_config /etc/ssh/sshd_config.bak
sudo nano /etc/ssh/sshd_config.d/00-hardening.conf
```

Contenu recommandé (adaptez `AllowUsers` à vos comptes réels) :

```text
PermitRootLogin no
PubkeyAuthentication yes
PasswordAuthentication no
KbdInteractiveAuthentication no
MaxAuthTries 3
LoginGraceTime 30
X11Forwarding no
AllowUsers alice
ClientAliveInterval 300
ClientAliveCountMax 2
```

Si votre distribution n'utilise pas `sshd_config.d`, placez les mêmes directives dans `/etc/ssh/sshd_config`. OpenSSH retient la **première** valeur lue : un fichier `00-hardening.conf` passe avant `50-cloud-init.conf`. Sur Ubuntu cloud, vérifiez quand même `50-cloud-init.conf` s'il force encore `PasswordAuthentication yes`.

Validez **avant** de recharger :

```bash
sudo sshd -t
```

Puis rechargez le service :

```bash
# Debian / Ubuntu
sudo systemctl reload ssh

# RHEL / Fedora
sudo systemctl reload sshd
```

### Vérification

Toujours depuis la session déjà ouverte, puis dans un **nouveau** terminal :

```bash
sudo sshd -T | grep -Ei 'permitrootlogin|passwordauthentication|pubkeyauthentication|maxauthtries|allowusers'
ssh -i ~/.ssh/id_ed25519 alice@serveur.example.com
```

Une tentative `ssh root@serveur.example.com` doit être refusée. Une connexion par mot de passe aussi.

### Pièges à éviter

- Recharger `sshd` sans `sshd -t` : une faute de syntaxe peut empêcher les nouvelles connexions.
- Désactiver `PasswordAuthentication` **avant** d'avoir réussi une connexion par clé dans un second terminal.
- Oublier d'ajouter un nouveau compte dans `AllowUsers` après sa création.
- Changer le port SSH sans ouvrir d'abord ce port dans le pare-feu.

Détail complémentaire : [Sécurisation SSH d'un serveur](../serveurs/securisation-ssh-serveur.md).

---

## 5. Activer et configurer le pare-feu

### Pourquoi c'est important

Un service qui écoute n'a pas à être joignable depuis tout Internet. La politique saine est **refus des connexions entrantes par défaut**, puis ouverture explicite des ports utiles (SSH, éventuellement HTTP/HTTPS).

**Autorisez SSH avant d'activer le pare-feu**, surtout sur une machine distante.

### Commandes

**Debian / Ubuntu — UFW**

```bash
sudo apt install -y ufw
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow OpenSSH
# Si le serveur publie un site :
# sudo ufw allow 80/tcp
# sudo ufw allow 443/tcp
sudo ufw enable
```

Pour limiter SSH à une adresse d'administration :

```bash
sudo ufw allow from 203.0.113.10 to any port 22 proto tcp
```

**RHEL / Fedora — firewalld**

```bash
sudo systemctl enable --now firewalld
sudo firewall-cmd --permanent --add-service=ssh
sudo firewall-cmd --permanent --remove-service=dhcpv6-client   # seulement si inutile
sudo firewall-cmd --reload
```

**nftables (aperçu, si vous gérez les règles vous-même)**

```bash
sudo nft list ruleset
```

Ne réécrivez le ruleset à la main que si vous maîtrisez la syntaxe et disposez d'un accès console.

### Vérification

```bash
# Debian / Ubuntu
sudo ufw status verbose
# Default: deny (incoming), allow (outgoing)

# RHEL / Fedora
sudo firewall-cmd --list-all
sudo firewall-cmd --get-default-zone

# Dans tous les cas
sudo ss -tulnp
```

Depuis une autre machine, SSH doit répondre ; un port non ouvert doit être filtré.

### Pièges à éviter

- Activer UFW ou firewalld **avant** d'autoriser SSH : vous vous enfermez dehors.
- Ouvrir `0.0.0.0/0` sur une base de données ou une interface d'admin.
- Empiler UFW, firewalld et des règles nftables contradictoires.
- Oublier IPv6 si le serveur a une adresse IPv6 publique.

Voir aussi [Pare-feu et VPN](../reseaux/pare-feu-vpn.md).

---

## 6. Installer et configurer Fail2ban (ou `sshguard`)

### Pourquoi c'est important

Même avec des clés, SSH reçoit des tentatives automatisées. Fail2ban (ou `sshguard`) lit les journaux et bannit temporairement les adresses trop insistantes. C'est un complément au durcissement SSH, pas un substitut.

### Commandes

**Debian / Ubuntu**

```bash
sudo apt install -y fail2ban
sudo cp /etc/fail2ban/jail.conf /etc/fail2ban/jail.local
sudo nano /etc/fail2ban/jail.local
```

Dans `jail.local`, activez au minimum la prison SSH :

```ini
[sshd]
enabled  = true
backend  = systemd
maxretry = 4
findtime = 10m
bantime  = 1h
```

```bash
sudo systemctl enable --now fail2ban
```

**Fedora**

```bash
sudo dnf install -y fail2ban
sudo systemctl enable --now fail2ban
```

**RHEL** (Fail2ban est fourni par EPEL)

```bash
sudo dnf install -y epel-release
sudo dnf install -y fail2ban
sudo systemctl enable --now fail2ban
```

**Alternative légère : sshguard**

```bash
# Debian / Ubuntu
sudo apt install -y sshguard
sudo systemctl enable --now sshguard

# Fedora
sudo dnf install -y sshguard
sudo systemctl enable --now sshguard

# RHEL (souvent via EPEL)
# sudo dnf install -y epel-release sshguard
```

N'installez pas Fail2ban **et** sshguard en même temps : ils se marchent dessus.

### Vérification

```bash
sudo fail2ban-client status
sudo fail2ban-client status sshd
sudo journalctl -u fail2ban --since today
```

### Pièges à éviter

- Bannir votre propre adresse après des tests trop nombreux : ajoutez-la dans `ignoreip`.
- Compter sur Fail2ban alors que SSH accepte encore les mots de passe sur Internet.
- Un `bantime` trop long sans accès console, si vous vous trompez d'adresse.

---

## 7. Désactiver les services et ports réseau inutiles

### Pourquoi c'est important

Chaque service en écoute est une surface d'attaque. Une installation minimale peut encore lancer l'impression, un serveur web de démo, Avahi ou un agent inutile. Inventoriez, puis désactivez ce qui n'a pas de rôle.

### Commandes

```bash
sudo ss -tulnp
systemctl list-units --type=service --state=running
systemctl list-unit-files --type=service --state=enabled
```

Exemple : désactiver CUPS s'il n'y a pas d'imprimante sur ce serveur :

```bash
sudo systemctl disable --now cups.service cups.socket cups.path
```

Autres candidats fréquents, **uniquement s'ils ne servent pas** : `avahi-daemon`, `bluetooth`, `ModemManager`, un serveur de bases de données installé par erreur.

### Vérification

```bash
sudo ss -tulnp
systemctl --failed
systemctl is-enabled cups.service
```

Les ports encore ouverts doivent correspondre à un service voulu, et être cohérents avec le pare-feu.

### Pièges à éviter

- Désactiver `ssh`, `systemd-networkd`, `NetworkManager` ou `chronyd` sans autre moyen d'accès.
- Couper un service dont dépend une application (base locale, agent de sauvegarde).
- Confondre un port en écoute **locale** (`127.0.0.1`) et un port exposé sur toutes les interfaces (`0.0.0.0` ou `[::]`).

---

## 8. Configurer la synchronisation horaire NTP et le fuseau horaire

### Pourquoi c'est important

Des journaux décalés rendent un incident incompréhensible. TLS, Kerberos, les jetons et Fail2ban dépendent aussi d'une horloge juste. Le fuseau horaire correct évite de mélanger UTC et heure locale dans les analyses.

### Commandes

```bash
timedatectl status
timedatectl list-timezones | grep -E 'Paris|UTC'
sudo timedatectl set-timezone Europe/Paris
sudo timedatectl set-ntp true
```

**Debian / Ubuntu** (`systemd-timesyncd`, souvent déjà présent) :

```bash
sudo apt install -y systemd-timesyncd
sudo systemctl enable --now systemd-timesyncd
timedatectl timesync-status
```

**RHEL / Fedora** (`chrony`) :

```bash
sudo dnf install -y chrony
sudo systemctl enable --now chronyd
chronyc tracking
chronyc sources -v
```

### Vérification

```bash
timedatectl status
# System clock synchronized: yes
# NTP service: active
date
```

L'heure affichée doit correspondre au fuseau choisi, et `NTP service` doit être actif.

### Pièges à éviter

- Laisser l'horloge en UTC sur un poste opérateur, puis chercher des logs « au mauvais moment » sans le savoir.
- Bloquer le NTP sortant (UDP 123) dans un pare-feu trop strict.
- Deux services de temps actifs en même temps (`timesyncd` et `chrony`) qui se disputent l'horloge.

---

## 9. Renforcer le noyau via `sysctl`

### Pourquoi c'est important

Le noyau expose des réglages réseau et de confidentialité. Activer les SYN cookies, refuser le transfert IP, les redirections et le source routing, et restreindre `dmesg` / les pointeurs noyau, durcit une machine qui n'est ni routeur ni hyperviseur.

### Commandes

Créez `/etc/sysctl.d/99-hardening.conf` :

```bash
sudo nano /etc/sysctl.d/99-hardening.conf
```

```conf
# Protection contre l'épuisement de file SYN
net.ipv4.tcp_syncookies = 1

# Cette machine n'est pas un routeur
net.ipv4.ip_forward = 0
net.ipv6.conf.all.forwarding = 0

# Refuser redirections ICMP et source routing
net.ipv4.conf.all.accept_redirects = 0
net.ipv4.conf.default.accept_redirects = 0
net.ipv4.conf.all.secure_redirects = 0
net.ipv4.conf.default.secure_redirects = 0
net.ipv4.conf.all.send_redirects = 0
net.ipv4.conf.default.send_redirects = 0
net.ipv6.conf.all.accept_redirects = 0
net.ipv6.conf.default.accept_redirects = 0
net.ipv4.conf.all.accept_source_route = 0
net.ipv4.conf.default.accept_source_route = 0
net.ipv6.conf.all.accept_source_route = 0
net.ipv6.conf.default.accept_source_route = 0

# Filtrage du chemin inverse (anti-usurpation)
net.ipv4.conf.all.rp_filter = 1
net.ipv4.conf.default.rp_filter = 1

# Journalisation des paquets suspects
net.ipv4.conf.all.log_martians = 1
net.ipv4.conf.default.log_martians = 1

# Restreindre les informations noyau
kernel.kptr_restrict = 2
kernel.dmesg_restrict = 1
```

Appliquez sans redémarrer :

```bash
sudo sysctl --system
```

### Vérification

```bash
sysctl net.ipv4.tcp_syncookies
sysctl net.ipv4.ip_forward
sysctl net.ipv4.conf.all.rp_filter
sysctl kernel.kptr_restrict
sysctl kernel.dmesg_restrict
sudo sysctl --system | grep -E 'hardening|error|cannot'
```

### Pièges à éviter

- Mettre `ip_forward = 0` sur un routeur, un VPN, un hôte Docker ou un nœud Kubernetes : ces rôles **ont besoin** du transfert.
- `rp_filter = 1` (strict) sur une machine au routage asymétrique : passez alors à `2` (loose) après diagnostic.
- Copier un profil « serveur » sur un poste de développement sans relire chaque clé.

---

## 10. Vérifier et activer le contrôle d'accès obligatoire

### Pourquoi c'est important

Les droits Unix classiques (`rwx`) ne suffisent pas toujours à contenir un service compromis. AppArmor (Debian/Ubuntu) et SELinux (RHEL/Fedora) ajoutent un contrôle d'accès obligatoire : un processus n'accède qu'aux fichiers prévus par son profil.

### Commandes

**Debian / Ubuntu — AppArmor**

```bash
sudo apt install -y apparmor apparmor-utils
sudo systemctl enable --now apparmor
sudo aa-status
```

Les profils fournis par la distribution doivent être en mode `enforce`. Pour un profil encore en `complain` que vous avez validé :

```bash
sudo aa-enforce /etc/apparmor.d/usr.sbin.nginx
```

**RHEL / Fedora — SELinux**

```bash
getenforce
sestatus
```

Si le mode est `Permissive`, passez en `Enforcing` **après** avoir corrigé les refus éventuels :

```bash
sudo setenforce 1
sudo nano /etc/selinux/config
```

```text
SELINUX=enforcing
SELINUXTYPE=targeted
```

### Vérification

```bash
# Debian / Ubuntu
sudo aa-status
# profiles are in enforce mode.

# RHEL / Fedora
getenforce
# Enforcing
sestatus
```

### Pièges à éviter

- Désactiver SELinux ou AppArmor pour « faire marcher » un service, au lieu de lire `ausearch` / `journalctl` et d'ajuster le contexte ou le profil.
- Passer SELinux de `Disabled` à `Enforcing` sans reboot de réétiquetage : le système peut devenir incohérent.
- Mettre tous les profils en `enforce` d'un coup sur une application maison non profilée.

---

## 11. Sécuriser les permissions des fichiers sensibles

### Pourquoi c'est important

`/etc/shadow`, les clés d'hôte SSH et `~/.ssh` concentrent l'authentification. Un `umask` trop permissif ou un `/tmp` exécutable facilite aussi l'élévation de privilèges et le dépôt de binaires.

### Commandes

```bash
sudo chmod 640 /etc/shadow
sudo chmod 644 /etc/passwd /etc/group
sudo chown root:root /etc/shadow /etc/passwd /etc/group
sudo chmod 700 /etc/ssh
sudo chmod 600 /etc/ssh/ssh_host_*_key
sudo chmod 644 /etc/ssh/ssh_host_*_key.pub /etc/ssh/sshd_config

# Pour chaque compte interactif
chmod 700 ~/.ssh
chmod 600 ~/.ssh/authorized_keys
chmod 600 ~/.ssh/id_ed25519
chmod 644 ~/.ssh/id_ed25519.pub
```

`umask` plus strict pour les sessions (par exemple dans `/etc/profile.d/99-umask.sh` ou `~/.bashrc`) :

```bash
umask 027
```

`/tmp` en `nosuid,nodev,noexec` — uniquement si les logiciels de la machine le supportent. Exemple `/etc/fstab` lorsque `/tmp` est une partition dédiée :

```text
UUID=xxxx-xxxx  /tmp  ext4  defaults,nosuid,nodev,noexec  0  2
```

Ou un `/tmp` en tmpfs :

```text
tmpfs  /tmp  tmpfs  defaults,nosuid,nodev,noexec,mode=1777  0  0
```

```bash
sudo mount -o remount /tmp
findmnt /tmp
```

### Vérification

```bash
sudo ls -l /etc/shadow /etc/passwd /etc/ssh/sshd_config
sudo ls -l /etc/ssh/ssh_host_*
ls -ld ~/.ssh
ls -l ~/.ssh
umask
findmnt -no OPTIONS /tmp
```

Attendu : `/etc/shadow` en `640` (ou `000`/`600` selon la distribution), clés d'hôte privées en `600`, `~/.ssh` en `700`.

### Pièges à éviter

- `chmod 777` sur un répertoire « pour débloquer » une application.
- `noexec` sur `/tmp` alors qu'un installeur ou un outil y exécute des binaires : testez d'abord, ou limitez `noexec` à un autre montage.
- `chown -R` sur `/etc` ou `/home` avec un mauvais chemin.

Voir aussi [Permissions et utilisateurs](permissions-utilisateurs.md).

---

## 12. Configurer la journalisation persistante et la rotation des logs

### Pourquoi c'est important

Sans journaux persistants, un redémarrage efface la piste d'un incident. La rotation évite de saturer le disque. `auditd` enregistre les accès sensibles (identité, `sudo`, fichiers critiques) au-delà du journal applicatif.

### Commandes

**Journal persistant (systemd)**

```bash
sudo mkdir -p /var/log/journal
sudo systemd-tmpfiles --create --prefix /var/log/journal
sudo systemctl restart systemd-journald
```

Dans `/etc/systemd/journald.conf` :

```ini
[Journal]
Storage=persistent
Compress=yes
SystemMaxUse=500M
MaxRetentionSec=1month
```

**Rotation**

```bash
# Debian / Ubuntu
sudo apt install -y logrotate
ls /etc/logrotate.d

# RHEL / Fedora
sudo dnf install -y logrotate
```

**Audit avec `auditd`**

```bash
# Debian / Ubuntu
sudo apt install -y auditd audispd-plugins
sudo systemctl enable --now auditd

# RHEL / Fedora (souvent déjà installé)
sudo dnf install -y audit
sudo systemctl enable --now auditd
```

Exemple de règles dans `/etc/audit/rules.d/hardening.rules` :

```text
-w /etc/passwd -p wa -k identity
-w /etc/shadow -p wa -k identity
-w /etc/sudoers -p wa -k sudoers
-w /etc/ssh/sshd_config -p wa -k sshd
-w /var/log/auth.log -p wa -k authlog
# Sur RHEL / Fedora, surveillez plutôt /var/log/secure
```

```bash
sudo augenrules --load
sudo auditctl -l
```

### Vérification

```bash
journalctl --disk-usage
ls -ld /var/log/journal
sudo journalctl -b -1 -n 20          # traces du boot précédent, si persistent
sudo logrotate -d /etc/logrotate.conf
sudo auditctl -s
sudo ausearch -k identity -ts today
```

### Pièges à éviter

- Laisser `Storage=volatile` : les logs disparaissent au reboot.
- Un `SystemMaxUse` trop petit sur un serveur bavard, ou trop grand sur un petit disque.
- Des règles `auditd` trop larges (`-a always,exit -F arch=b64 -S all`) qui saturent le disque.

Voir aussi [Supervision et logs](../serveurs/supervision-logs.md) et [Services systemd](systemd-services.md).

---

## 13. Vérifier le chiffrement du disque et des données sensibles

### Pourquoi c'est important

Un disque volé, une VM copiée ou une sauvegarde égarée livrent les données en clair si rien n'est chiffré. LUKS protège le volume au repos. Les sauvegardes doivent l'être aussi, avec une clé distincte du mot de passe de session.

Le chiffrement du disque système se choisit **à l'installation**. Après coup, on vérifie, on chiffre les volumes de données restants, et on chiffre les copies.

### Commandes

```bash
lsblk -f
sudo blkid
findmnt -no SOURCE,FSTYPE,OPTIONS /
```

Un volume LUKS apparaît souvent comme `crypto_LUKS`, avec un mapping `crypt` monté en `ext4` ou `xfs`. Pour inspecter :

```bash
sudo cryptsetup status /dev/mapper/ubuntu--vg-ubuntu--lv
# ou le nom réel vu dans lsblk
```

Chiffrer une partition de **données** encore en clair (détruit le contenu actuel — sauvegardez avant) :

```bash
# Exemple uniquement, adaptez le périphérique. Ne jamais lancer sur le disque système monté.
# sudo cryptsetup luksFormat /dev/sdb1
# sudo cryptsetup open /dev/sdb1 data_crypt
# sudo mkfs.ext4 /dev/mapper/data_crypt
```

### Vérification

```bash
lsblk -f
# Les volumes sensibles doivent montrer crypto_LUKS ou un mapping déchiffré attendu
sudo cryptsetup isLuks /dev/sda3 && echo "LUKS détecté"
```

Pour les sauvegardes, le dépôt `restic` ou `borg` doit exiger une phrase de passe (étape 15).

### Pièges à éviter

- Croire qu'un disque est chiffré parce que le compte a un mot de passe : le mot de passe de session ne chiffre pas le volume.
- Perdre la phrase LUKS sans en-tête de secours (`cryptsetup luksHeaderBackup`).
- Stocker la clé de sauvegarde uniquement sur la machine sauvegardée.

Voir aussi [Chiffrement, TLS et SSH](../cybersecurite/chiffrement-tls-ssh.md).

---

## 14. Mettre en place une surveillance d'intégrité et un audit de sécurité

### Pourquoi c'est important

Après durcissement, il faut une **ligne de base** : empreintes des fichiers système (`aide`), rapport de durcissement (`lynis`), et recherche de rootkits (`rkhunter`, `chkrootkit`). Ces outils servent à contrôler **vos** machines, dans un cadre autorisé.

### Commandes

**Debian / Ubuntu**

```bash
sudo apt install -y aide aide-common lynis rkhunter chkrootkit
sudo aideinit
sudo cp /var/lib/aide/aide.db.new /var/lib/aide/aide.db
```

**Fedora**

```bash
sudo dnf install -y aide lynis rkhunter chkrootkit
sudo aide --init
sudo cp /var/lib/aide/aide.db.new.gz /var/lib/aide/aide.db.gz
```

**RHEL** (`aide` est dans les dépôts de base ; `lynis`, `rkhunter` et `chkrootkit` viennent en général d'EPEL)

```bash
sudo dnf install -y aide
sudo dnf install -y epel-release
sudo dnf install -y lynis rkhunter chkrootkit
sudo aide --init
sudo cp /var/lib/aide/aide.db.new.gz /var/lib/aide/aide.db.gz
```

Premier audit et contrôles :

```bash
sudo lynis audit system
sudo rkhunter --update
sudo rkhunter --propupd          # ligne de base, juste après une install propre
sudo rkhunter --check --sk
sudo chkrootkit
```

Planifiez ensuite un contrôle régulier (timer systemd ou cron), et **réinitialisez** la base AIDE / rkhunter après une mise à jour légitime.

### Vérification

```bash
sudo aide --check
sudo lynis show details
sudo rkhunter --check --sk --rwo
```

Conservez les rapports datés hors de la machine si possible. Traitez les alertes une par une : un score Lynis n'est pas une certification.

### Pièges à éviter

- Initialiser AIDE **après** une compromission : la base enregistrerait déjà les fichiers altérés.
- Relancer `rkhunter --propupd` sans comprendre un changement, ce qui masque une alerte réelle.
- Publier un rapport d'audit contenant comptes, chemins ou versions dans un dépôt public.
- Lancer ces outils contre un système tiers sans autorisation.

Voir aussi [Outils d'audit de sécurité](../cybersecurite/outils-audit-securite.md).

---

## 15. Configurer des sauvegardes automatiques, chiffrées et testées

### Pourquoi c'est important

Le durcissement réduit le risque ; la sauvegarde permet de revenir en arrière (rançongiciel, erreur humaine, disque mort). La règle **3-2-1** reste le minimum : 3 copies, 2 supports différents, 1 copie hors site. Une sauvegarde jamais restaurée n'est qu'une hypothèse.

### Commandes

**restic** (dépôt chiffré) :

```bash
# Debian / Ubuntu
sudo apt install -y restic
# Fedora
# sudo dnf install -y restic
# RHEL : paquet souvent disponible via EPEL

sudo install -m 600 /dev/null /root/.restic-pass
sudoedit /root/.restic-pass    # une phrase longue, hors de l'historique shell

sudo env RESTIC_REPOSITORY=/mnt/sauvegardes/restic-repo \
        RESTIC_PASSWORD_FILE=/root/.restic-pass \
        restic init
sudo env RESTIC_REPOSITORY=/mnt/sauvegardes/restic-repo \
        RESTIC_PASSWORD_FILE=/root/.restic-pass \
        restic backup /etc /home /var/www --exclude /var/www/cache
sudo env RESTIC_REPOSITORY=/mnt/sauvegardes/restic-repo \
        RESTIC_PASSWORD_FILE=/root/.restic-pass \
        restic snapshots
```

**BorgBackup** :

```bash
# Debian / Ubuntu
sudo apt install -y borgbackup
# Fedora
# sudo dnf install -y borgbackup
# RHEL : paquet souvent disponible via EPEL

borg init --encryption=repokey /mnt/sauvegardes/borg-repo
borg create --stats /mnt/sauvegardes/borg-repo::etc-{now:%Y-%m-%d} /etc /home
borg list /mnt/sauvegardes/borg-repo
```

**rsync** (copie simple, à chiffrer ensuite ou à envoyer vers un stockage déjà chiffré) :

```bash
sudo rsync -aHAX --delete /etc/ /mnt/sauvegardes/etc/
sudo rsync -aHAX --delete /home/ /mnt/sauvegardes/home/
```

Automatisez avec un timer systemd ou cron, hors des heures de pointe. Exemple cron :

```cron
30 2 * * * root /usr/local/sbin/sauvegarde.sh >> /var/log/sauvegarde.log 2>&1
```

### Vérification

```bash
sudo env RESTIC_REPOSITORY=/mnt/sauvegardes/restic-repo \
        RESTIC_PASSWORD_FILE=/root/.restic-pass \
        restic snapshots
sudo env RESTIC_REPOSITORY=/mnt/sauvegardes/restic-repo \
        RESTIC_PASSWORD_FILE=/root/.restic-pass \
        restic check
mkdir -p /tmp/restore-test
sudo env RESTIC_REPOSITORY=/mnt/sauvegardes/restic-repo \
        RESTIC_PASSWORD_FILE=/root/.restic-pass \
        restic restore latest --target /tmp/restore-test --include /etc/ssh
ls /tmp/restore-test/etc/ssh
```

Faites au moins une restauration réelle vers un répertoire de test, puis documentez la procédure.

### Pièges à éviter

- Sauvegarder sur le **même** disque que la production.
- `rsync --delete` vers le mauvais répertoire.
- Laisser la phrase de passe du dépôt uniquement dans l'historique du shell.
- Ne jamais tester la restauration.

Voir aussi [Sauvegardes et maintenance](../serveurs/sauvegardes-maintenance.md).

---

## Checklist finale de validation post-installation

Cochez chaque point **après** avoir gardé un accès de secours :

- [ ] Système à jour, redémarrage effectué si un noyau a été installé
- [ ] Mises à jour de sécurité automatiques actives (`unattended-upgrades` ou `dnf-automatic`)
- [ ] Compte nominatif `sudo` utilisable ; travail quotidien hors `root`
- [ ] Connexion SSH par clé Ed25519 réussie dans un **second** terminal
- [ ] `PermitRootLogin no`, `PasswordAuthentication no`, `sshd -t` OK
- [ ] Pare-feu actif, entrée refusée par défaut, SSH toujours joignable
- [ ] Fail2ban ou sshguard actif sur SSH
- [ ] `ss -tulnp` ne montre que les ports voulus
- [ ] Horloge synchronisée (`timedatectl`) et fuseau correct
- [ ] `sysctl` de durcissement appliqué, sans casser Docker/VPN si vous en avez besoin
- [ ] AppArmor en `enforce` ou SELinux `Enforcing`
- [ ] `/etc/shadow`, `/etc/ssh` et `~/.ssh` avec des droits stricts
- [ ] Journal persistant, `logrotate` et `auditd` opérationnels
- [ ] `lsblk -f` confirme le chiffrement des volumes sensibles
- [ ] Base AIDE initialisée, premier passage Lynis lu
- [ ] Sauvegarde chiffrée créée **et** restauration de test réussie

Commandes de contrôle rapide :

```bash
sudo apt list --upgradable 2>/dev/null || dnf check-update
id
sudo sshd -T | grep -Ei 'permitrootlogin|passwordauthentication|allowusers'
sudo ufw status verbose 2>/dev/null || sudo firewall-cmd --list-all
sudo ss -tulnp
timedatectl status
sysctl net.ipv4.ip_forward kernel.dmesg_restrict
sudo aa-status 2>/dev/null || getenforce
sudo ls -l /etc/shadow
journalctl --disk-usage
lsblk -f
```

## Voir aussi

- [Permissions et utilisateurs](permissions-utilisateurs.md)
- [Services systemd](systemd-services.md)
- [Sécurisation SSH d'un serveur](../serveurs/securisation-ssh-serveur.md)
- [Pare-feu et VPN](../reseaux/pare-feu-vpn.md)
- [Sauvegardes et maintenance](../serveurs/sauvegardes-maintenance.md)
- [Bonnes pratiques de sécurité](../cybersecurite/bonnes-pratiques-securite.md)

[← Retour à l'index Linux](./README.md)
