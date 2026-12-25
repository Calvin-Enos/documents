# Auto-hébergement et homelab

Applications et outils à faire tourner sur son propre serveur, un NAS ou un lab : documents, photos, médias, PDF, design, automatisation, backends, caméras, e-mail et déploiement de conteneurs.

Les données restent sur l'infrastructure que vous administrez. Vérifiez les sauvegardes, les mises à jour et l'exposition réseau avant d'ouvrir un service hors du réseau local.

## Tableau récapitulatif

| Outil | Type / Plateforme | Licence | Rôle |
| --- | --- | --- | --- |
| [Papra](https://papra.app) | Auto-hébergé · Docker | AGPL-3.0 | Archivage et gestion documentaire |
| [Immich](https://immich.app) | Auto-hébergé · serveur et mobile | AGPL-3.0 | Photos et vidéos, alternative à Google Photos |
| [Jellyfin](https://jellyfin.org) | Auto-hébergé · serveur multimédia | GPL-2.0 | Films, séries, musique et TV depuis votre serveur |
| [Wallos](https://wallosapp.com) | Application web auto-hébergée | GPL-3.0 | Suivi des abonnements et dépenses récurrentes |
| [Stirling PDF](https://www.stirlingpdf.com) | Auto-hébergé et desktop | MIT (cœur open source) | Suite d'outils PDF sur votre infrastructure |
| [Penpot](https://penpot.app) | Application web auto-hébergée | MPL-2.0 | Design UI/UX et prototypage, alternative à Figma |
| [n8n](https://n8n.io) | Auto-hébergé · workflows et agents IA | Sustainable Use License (fair-code) | Automatisation visuelle de workflows |
| [PocketBase](https://pocketbase.io) | Backend · binaire unique | MIT | SQLite temps réel, authentification et fichiers |
| [Frigate NVR](https://frigate.video) | Auto-hébergé · NVR | MIT | Enregistreur de caméras IP avec détection locale |
| [Postal](https://docs.postalserver.io) | Auto-hébergé · serveur mail | MIT | Livraison d'e-mails transactionnels |
| [Dockge](https://github.com/louislam/dockge) | Interface web auto-hébergée | MIT | Gestion des stacks Docker Compose |
| [Dokku](https://dokku.com) | PaaS · serveur Linux | MIT | Déployer une application par `git push` |
| [Coolify](https://coolify.io) | PaaS · auto-hébergé | Apache-2.0 | Alternative à Vercel, Heroku et Netlify |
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

## Design, automatisation et backends

### Penpot

- Site officiel : [https://penpot.app](https://penpot.app)
- Code source : [https://github.com/penpot/penpot](https://github.com/penpot/penpot)
- Licence : MPL-2.0
- Plateforme : application web auto-hébergée, ou service en ligne du projet

Outil de design UI/UX et de prototypage open source, basé sur les standards web, alternative à Figma. Une instance auto-hébergée garde les maquettes, les composants et les prototypes sur votre infrastructure.

Cas d'usage clés : maquette d'écran interne, système de design d'équipe, prototype cliquable, revue de parcours sans envoyer les fichiers à un service tiers.

Voir aussi la fiche dans [Applications web et extensions](applications-web-et-extensions.md).

### n8n

- Site officiel : [https://n8n.io](https://n8n.io)
- Code source : [https://github.com/n8n-io/n8n](https://github.com/n8n-io/n8n)
- Licence : [Sustainable Use License](https://docs.n8n.io/n8n-community-license) (fair-code) pour l'édition Community auto-hébergée ; les fichiers `.ee` relèvent de la licence Enterprise. n8n Cloud a ses propres conditions
- Plateforme : serveur auto-hébergé, interface web ; offre cloud également proposée

Plateforme visuelle d'automatisation de workflows et d'agents IA, auto-hébergeable. n8n relie des services, enchaîne des étapes, et peut exécuter du code lorsque le nœud visuel ne suffit pas.

La licence Community autorise l'usage interne ou personnel. Héberger n8n pour que des clients construisent eux-mêmes leurs workflows demande un accord commercial.

Cas d'usage clés : synchroniser deux outils internes, déclencher une alerte, orchestrer un agent IA, automatiser un traitement récurrent sur votre serveur.

### PocketBase

- Site officiel : [https://pocketbase.io](https://pocketbase.io)
- Code source : [https://github.com/pocketbase/pocketbase](https://github.com/pocketbase/pocketbase)
- Licence : MIT
- Plateforme : binaire unique, Linux, macOS, Windows

Backend open source tout-en-un dans un seul binaire (SQLite temps réel, authentification, stockage de fichiers). PocketBase expose une API, un tableau d'administration, et des abonnements temps réel, sans empiler plusieurs services.

Cas d'usage clés : backend d'un prototype, petite application interne, authentification et fichiers pour un outil de lab, API temps réel légère.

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

### Coolify

- Site officiel : [https://coolify.io](https://coolify.io)
- Code source : [https://github.com/coollabsio/coolify](https://github.com/coollabsio/coolify)
- Licence : Apache-2.0
- Plateforme : PaaS auto-hébergé, serveur Linux

PaaS open source auto-hébergeable, alternative à Vercel, Heroku et Netlify, complémentaire de Dokku et Kamal. Coolify déploie des sites, des applications et des services depuis une interface web, sur vos propres serveurs.

Cas d'usage clés : publier une application depuis Git, héberger une base et un front sur le même VPS, remplacer une plateforme managée pour un lab ou une petite équipe.

La fiche et le contexte de licence figurent aussi dans [Logiciels sous licence Apache](logiciels-licence-apache.md).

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

## Aperçus officiels

Visuels officiels des outils auto-hébergeables ajoutés dans cette série, enregistrés localement. Chaque image provient du site officiel ou du dépôt GitHub du projet.

### Penpot

![Aperçu officiel — Penpot](assets/screenshots/penpot.webp)

Source : [https://penpot.app](https://penpot.app)

### n8n

![Aperçu officiel — n8n](assets/screenshots/n8n.webp)

Source : [dépôt GitHub n8n-io/n8n](https://github.com/n8n-io/n8n)

### PocketBase

![Aperçu officiel — PocketBase](assets/screenshots/pocketbase.webp)

Source : [https://pocketbase.io](https://pocketbase.io)

### Coolify

![Aperçu officiel — Coolify](assets/screenshots/coolify.webp)

Source : [dépôt GitHub coollabsio/coolify](https://github.com/coollabsio/coolify)

## Voir aussi

- [Total.js Flow](applications-web-et-extensions.md) — interface de programmation visuelle low-code auto-hébergeable (Node.js), alternative open source à Node-RED.

[← Retour à l'index Outils](./README.md)
