# Pare-feu et VPN

Un pare-feu filtre le trafic selon des règles. Un VPN crée un tunnel chiffré entre un client et un réseau, ou entre deux sites. Les deux servent à réduire l'exposition, pas à remplacer les mises à jour et les droits d'accès.

## Pare-feu : principes

| Principe | Application |
| --- | --- |
| Refus par défaut | N'ouvrir que les ports nécessaires |
| Entrée et sortie | Filtrer aussi certains flux sortants sensibles |
| Journalisation | Comprendre ce qui est bloqué |
| Moindre exposition | Admin (SSH) limité aux sources de confiance |

## UFW (Ubuntu / Debian)

```bash
sudo apt install ufw
sudo ufw default deny incoming
sudo ufw default allow outgoing
sudo ufw allow OpenSSH
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
sudo ufw status verbose
```

Limiter SSH à une adresse d'administration :

```bash
sudo ufw allow from 203.0.113.10 to any port 22 proto tcp
```

Supprimer une règle :

```bash
sudo ufw status numbered
sudo ufw delete 3
```

Avant d'activer UFW sur un serveur distant, autorisez SSH. Sinon vous risquez de perdre l'accès.

## nftables (aperçu)

Les distributions récentes s'appuient souvent sur nftables, parfois derrière UFW.

```bash
sudo nft list ruleset
```

Ne modifiez le ruleset à la main que si vous maîtrisez la syntaxe et disposez d'un accès de secours.

## Ports à exposer avec parcimonie

| Service | Exposition recommandée |
| --- | --- |
| SSH (22) | Sources restreintes ou VPN |
| HTTP/HTTPS (80/443) | Public si le site est public |
| Base de données | Réseau privé uniquement |
| Interface d'admin | VPN ou liste d'adresses |

## VPN : à quoi ça sert

| Usage | Bénéfice |
| --- | --- |
| Accès distant | Atteindre un réseau interne sans exposer tous les services |
| Site à site | Relier deux réseaux |
| Confidentialité du transport | Chiffrer le trafic sur un réseau non fiable |

Un VPN ne rend pas anonyme à lui seul et ne corrige pas un poste compromis.

## WireGuard (aperçu défensif)

WireGuard est un VPN moderne, simple à configurer. Schéma général :

1. Générer une paire de clés sur chaque pair.
2. Déclarer l'adresse du tunnel et les pairs autorisés.
3. Autoriser le port UDP choisi dans le pare-feu.
4. Activer l'interface et tester la connectivité interne.

```bash
sudo apt install wireguard
umask 077
wg genkey | tee privatekey | wg pubkey > publickey
```

Exemple de configuration serveur (valeurs fictives) :

```ini
[Interface]
Address = 10.8.0.1/24
ListenPort = 51820
PrivateKey = CLE_PRIVEE_SERVEUR

[Peer]
PublicKey = CLE_PUBLIQUE_CLIENT
AllowedIPs = 10.8.0.2/32
```

```bash
sudo wg-quick up wg0
sudo wg show
```

Ne copiez jamais une clé privée dans un dépôt Git.

## OpenVPN (repère)

OpenVPN reste répandu, souvent via certificats. Il est plus lourd que WireGuard, mais encore présent dans beaucoup d'entreprises. Quel que soit l'outil : inventaire des clients, révocation des accès partis, et journaux de connexion.

## Vérifications

```bash
sudo ufw status verbose
ss -tulpn
ip addr show wg0
ping -c 3 10.8.0.1
```

## Bonnes pratiques

- Autorisez SSH avant d'activer le pare-feu.
- Exposez l'administration via VPN plutôt que largement sur Internet.
- Nommez et documentez chaque règle.
- Révoquez les accès VPN dès qu'ils ne sont plus nécessaires.
- Sauvegardez les configurations de pare-feu et de VPN.

## Pièges courants

- `ufw enable` sans règle SSH.
- Ouvrir `0.0.0.0/0` sur un port de base de données.
- Croire qu'un VPN dispense de MFA.
- Laisser une règle temporaire après un dépannage.
- Oublier que Docker peut publier des ports en contournant certaines règles UFW : vérifiez `ss -tulpn` après déploiement.

[← Retour à l'index Réseaux](./README.md)
