# Sécurisation SSH d'un serveur

SSH est souvent la porte d'administration d'un serveur. Une configuration sobre — clés, pas de root, pare-feu — réduit fortement les risques. Conservez toujours un accès de secours pendant les changements.

## Prérequis

- Un utilisateur nominatif avec `sudo`
- Une clé SSH déjà testée
- Un accès console fournisseur en cas d'erreur

```bash
ssh-keygen -t ed25519 -C "admin@poste"
ssh-copy-id -i ~/.ssh/id_ed25519.pub admin@serveur.example.com
ssh admin@serveur.example.com
```

## Créer un administrateur

```bash
sudo adduser admin
sudo usermod -aG sudo admin
sudo mkdir -p /home/admin/.ssh
sudo cp ~/.ssh/authorized_keys /home/admin/.ssh/authorized_keys
sudo chown -R admin:admin /home/admin/.ssh
sudo chmod 700 /home/admin/.ssh
sudo chmod 600 /home/admin/.ssh/authorized_keys
```

Vérifiez la connexion **avant** de restreindre root :

```bash
ssh admin@serveur.example.com
sudo -l
```

## Durcir sshd

Sauvegardez puis éditez `/etc/ssh/sshd_config` :

```bash
sudo cp /etc/ssh/sshd_config /etc/ssh/sshd_config.bak
sudo nano /etc/ssh/sshd_config
```

Réglages recommandés :

```text
Port 22
PermitRootLogin no
PasswordAuthentication no
KbdInteractiveAuthentication no
PubkeyAuthentication yes
AuthorizedKeysFile .ssh/authorized_keys
X11Forwarding no
MaxAuthTries 3
ClientAliveInterval 300
ClientAliveCountMax 2
AllowUsers admin
```

Adaptez `AllowUsers` à vos comptes réels.

```bash
sudo sshd -t
sudo systemctl reload ssh
```

Gardez la session actuelle ouverte et testez une **nouvelle** connexion.

## Pare-feu

```bash
sudo ufw allow OpenSSH
sudo ufw enable
sudo ufw status verbose
```

Si vous changez le port SSH, autorisez d'abord le nouveau port.

## Fail2ban (optionnel)

```bash
sudo apt install fail2ban
sudo systemctl enable --now fail2ban
sudo fail2ban-client status sshd
```

Fail2ban limite les tentatives répétées. Ce n'est pas un substitut aux clés SSH.

## Inventaire des clés

```bash
sudo cat /home/admin/.ssh/authorized_keys
sudo ls -l /home/*/.ssh/authorized_keys
```

Retirez immédiatement la clé d'une personne qui part.

## Vérifications

```bash
sudo sshd -T | grep -Ei 'permitrootlogin|passwordauthentication|pubkeyauthentication|allowusers'
sudo ss -tulpn | grep ssh
sudo journalctl -u ssh --since today
```

## Bonnes pratiques

- Clés `ed25519` avec phrase de passe côté poste.
- Pas de compte partagé.
- Mises à jour régulières d'OpenSSH.
- Journalisation des connexions.
- Accès console fournisseur testé.

## Pièges courants

- Désactiver les mots de passe avant d'avoir testé la clé.
- Recharger SSH avec une configuration invalide.
- Oublier `AllowUsers` après création d'un nouveau compte.
- Permissions trop ouvertes sur `~/.ssh`.
- Changer le port et s'enfermer dehors faute de règle pare-feu.

[← Retour à l'index Serveurs](./README.md)
