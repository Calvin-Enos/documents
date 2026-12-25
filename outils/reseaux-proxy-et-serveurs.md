# Réseaux, proxy et serveurs

Outils pour relier des machines, publier des services, filtrer le DNS, observer le trafic et surveiller la disponibilité.

Un inventaire réseau, une capture ou un scan se font uniquement sur des réseaux et des systèmes que vous administrez, ou avec une autorisation écrite.

## Tableau récapitulatif

| Outil | Type / Plateforme | Licence | Rôle |
| --- | --- | --- | --- |
| [Tailscale](https://tailscale.com) | VPN mesh · multiplateforme | BSD-3-Clause (client) | Relier serveurs et postes dans un réseau privé |
| [NetBird](https://netbird.io) | VPN mesh · multiplateforme | BSD-3-Clause (clients) ; AGPL-3.0 (serveur) | Réseau overlay WireGuard auto-hébergeable |
| [WireGuard](https://www.wireguard.com) | VPN · multiplateforme | GPL-2.0 (noyau et outils) ; autres licences selon le client | Tunnel VPN moderne et minimal |
| [Traefik](https://traefik.io) | Reverse proxy · Linux, conteneurs | MIT | Proxy cloud-native avec découverte de services |
| [Nginx](https://nginx.org) | Serveur web / proxy · Unix, Windows | BSD-2-Clause | Serveur HTTP, reverse proxy et cache |
| [Caddy](https://caddyserver.com) | Serveur web / proxy · multiplateforme | Apache-2.0 | Serveur HTTPS avec certificats automatiques |
| [HAProxy](https://www.haproxy.org) | Load balancer · Unix | GPL-2.0 ou ultérieure | Répartition de charge TCP et HTTP |
| [Pi-hole](https://pi-hole.net) | DNS · Linux | EUPL-1.2 | Bloqueur de publicités au niveau DNS |
| [AdGuard Home](https://adguard.com/en/adguard-home/overview.html) | DNS · multiplateforme | GPL-3.0 | DNS filtrant pour tout le réseau local |
| [Wireshark](https://www.wireshark.org) | Analyse · Windows, macOS, Linux | GPL-2.0 | Capture et dissection de paquets |
| [Nmap](https://nmap.org) | Inventaire · multiplateforme | NPSL | Découverte d'hôtes et de services |
| [Uptime Kuma](https://uptime.kuma.pet) | Supervision · auto-hébergé | MIT | Surveillance de disponibilité et page de statut |

## VPN et réseaux overlay

### Tailscale

- Site officiel : [https://tailscale.com](https://tailscale.com)
- Code source : [https://github.com/tailscale/tailscale](https://github.com/tailscale/tailscale)
- Licence : BSD-3-Clause pour le client open source
- Plateforme : Windows, macOS, Linux, mobile, et de nombreux NAS / serveurs

VPN mesh basé sur WireGuard pour relier facilement serveurs, postes et appareils en réseau privé sécurisé sans configuration complexe.

Cas d'usage clés : accéder à un serveur d'administration sans l'exposer sur Internet, relier un lab et un portable, partager un service interne à une petite équipe.

### NetBird

- Site officiel : [https://netbird.io](https://netbird.io)
- Code source : [https://github.com/netbirdio/netbird](https://github.com/netbirdio/netbird)
- Licence : BSD-3-Clause pour les clients ; AGPL-3.0 pour les composants serveur `management/`, `signal/` et `relay/`
- Plateforme : Windows, macOS, Linux, mobile

Réseau overlay basé sur WireGuard, avec plan de contrôle auto-hébergeable. Il crée des connexions privées entre machines et applique des règles d'accès.

Cas d'usage clés : mesh auto-hébergé, accès distant à un parc de serveurs, segmentation simple entre groupes d'appareils.

### WireGuard

- Site officiel : [https://www.wireguard.com](https://www.wireguard.com)
- Licence : les composants noyau et `wireguard-tools` sont sous GPL-2.0 ; les clients Windows et Apple sont sous MIT ; le client Android est sous Apache-2.0 ([site officiel](https://www.wireguard.com))
- Plateforme : Linux, Windows, macOS, BSD, Android, iOS

Protocole et implémentation de VPN volontairement simples. WireGuard établit un tunnel chiffré avec une configuration courte, basée sur des clés publiques.

Cas d'usage clés : VPN site à site, accès administrateur, base cryptographique de solutions mesh comme Tailscale.

## Reverse proxy et serveurs web

### Traefik

- Site officiel : [https://traefik.io](https://traefik.io)
- Code source : [https://github.com/traefik/traefik](https://github.com/traefik/traefik)
- Licence : MIT
- Plateforme : Linux, conteneurs, Kubernetes

Reverse proxy et load balancer cloud-native moderne avec découverte automatique des services (Docker, Kubernetes) et gestion automatique des certificats TLS Let's Encrypt.

Cas d'usage clés : publier plusieurs services Docker derrière un seul point d'entrée, router selon le nom d'hôte, renouveler les certificats HTTPS.

### Nginx

- Site officiel : [https://nginx.org](https://nginx.org)
- Code source : [https://github.com/nginx/nginx](https://github.com/nginx/nginx)
- Licence : BSD-2-Clause
- Plateforme : Linux, BSD, Windows

Serveur web, reverse proxy, load balancer et cache HTTP/TCP haute performance très répandu en production.

Cas d'usage clés : servir un site statique, terminer TLS devant une application, répartir la charge, mettre en cache des réponses.

Voir aussi le guide [Nginx reverse proxy](../serveurs/nginx-reverse-proxy.md).

### Caddy

- Site officiel : [https://caddyserver.com](https://caddyserver.com)
- Code source : [https://github.com/caddyserver/caddy](https://github.com/caddyserver/caddy)
- Licence : Apache-2.0
- Plateforme : Linux, macOS, Windows

Serveur web et reverse proxy dont la configuration tient en peu de lignes. Caddy obtient et renouvelle les certificats HTTPS automatiquement pour les noms publics qu'il sert.

Cas d'usage clés : publier rapidement un service en HTTPS, reverse proxy de lab, serveur de fichiers interne.

### HAProxy

- Site officiel : [https://www.haproxy.org](https://www.haproxy.org)
- Code source : [https://github.com/haproxy/haproxy](https://github.com/haproxy/haproxy)
- Licence : GPL-2.0 ou ultérieure ; les en-têtes exportables sont sous LGPL-2.1
- Plateforme : Linux et Unix

Répartiteur de charge TCP et HTTP très utilisé devant des fermes de serveurs. Il gère le contrôle de santé, les files d'attente et des règles de routage fines.

Cas d'usage clés : haute disponibilité d'une application, terminaison ou passage TLS, bascule lorsqu'un backend ne répond plus.

## DNS filtrant

### Pi-hole

- Site officiel : [https://pi-hole.net](https://pi-hole.net)
- Code source : [https://github.com/pi-hole/pi-hole](https://github.com/pi-hole/pi-hole)
- Licence : EUPL-1.2
- Plateforme : Linux (souvent un Raspberry Pi ou une petite VM)

Trou noir DNS pour le réseau local. Pi-hole répond aux requêtes DNS et bloque les domaines de publicité et de pistage avant qu'ils n'atteignent les appareils.

Cas d'usage clés : filtrage DNS de la maison ou du lab, statistiques de requêtes, réduction des publicités sur les appareils qui ne peuvent pas installer d'extension.

### AdGuard Home

- Site officiel : [https://adguard.com/en/adguard-home/overview.html](https://adguard.com/en/adguard-home/overview.html)
- Code source : [https://github.com/AdguardTeam/AdGuardHome](https://github.com/AdguardTeam/AdGuardHome)
- Licence : GPL-3.0
- Plateforme : Linux, Windows, macOS, et images Docker

Serveur DNS filtrant auto-hébergé. Il bloque publicités et traqueurs pour tout le réseau, avec une interface web, le chiffrement DNS et des règles par client.

Cas d'usage clés : DNS local chiffré vers l'amont, filtrage familial ou de lab, remplacement ou complément d'un résolveur classique.

## Observation et inventaire

### Wireshark

- Site officiel : [https://www.wireshark.org](https://www.wireshark.org)
- Code source : [https://github.com/wireshark/wireshark](https://github.com/wireshark/wireshark)
- Licence : GPL-2.0
- Plateforme : Windows, macOS, Linux

Analyseur de protocoles qui capture le trafic et le dissèque couche par couche. Il sert au diagnostic : DNS, TLS, HTTP, TCP, et des centaines d'autres protocoles.

Cas d'usage clés : comprendre un échec de connexion, vérifier qu'un service parle bien le protocole attendu, analyser une capture fournie par un collègue.

Capturez uniquement le trafic d'un réseau que vous administrez.

### Nmap

- Site officiel : [https://nmap.org](https://nmap.org)
- Licence : [Nmap Public Source License](https://nmap.org/npsl/)
- Plateforme : Windows, macOS, Linux

Scanner d'inventaire réseau. Nmap découvre les hôtes joignables et les services exposés, ce qui aide à vérifier qu'un serveur n'ouvre que les ports prévus.

Cas d'usage clés : inventaire d'un lab, contrôle d'exposition après un déploiement, comparaison avant / après un durcissement.

Nmap s'utilise uniquement sur des hôtes et des réseaux autorisés.

### Uptime Kuma

- Site officiel : [https://uptime.kuma.pet](https://uptime.kuma.pet)
- Code source : [https://github.com/louislam/uptime-kuma](https://github.com/louislam/uptime-kuma)
- Licence : MIT
- Plateforme : auto-hébergé (Docker ou Node.js)

Outil de supervision qui interroge périodiquement des sites, des ports et des services, puis affiche une page de statut et envoie des alertes en cas d'indisponibilité.

Cas d'usage clés : surveiller un site interne, être alerté si un reverse proxy tombe, publier une page de statut simple.

[← Retour à l'index Outils](./README.md)
