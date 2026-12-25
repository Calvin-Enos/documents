# Fondamentaux TCP/IP

TCP/IP est la famille de protocoles qui permet aux machines de communiquer sur un réseau local et sur Internet. Ce guide pose le vocabulaire indispensable au diagnostic et à l'administration.

## Modèle en couches (vue pratique)

| Couche | Exemples | Question typique |
| --- | --- | --- |
| Application | HTTP, DNS, SSH | Le service répond-il ? |
| Transport | TCP, UDP | Le port est-il joignable ? |
| Internet | IP, ICMP | L'adresse est-elle routée ? |
| Accès réseau | Ethernet, Wi-Fi | Le lien local fonctionne-t-il ? |

On diagnostique souvent de bas en haut : câble / Wi-Fi, puis IP, puis port, puis application.

## Adresses IPv4

Une adresse IPv4 s'écrit en quatre nombres de 0 à 255, par exemple `192.168.1.10`.

| Élément | Rôle |
| --- | --- |
| Adresse IP | Identifie une interface |
| Masque / préfixe | Sépare réseau et hôte (`/24` = `255.255.255.0`) |
| Passerelle | Routeur vers les autres réseaux |
| DNS | Traduit un nom en adresse |

Plages privées courantes :

| Plage | Préfixe |
| --- | --- |
| `10.0.0.0` – `10.255.255.255` | `10.0.0.0/8` |
| `172.16.0.0` – `172.31.255.255` | `172.16.0.0/12` |
| `192.168.0.0` – `192.168.255.255` | `192.168.0.0/16` |

```bash
ip addr
ip route
```

## IPv6 (aperçu)

IPv6 utilise des adresses plus longues, par exemple `2001:db8::1`. Le principe reste le même : adresse, préfixe, route, DNS (`AAAA`).

```bash
ip -6 addr
ping -6 -c 2 example.com
```

## Ports et sockets

Un service écoute sur une adresse et un port.

| Port | Service courant |
| --- | --- |
| 22 | SSH |
| 53 | DNS |
| 80 | HTTP |
| 443 | HTTPS |
| 5432 | PostgreSQL |

```bash
ss -tulpn
```

## TCP et UDP

| Protocole | Caractéristique | Exemples |
| --- | --- | --- |
| TCP | Connexion, ordre, retransmission | HTTP, SSH, SMTP |
| UDP | Datagrammes, sans connexion | DNS (souvent), VoIP, certains VPN |

TCP établit une connexion (poignée de main en trois temps), puis garantit au mieux la livraison ordonnée. UDP envoie sans cette garantie, avec moins de latence.

## ICMP

ICMP sert notamment au diagnostic (`ping`) et aux messages d'erreur réseau. Le bloquer entièrement peut compliquer le dépannage.

```bash
ping -c 4 1.1.1.1
```

## NAT

Le NAT traduit des adresses privées vers une adresse publique. Utile en IPv4, il ne remplace pas un pare-feu : un service peut rester joignable s'il est redirigé.

## Commandes de base

```bash
ip addr show
ip route show
ip neigh
hostname -I
cat /etc/resolv.conf
```

## Bonnes pratiques

- Documentez le plan d'adressage.
- Évitez les IP statiques posées au hasard sans inventaire.
- Distinguez « la machine répond au ping » et « le service répond ».
- Préférez des noms DNS stables aux IP notées sur un papier.
- Surveillez l'expiration des baux DHCP sur les postes clients.

## Pièges courants

- Confondre masque `/24` et `/16`.
- Oublier la passerelle : le réseau local marche, Internet non.
- Tester uniquement le ping alors que le port applicatif est filtré.
- Croire qu'une IP privée est joignable depuis Internet sans redirection.
- Modifier le DNS sans vérifier `/etc/resolv.conf` ou le résolveur systemd.

[← Retour à l'index Réseaux](./README.md)
