# Auto-hébergement et homelab

Applications et outils à faire tourner sur son propre serveur, un NAS ou un lab : documents, wiki, photos, médias, finances, PDF, design, automatisation, backends, sauvegardes, agents IA, caméras, e-mail et déploiement de conteneurs.

Les données restent sur l'infrastructure que vous administrez. Vérifiez les sauvegardes, les mises à jour et l'exposition réseau avant d'ouvrir un service hors du réseau local.

## Tableau récapitulatif

| Outil | Type / Plateforme | Licence | Rôle |
| --- | --- | --- | --- |
| [Papra](https://papra.app) | Auto-hébergé · Docker | AGPL-3.0 | Archivage et gestion documentaire |
| [Docmost](https://docmost.com/) | Application web auto-hébergée | AGPL-3.0 (cœur) ; Enterprise sous licence dédiée | Wiki collaboratif, alternative à Confluence et Notion |
| [Immich](https://immich.app) | Auto-hébergé · serveur et mobile | AGPL-3.0 | Photos et vidéos, alternative à Google Photos |
| [Jellyfin](https://jellyfin.org) | Auto-hébergé · serveur multimédia | GPL-2.0 | Films, séries, musique et TV depuis votre serveur |
| [Wallos](https://wallosapp.com) | Application web auto-hébergée | GPL-3.0 | Suivi des abonnements et dépenses récurrentes |
| [Sure](https://sure.am) | Auto-hébergé · Docker, web, desktop et mobile | AGPL-3.0 | Finances personnelles : patrimoine, cashflow et dépenses |
| [Stirling PDF](https://www.stirlingpdf.com) | Auto-hébergé et desktop | MIT (cœur open source) | Suite d'outils PDF sur votre infrastructure |
| [Penpot](https://penpot.app) | Application web auto-hébergée | MPL-2.0 | Design UI/UX et prototypage, alternative à Figma |
| [n8n](https://n8n.io) | Auto-hébergé · workflows et agents IA | Sustainable Use License (fair-code) | Automatisation visuelle de workflows |
| [PocketBase](https://pocketbase.io) | Backend · binaire unique | MIT | SQLite temps réel, authentification et fichiers |
| [Databasus](https://databasus.com/) | Application web auto-hébergée · Docker / Kubernetes | Apache-2.0 | Sauvegarde PostgreSQL, PITR et vérification des restaurations |
| [Paperclip](https://paperclip.ing/) | Application auto-hébergée · Node.js | MIT | Organisation d'agents IA comme une entreprise |
| [OpenBot](https://open.bot/) | Plateforme d'agents · cloud ou auto-hébergée | MIT | Collègues IA avec gouvernance et approbation humaine |
| [tirreno](https://www.tirreno.com/) | Application web auto-hébergée · Docker | AGPL-3.0 | Sécurité applicative et scores de risque |
| [AliasVault](https://www.aliasvault.com/) | Web, extension et mobile · cloud ou auto-hébergé | AGPL-3.0 | Coffre de mots de passe et alias e-mail |
| [Frigate NVR](https://frigate.video) | Auto-hébergé · NVR | MIT | Enregistreur de caméras IP avec détection locale |
| [Postal](https://docs.postalserver.io) | Auto-hébergé · serveur mail | MIT | Livraison d'e-mails transactionnels |
| [Dockge](https://github.com/louislam/dockge) | Interface web auto-hébergée | MIT | Gestion des stacks Docker Compose |
| [Dokku](https://dokku.com) | PaaS · serveur Linux | MIT | Déployer une application par `git push` |
| [Coolify](https://coolify.io) | PaaS · auto-hébergé | Apache-2.0 | Alternative à Vercel, Heroku et Netlify |
| [Portainer](https://www.portainer.io) | Interface web · Docker, Swarm, Kubernetes | Zlib (Community Edition) | Console de gestion des conteneurs |
| [Kamal](https://kamal-deploy.org) | CLI · déploiement SSH | MIT | Déploiement Docker sans interruption |
| [Komodo](https://komo.do) | Plateforme auto-hébergée | GPL-3.0 | Build, déploiement et gestion multi-serveurs |

## Documents, photos, médias et finances

### Papra

- Site officiel : [https://papra.app](https://papra.app)
- Code source : [https://github.com/papra-hq/papra](https://github.com/papra-hq/papra)
- Licence : AGPL-3.0
- Plateforme : auto-hébergée, conteneur Docker unique

Plateforme minimaliste auto-hébergée d'archivage et gestion documentaire (OCR, tags, ingestion par e-mail et dossier, conteneur Docker unique).

Papra centralise les fichiers, extrait le texte pour la recherche, et permet d'organiser les documents par organisation et par tags. Un dossier surveillé et une adresse e-mail dédiée importent automatiquement les nouveaux fichiers.

Cas d'usage clés : archiver factures et contrats, retrouver un PDF scanné, alimenter l'archive depuis un scanner ou une boîte mail.

### Docmost

- Site officiel : [https://docmost.com/](https://docmost.com/)
- Code source : [https://github.com/docmost/docmost](https://github.com/docmost/docmost)
- Licence : AGPL-3.0 pour le cœur open source ; les fonctions Enterprise sont sous licence dédiée
- Plateforme : application web auto-hébergée

Wiki collaboratif auto-hébergé, alternative à Confluence et Notion. Docmost propose l'édition en temps réel, des espaces d'équipe, des permissions, des diagrammes (Draw.io, Excalidraw, Mermaid), un assistant IA auto-hébergé et un serveur MCP.

Le site officiel présente l'assistant IA et le MCP comme une suite que l'on contrôle, avec modèles locaux ou cloud. Le dépôt GitHub range l'IA, le MCP, le SSO et plusieurs intégrations parmi les éditions payantes. Le cœur AGPL-3.0 couvre le wiki, les espaces et les permissions.

Usage principal : base de connaissances d'équipe hébergée sur ses propres serveurs.

Cas d'usage clés : documentation interne, migration depuis Confluence ou Notion, espaces par équipe, diagrammes dans les pages.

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

Voir aussi [Sure](#sure) pour le suivi du patrimoine net, du cashflow et des dépenses.

### Sure

- Site officiel : [https://sure.am](https://sure.am)
- Code source : [https://github.com/we-promise/sure](https://github.com/we-promise/sure)
- Licence : AGPL-3.0
- Plateforme : serveur auto-hébergé (Docker Compose), application web, client desktop macOS, applications mobiles et agents IA

Application open source de gestion des finances personnelles, fork communautaire de Maybe Finance, écrite en Ruby on Rails. Sure centralise comptes, transactions, budgets, patrimoine net, cashflow et dépenses. L'instance se déploie surtout avec Docker Compose ; les données financières restent sur le serveur que vous administrez.

Le client web couvre l'usage quotidien. Une application desktop macOS enveloppe la même interface, des clients mobiles donnent un accès téléphone, et un assistant intégré plus un point d'accès MCP permettent d'interroger les données avec l'IA. Sure est le fork communautaire maintenu après l'arrêt de Maybe Finance.

Usage principal : suivre son patrimoine net, son cashflow et ses dépenses sur une instance auto-hébergée.

Cas d'usage clés : vue d'ensemble du patrimoine, suivi des dépenses par catégorie, budget mensuel, import ou saisie de comptes, question à l'assistant sur l'épargne ou les coûts.

Voir aussi [Wallos](#wallos) pour le suivi des abonnements et dépenses récurrentes.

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

## Sauvegardes, agents et coffres

### Databasus

- Site officiel : [https://databasus.com/](https://databasus.com/)
- Code source : [https://github.com/databasus/databasus](https://github.com/databasus/databasus)
- Licence : Apache-2.0
- Plateforme : application web auto-hébergée (Docker / Kubernetes)

Outil auto-hébergé de sauvegarde de bases de données, centré sur PostgreSQL. Databasus prend aussi en charge MySQL, MariaDB, MongoDB et SQLite, avec planification, stockage S3, Azure ou FTP, notifications, récupération ponctuelle (PITR) et vérification des restaurations.

L'interface planifie les sauvegardes, suit la santé de la base et peut restaurer une copie dans un conteneur jetable pour confirmer qu'elle est utilisable. Les sauvegardes physiques, incrémentales et WAL s'appuient sur le mécanisme natif de PostgreSQL 17 et versions suivantes.

Usage principal : automatiser et vérifier des sauvegardes PostgreSQL.

Cas d'usage clés : sauvegarde planifiée vers S3, alerte en cas d'échec, restauration à un instant donné, contrôle qu'une archive se restaure vraiment.

La fiche et le contexte de licence figurent aussi dans [Logiciels sous licence Apache](logiciels-licence-apache.md).

### Paperclip

- Site officiel : [https://paperclip.ing/](https://paperclip.ing/)
- Code source : [https://github.com/paperclipai/paperclip](https://github.com/paperclipai/paperclip)
- Licence : MIT
- Plateforme : application auto-hébergée (Node.js en local, ou déploiement distant)

Application open source qui organise des agents IA existants (Claude Code, Codex, OpenClaw, scripts, webhooks) comme une entreprise : organigramme, objectifs, tickets, budgets mensuels par agent, heartbeats et gouvernance (approbation, pause, arrêt).

Paperclip n'installe pas d'agent tout seul. Vous branchez les agents déjà utilisés, vous fixez un objectif, puis vous suivez tickets, coûts et validations depuis le tableau de bord. En local, un processus Node.js prépare une base embarquée ; un déploiement distant reste possible.

Usage principal : piloter une équipe d'agents vers un objectif avec budgets et contrôle.

Cas d'usage clés : répartir le travail entre plusieurs agents, plafonner le coût mensuel, approuver une embauche d'agent, mettre en pause un agent trop autonome.

Voir aussi la mention dans [Applications web et extensions](applications-web-et-extensions.md).

### OpenBot

- Site officiel : [https://open.bot/](https://open.bot/)
- Code source : [https://github.com/CopilotKit/OpenBot](https://github.com/CopilotKit/OpenBot)
- Licence : MIT
- Plateforme : web, desktop et mobile ; cloud ou auto-hébergé (Docker / Helm)

Plateforme CopilotKit de « collègues IA ». On leur confie une tâche, on suit l'avancement et on valide les actions, avec choix du modèle, connexion d'agents via AG-UI, connexion d'apps via MCP, permissions et piste d'audit.

Usage principal : déléguer du travail d'équipe à des agents avec gouvernance et approbation humaine.

La fiche complète figure dans [Applications web et extensions](applications-web-et-extensions.md).

### tirreno

- Site officiel : [https://www.tirreno.com/](https://www.tirreno.com/)
- Code source : [https://github.com/tirrenotechnologies/tirreno](https://github.com/tirrenotechnologies/tirreno)
- Licence : AGPL-3.0
- Plateforme : application web auto-hébergée (Docker)

Cadre de sécurité applicative auto-hébergé. tirreno reçoit les événements d'une application, calcule des scores de risque et aide à détecter fraudes, prises de contrôle de compte et abus de logique métier.

Usage principal : surveiller le comportement à l'intérieur de sa propre application.

La fiche complète figure dans [Sécurité et pentest](securite-et-pentest.md).

### AliasVault

- Site officiel : [https://www.aliasvault.com/](https://www.aliasvault.com/)
- Code source : [https://github.com/aliasvault/aliasvault](https://github.com/aliasvault/aliasvault)
- Licence : AGPL-3.0
- Plateforme : application web, extension navigateur, applications mobiles ; cloud ou auto-hébergé

Gestionnaire de mots de passe et passkeys chiffré de bout en bout, avec serveur mail intégré pour un alias e-mail unique par site. L'instance peut tourner sur votre serveur.

Usage principal : séparer identité, mot de passe et alias e-mail sur chaque site.

La fiche complète figure dans [Sécurité et pentest](securite-et-pentest.md).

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

### Docmost

![Aperçu officiel — Docmost](assets/screenshots/docmost.webp)

Source : [https://docmost.com/](https://docmost.com/)

### Databasus

![Aperçu officiel — Databasus](assets/screenshots/databasus.webp)

Source : [https://databasus.com/](https://databasus.com/)

### Paperclip

![Aperçu officiel — Paperclip](assets/screenshots/paperclip.webp)

Source : [https://paperclip.ing/](https://paperclip.ing/)

### OpenBot

![Aperçu officiel — OpenBot](assets/screenshots/openbot.webp)

Source : [https://open.bot/](https://open.bot/)

### tirreno

![Aperçu officiel — tirreno](assets/screenshots/tirreno.webp)

Source : [https://www.tirreno.com/](https://www.tirreno.com/)

### AliasVault

![Aperçu officiel — AliasVault](assets/screenshots/aliasvault.webp)

Source : [https://www.aliasvault.com/](https://www.aliasvault.com/)

### Sure

![Aperçu officiel — Sure](assets/screenshots/sure.webp)

Source : [dépôt GitHub we-promise/sure](https://github.com/we-promise/sure)

## Voir aussi

- [Total.js Flow](applications-web-et-extensions.md) — interface de programmation visuelle low-code auto-hébergeable (Node.js), alternative open source à Node-RED.

[← Retour à l'index Outils](./README.md)
