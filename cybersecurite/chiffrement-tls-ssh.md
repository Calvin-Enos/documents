# Chiffrement, TLS et SSH

Le chiffrement protège la confidentialité et l'intégrité des échanges. TLS sécurise notamment HTTPS. SSH sécurise l'administration à distance. Ce guide se concentre sur la configuration et la vérification défensive.

## Notions

| Terme | Rôle |
| --- | --- |
| Chiffrement symétrique | Même clé pour chiffrer et déchiffrer (rapide) |
| Chiffrement asymétrique | Paire clé publique / clé privée |
| Empreinte (hash) | Vérifier l'intégrité, pas cacher le contenu |
| Certificat | Lie une identité à une clé publique, via une autorité |
| TLS | Protocole de sécurisation des échanges, successeur de SSL |
| SSH | Shell et tunnels chiffrés vers une machine distante |

## TLS / HTTPS

Un site HTTPS présente un certificat. Le client vérifie :

- la chaîne de confiance ;
- le nom de domaine ;
- la période de validité.

```bash
# Voir le certificat présenté par un site
echo | openssl s_client -connect example.com:443 -servername example.com 2>/dev/null | openssl x509 -noout -subject -issuer -dates

# Vérifier la réponse HTTP
curl -I https://example.com
```

| Vérification | Commande utile |
| --- | --- |
| Dates du certificat | `openssl x509 -noout -dates` |
| Nom et émetteur | `openssl x509 -noout -subject -issuer` |
| Redirection HTTP → HTTPS | `curl -I http://example.com` |

### Let's Encrypt (aperçu)

```bash
sudo apt install certbot
sudo certbot --nginx -d example.com -d www.example.com
sudo certbot renew --dry-run
```

Le renouvellement doit être automatique (timer systemd ou cron fourni par le paquet).

## Bonnes pratiques TLS

- Rediriger HTTP vers HTTPS.
- Désactiver les protocoles obsolètes (SSLv3, TLS 1.0, TLS 1.1).
- Utiliser des suites cryptographiques modernes.
- Surveiller l'expiration des certificats.
- Protéger la clé privée du certificat (`chmod 600`).

```bash
sudo ls -l /etc/letsencrypt/live/example.com/
```

## SSH : clés plutôt que mots de passe

```bash
# Générer une clé moderne
ssh-keygen -t ed25519 -C "prenom.nom@poste"

# Copier la clé publique vers un serveur autorisé
ssh-copy-id -i ~/.ssh/id_ed25519.pub utilisateur@serveur.example.com

# Tester
ssh -i ~/.ssh/id_ed25519 utilisateur@serveur.example.com
```

Droits attendus :

```bash
chmod 700 ~/.ssh
chmod 600 ~/.ssh/id_ed25519
chmod 644 ~/.ssh/id_ed25519.pub
chmod 600 ~/.ssh/authorized_keys
```

## Durcissement SSH (côté serveur)

Fichier `/etc/ssh/sshd_config` (extraits) :

```text
PermitRootLogin no
PasswordAuthentication no
PubkeyAuthentication yes
KbdInteractiveAuthentication no
```

```bash
sudo sshd -t
sudo systemctl reload ssh
```

Gardez une session ouverte pendant le test, pour ne pas vous enfermer dehors.

## Fichier client `~/.ssh/config`

```text
Host prod
    HostName serveur.example.com
    User deploy
    IdentityFile ~/.ssh/id_ed25519
    IdentitiesOnly yes
```

```bash
ssh prod
```

## Empreintes

Lors de la première connexion SSH, vérifiez l'empreinte du serveur par un canal de confiance.

```bash
ssh-keygen -lf /etc/ssh/ssh_host_ed25519_key.pub
```

## Bonnes pratiques

- Une clé par personne et, si possible, par usage.
- Phrase de passe sur les clés privées des postes.
- Pas de clé privée partagée dans un dépôt ou un chat.
- Inventaire des clés autorisées sur chaque serveur.
- Rotation lorsqu'une personne part ou qu'une clé fuit.

## Pièges courants

- Laisser `PasswordAuthentication yes` sur un serveur exposé.
- Copier la clé **privée** au lieu de la clé publique.
- Permissions trop ouvertes : SSH refuse alors la clé.
- Certificat expiré non supervisé.
- Recharger SSH sans tester `sshd -t`.

Le détail opérationnel serveur est repris dans [Sécurisation SSH](../serveurs/securisation-ssh-serveur.md).

[← Retour à l'index Cybersécurité](./README.md)
