# Auto-hébergement et homelab

Applications et outils à faire tourner sur son propre serveur, un NAS ou un lab : documents, photos, médias, PDF, caméras, e-mail et déploiement de conteneurs.

Les données restent sur l'infrastructure que vous administrez. Vérifiez les sauvegardes, les mises à jour et l'exposition réseau avant d'ouvrir un service hors du réseau local.

## Tableau récapitulatif

| Outil | Type / Plateforme | Licence | Rôle |
| --- | --- | --- | --- |
| [Papra](https://papra.app) | Auto-hébergé · Docker | AGPL-3.0 | Archivage et gestion documentaire |
| [Immich](https://immich.app) | Auto-hébergé · serveur et mobile | AGPL-3.0 | Photos et vidéos, alternative à Google Photos |
| [Jellyfin](https://jellyfin.org) | Auto-hébergé · serveur multimédia | GPL-2.0 | Films, séries, musique et TV depuis votre serveur |
| [Wallos](https://wallosapp.com) | Application web auto-hébergée | GPL-3.0 | Suivi des abonnements et dépenses récurrentes |
| [Stirling PDF](https://www.stirlingpdf.com) | Auto-hébergé et desktop | MIT (cœur open source) | Suite d'outils PDF sur votre infrastructure |
| [Frigate NVR](https://frigate.video) | Auto-hébergé · NVR | MIT | Enregistreur de caméras IP avec détection locale |
| [Postal](https://docs.postalserver.io) | Auto-hébergé · serveur mail | MIT | Livraison d'e-mails transactionnels |
| [Dockge](https://github.com/louislam/dockge) | Interface web auto-hébergée | MIT | Gestion des stacks Docker Compose |
| [Dokku](https://dokku.com) | PaaS · serveur Linux | MIT | Déployer une application par `git push` |
| [Portainer](https://www.portainer.io) | Interface web · Docker, Swarm, Kubernetes | Zlib (Community Edition) | Console de gestion des conteneurs |
| [Kamal](https://kamal-deploy.org) | CLI · déploiement SSH | MIT | Déploiement Docker sans interruption |
| [Komodo](https://komo.do) | Plateforme auto-hébergée | GPL-3.0 | Build, déploiement et gestion multi-serveurs |

## Documents, photos et médias

### Papra

- Site officiel : [https://papra.app](https://papra.app)
- Code source : [https://github.com/papra-hq/papra](https://github.com/papra-hq/papra)
- Licence : AGPL-3.0
- Plateforme : auto-hébergée, conteneur Docker unique

Plateforme minimaliste auto-hébergée d'archivage et gestion documentaire (OCR, tags, ingestion par e-mail et dossier, conteneur Docker unique).

Papra centralise les fichiers, extrait le texte pour la recherche, et permet d'organiser les documents par organisation et par tags. Un dossier surveillé et une adresse e-mail dédiée importent automatiquement les nouveaux fichiers.

Cas d'usage clés : archiver factures et contrats, retrouver un PDF scanné, alimenter l'archive depuis un scanner ou une boîte mail.

### Immich

- Site officiel : [https://immich.app](https://immich.app)
- Code source : [https://github.com/immich-app/immich](https://github.com/immich-app/immich)
- Licence : AGPL-3.0
- Plateforme : serveur auto-hébergé, application web, applications mobiles

Gestionnaire auto-hébergé haute performance de photos et vidéos avec application mobile et reconnaissance IA locale (alternative libre à Google Photos).

Immich sauvegarde la photothèque du téléphone vers votre serveur, permet de parcourir, chercher et partager des albums, et regroupe les visages détectés localement.

Cas d'usage clés : sauvegarde automatique du téléphone, bibliothèque familiale, recherche par personne, conservation des originaux chez soi.

### Jellyfin

- Site officiel : [https://jellyfin.org](https://jellyfin.org)
- Code source : [https://github.com/jellyfin/jellyfin](https://github.com/jellyfin/jellyfin)
- Licence : GPL-2.0
- Plateforme : serveur auto-hébergé, clients web, desktop, mobile et TV

Serveur multimédia 100 % open source auto-hébergé pour films, séries, musique et TV, sans abonnement ni télémétrie.

Jellyfin organise votre médiathèque et la diffuse vers les appareils du foyer. Le projet ne collecte pas de données d'usage et ne propose pas de catalogue commercial : seuls vos fichiers sont diffusés.

Cas d'usage clés : médiathèque familiale, lecture sur TV et mobile, Live TV et enregistrement, écoute musicale.

### Wallos

- Site officiel : [https://wallosapp.com](https://wallosapp.com)
- Code source : [https://github.com/ellite/Wallos](https://github.com/ellite/Wallos)
- Licence : GPL-3.0
- Plateforme : application web auto-hébergée, application Android

Application web auto-hébergée de suivi des abonnements, dépenses récurrentes, devises et rappels d'échéance.

Wallos liste les paiements récurrents, les classe par catégorie, convertit les devises et envoie des rappels avant l'échéance. Les données financières restent sur votre serveur.

Cas d'usage clés : voir le coût mensuel des abonnements, être alerté avant un renouvellement, suivre un budget personnel.

### Stirling PDF

- Site officiel : [https://www.stirlingpdf.com](https://www.stirlingpdf.com)
- Code source : [https://github.com/Stirling-Tools/Stirling-PDF](https://github.com/Stirling-Tools/Stirling-PDF)
- Licence : cœur open source sous MIT ; certaines parties du dépôt sont sous des licences distinctes (open core)
- Plateforme : navigateur, application desktop, serveur auto-hébergé

Plateforme open source auto-hébergée (et desktop) regroupant plus de 50 outils PDF (fusion, découpe, OCR, signature, conversion, compression, caviardage) sans envoyer ses fichiers sur un service tiers.

Stirling traite les documents sur la machine ou le serveur que vous contrôlez. L'instance peut fonctionner hors ligne, ce qui convient aux fichiers sensibles.

Cas d'usage clés : fusionner des pièces jointes, océriser un scan, caviarder des données personnelles, compresser un PDF avant envoi.

## Caméras et e-mail

### Frigate NVR

- Site officiel : [https://frigate.video](https://frigate.video)
- Code source : [https://github.com/blakeblackshear/frigate](https://github.com/blakeblackshear/frigate)
- Licence : MIT
- Plateforme : auto-hébergée, souvent avec Home Assistant

NVR open source local pour caméras IP (conçu notamment pour Home Assistant) avec détection d'objets IA en temps réel.

Frigate analyse les flux sur votre matériel. La détection distingue une personne, un véhicule ou un autre objet d'un simple mouvement, et les images restent sur le réseau local.

Cas d'usage clés : vidéosurveillance domestique, alertes Home Assistant, réduction des fausses détections, enregistrement local.

N'enregistrez que les espaces et les flux pour lesquels vous avez le droit de le faire.

### Postal

- Documentation : [https://docs.postalserver.io](https://docs.postalserver.io)
- Code source : [https://github.com/postalserver/postal](https://github.com/postalserver/postal)
- Licence : MIT
- Plateforme : serveur auto-hébergé

Serveur de livraison d'e-mails transactionnels open source et auto-hébergé (alternative à Postmark / SendGrid / Mailgun).

Postal envoie et reçoit le courrier des applications, expose une interface web, des journaux et des webhooks, et peut s'intégrer à des filtres anti-spam et antivirus.

Cas d'usage clés : e-mails d'une application interne, suivi des livraisons, serveur de messagerie de lab, remplacement d'un prestataire d'envoi.

## Conteneurs et déploiement

### Dockge

- Code source : [https://github.com/louislam/dockge](https://github.com/louislam/dockge)
- Site : [https://dockge.kuma.pet](https://dockge.kuma.pet)
- Licence : MIT
- Plateforme : interface web auto-hébergée, Linux avec Docker ou Podman

Interface web minimaliste et auto-hébergée dédiée à la gestion des stacks `docker-compose.yaml` (par le créateur d'Uptime Kuma).

Dockge crée, édite, démarre et arrête des stacks Compose. Les fichiers restent sur le disque : vous pouvez toujours les gérer avec `docker compose`.

Cas d'usage clés : piloter les services d'un homelab, mettre à jour une image, suivre les logs d'un `compose up`.

### Dokku

- Site officiel : [https://dokku.com](https://dokku.com)
- Code source : [https://github.com/dokku/dokku](https://github.com/dokku/dokku)
- Licence : MIT
- Plateforme : serveur Linux, basé sur Docker

PaaS auto-hébergé basé sur Docker permettant de déployer ses applications avec un simple `git push` (type Heroku sur son propre serveur).

Dokku construit l'application, souvent avec des buildpacks compatibles Heroku, puis la lance dans un conteneur isolé sur la machine.

Cas d'usage clés : publier une petite application web, héberger un service personnel, retrouver un flux de déploiement simple sur un VPS.

### Portainer

- Site officiel : [https://www.portainer.io](https://www.portainer.io)
- Code source : [https://github.com/portainer/portainer](https://github.com/portainer/portainer)
- Licence : Zlib pour Portainer Community Edition
- Plateforme : interface web pour Docker, Docker Swarm et Kubernetes

Interface web complète de gestion de conteneurs Docker, Docker Swarm et Kubernetes.

Portainer donne une console unique pour voir les conteneurs, les stacks, les images et les clusters, avec des droits d'accès selon les éditions.

Cas d'usage clés : administrer un hôte Docker sans tout faire en ligne de commande, suivre plusieurs environnements, déléguer un accès limité.

### Kamal

- Site officiel : [https://kamal-deploy.org](https://kamal-deploy.org)
- Code source : [https://github.com/basecamp/kamal](https://github.com/basecamp/kamal)
- Licence : MIT
- Plateforme : CLI, déploiement SSH vers des serveurs Linux

Outil de déploiement Docker sans interruption de service (*zero-downtime*) sur n'importe quel serveur via SSH (créé par 37signals / Basecamp).

Kamal prépare des serveurs peu configurés, construit ou récupère l'image, puis bascule le trafic vers la nouvelle version. Il gère aussi les redémarrages progressifs et les services annexes.

Cas d'usage clés : déployer une application web sur un VPS, mettre à jour sans coupure, rester indépendant d'une plateforme managée.

### Komodo

- Site officiel : [https://komo.do](https://komo.do)
- Code source : [https://github.com/moghtech/komodo](https://github.com/moghtech/komodo)
- Licence : GPL-3.0
- Plateforme : plateforme auto-hébergée, UI web, Docker et Docker Swarm

Plateforme auto-hébergée de build, déploiement et gestion de stacks/conteneurs Docker et Docker Swarm multi-serveurs avec UI web, édition de configs/`.env` et terminal intégré.

Komodo relie plusieurs machines, construit des images depuis Git, déploie des stacks et ouvre un terminal dans le navigateur. Les ressources peuvent aussi être décrites dans un dépôt.

Cas d'usage clés : superviser plusieurs serveurs de lab, déployer une stack Compose, ouvrir un shell de conteneur, versionner la configuration.

## Voir aussi

- [Total.js Flow](applications-web-et-extensions.md) — interface de programmation visuelle low-code auto-hébergeable (Node.js), alternative open source à Node-RED.

[← Retour à l'index Outils](./README.md)
