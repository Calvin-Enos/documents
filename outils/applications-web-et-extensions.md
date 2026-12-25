# Applications web et extensions

Applications utilisables dans le navigateur, extensions qui renforcent la confidentialité, le confort de lecture ou la gestion des mots de passe, outils de présentation, bibliothèques JavaScript, flux visuels, et services cloud GPU à la demande.

## Tableau récapitulatif

| Outil | Type / Plateforme | Licence | Rôle |
| --- | --- | --- | --- |
| [uBlock Origin](https://github.com/gorhill/uBlock) | Extension · Firefox, Chromium | GPL-3.0 | Bloqueur de contenu à large spectre |
| [Privacy Badger](https://privacybadger.org) | Extension · Firefox, Chromium | GPL-3.0 ou ultérieure | Bloque les traqueurs invisibles |
| [Dark Reader](https://darkreader.org) | Extension · Firefox, Chromium | MIT | Mode sombre pour les sites web |
| [Bitwarden](https://bitwarden.com) | Extension · navigateurs courants | GPL-3.0 (clients) | Remplissage du coffre de mots de passe |
| [Excalidraw](https://excalidraw.com) | Application web | MIT | Tableaux blancs au style croquis |
| [draw.io (diagrams.net)](https://app.diagrams.net) | Application web et desktop | Apache-2.0 | Diagrammes techniques et architecture |
| [Prezi](https://prezi.com) | Application web · Windows, macOS, mobile | Propriétaire (Freemium) | Présentations interactives et participation en direct |
| [Flow](https://flow.org) | CLI / JavaScript · Linux, macOS, Windows | MIT | Vérificateur de types et dialecte typé de JavaScript |
| [Total.js Flow](https://www.totaljs.com/flow/) | Web / Node.js · auto-hébergeable | MIT | Programmation visuelle low-code, alternative à Node-RED |
| [React Flow](https://reactflow.dev) | Bibliothèque · React, JavaScript, TypeScript | MIT (option Pro) | Éditeurs nodaux et diagrammes interactifs |
| [js-flow.dev](https://www.js-flow.dev) | Bibliothèque · JavaScript | Non précisée (voir site officiel) | Flux interactifs légers dans le navigateur |
| [Dexie.js](https://dexie.org) | Bibliothèque · Web, mobile, desktop | Apache-2.0 (option Dexie Cloud) | Wrapper IndexedDB offline-first |
| [CyberChef](https://gchq.github.io/CyberChef) | Application web | Apache-2.0 | Encodage, décodage et analyse de données |
| [Regex101](https://regex101.com) | Application web | Propriétaire | Test et explication d'expressions régulières |
| [Hoppscotch](https://hoppscotch.io) | Application web | MIT | Client API dans le navigateur |
| [IT-Tools](https://it-tools.tech) | Application web | GPL-3.0 | Boîte à outils pour développeurs et admins |
| [DevDocs](https://devdocs.io) | Application web | MPL-2.0 | Documentation d'API hors ligne dans le navigateur |
| [Transform.tools](https://transform.tools) | Application web | MIT | Conversion entre formats et langages |
| [Crontab.guru](https://crontab.guru) | Application web | Service web gratuit, code non publié | Explication d'expressions cron |
| [EcoHash (RTX Pro 6000)](https://ecohash.com/gpu/rtx-pro-6000) | Service cloud GPU | Service commercial | Location de GPU NVIDIA RTX Pro 6000 à la demande |

## Extensions de navigateur

### uBlock Origin

- Code source et page officielle du projet : [https://github.com/gorhill/uBlock](https://github.com/gorhill/uBlock)
- Site : [https://ublockorigin.com](https://ublockorigin.com)
- Licence : GPL-3.0
- Plateforme : Firefox, Chrome, Edge et autres navigateurs compatibles

Bloqueur de contenu à large spectre pour navigateurs qui bloque les publicités, les traceurs, les mineurs de cryptomonnaie et les sites malveillants à l'aide de listes de filtres et de règles de confidentialité personnalisables.

Cas d'usage clés : navigation quotidienne plus propre, réduction du pistage, blocage de domaines malveillants connus, règles personnalisées par site.

### Privacy Badger

- Site officiel : [https://privacybadger.org](https://privacybadger.org)
- Code source : [https://github.com/EFForg/privacybadger](https://github.com/EFForg/privacybadger)
- Licence : GPL-3.0 ou ultérieure
- Plateforme : Firefox, Chrome, Edge, Opera

Extension de l'Electronic Frontier Foundation qui apprend à bloquer les traqueurs invisibles. Elle observe les domaines tiers qui semblent suivre la navigation d'un site à l'autre, puis les bloque.

Cas d'usage clés : limiter le pistage publicitaire, compléter un bloqueur de contenu, sensibiliser à la présence de traqueurs.

### Dark Reader

- Site officiel : [https://darkreader.org](https://darkreader.org)
- Code source : [https://github.com/darkreader/darkreader](https://github.com/darkreader/darkreader)
- Licence : MIT
- Plateforme : Firefox, Chrome, Edge, Safari

Extension qui applique un thème sombre aux sites qui n'en proposent pas. Luminosité, contraste et liste d'exceptions se règlent site par site.

Cas d'usage clés : lecture prolongée, travail de nuit, réduction de l'éblouissement sur les documentations claires.

### Bitwarden (extension)

- Site officiel : [https://bitwarden.com](https://bitwarden.com)
- Code source : [https://github.com/bitwarden/clients](https://github.com/bitwarden/clients)
- Licence : GPL-3.0 pour le code client principal
- Plateforme : Chrome, Firefox, Edge, Safari et autres navigateurs supportés

Extension du gestionnaire Bitwarden. Elle remplit les identifiants, génère des mots de passe et enregistre une nouvelle entrée sans quitter la page de connexion.

Cas d'usage clés : connexion quotidienne, génération d'un mot de passe unique, accès au coffre d'équipe depuis le navigateur.

## Schémas et notes visuelles

### Excalidraw

- Site officiel : [https://excalidraw.com](https://excalidraw.com)
- Code source : [https://github.com/excalidraw/excalidraw](https://github.com/excalidraw/excalidraw)
- Licence : MIT
- Plateforme : navigateur ; le projet peut aussi être auto-hébergé

Tableau blanc collaboratif au rendu « croquis ». Il sert à poser rapidement une architecture, un flux ou une idée, sans la rigidité d'un outil de diagrammes formel.

Cas d'usage clés : atelier d'architecture, schéma d'incident, illustration d'un README.

### draw.io (diagrams.net)

- Application : [https://app.diagrams.net](https://app.diagrams.net)
- Site : [https://www.drawio.com](https://www.drawio.com)
- Code source : [https://github.com/jgraph/drawio](https://github.com/jgraph/drawio)
- Licence : Apache-2.0
- Plateforme : navigateur, avec une application desktop publiée par le projet

Éditeur de diagrammes pour l'architecture, les réseaux, UML, les flux et les organigrammes. Les fichiers peuvent rester locaux ou être enregistrés dans un stockage choisi par l'utilisateur.

Cas d'usage clés : schéma réseau, diagramme de déploiement, documentation d'architecture dans un dépôt.

## Présentation et productivité

### Prezi

- Site officiel : [https://prezi.com](https://prezi.com)
- Licence : propriétaire (Freemium)
- Plateforme : Web, Windows, macOS, mobile

Plateforme de présentations interactives (canvas zoomable, import PowerPoint/Google Slides/Canva/PDF, sondages/quiz/Q&A en direct, génération IA et partage asynchrone).

Prezi permet de partir d'un support existant ou d'une description, d'animer la salle avec des activités live, puis de laisser un lien que le public peut revoir ensuite.

Cas d'usage clés : cours interactif, formation avec quiz en direct, présentation à partir d'un PowerPoint existant, partage asynchrone après la session.

## Bibliothèques JavaScript et flux visuels

### Flow

- Site officiel : [https://flow.org](https://flow.org)
- Code source : [https://github.com/meta/flow](https://github.com/meta/flow)
- Licence : MIT
- Plateforme : Linux, macOS, Windows (CLI / JavaScript)

Vérificateur de types statique et dialecte typé de JavaScript maintenu par Meta (syntaxe proche de TypeScript, support React natif `component`/`renders`, `match` exhaustif, objets exacts par défaut).

Flow s'installe en général par projet (`flow-bin`) et vérifie les fichiers marqués `// @flow`. Le dépôt GitHub `facebook/flow` redirige aujourd'hui vers `meta/flow`.

Cas d'usage clés : typer une base JavaScript, vérifier un composant React, détecter une propriété en trop avant l'exécution.

### Total.js Flow

- Site officiel : [https://www.totaljs.com/flow/](https://www.totaljs.com/flow/)
- Code source : [https://github.com/totaljs/flow](https://github.com/totaljs/flow)
- Licence : MIT
- Plateforme : Web / Node.js, auto-hébergeable

Interface de programmation visuelle low-code dans le navigateur (alternative open source à Node-RED, sans dépendance tierce, plus de 90 composants prédéfinis pour l'IoT, les API REST, l'automatisation et l'IA, exécution sur worker threads isolés).

Chaque FlowStream tourne dans son propre worker. L'instance peut fonctionner en local, dans Docker, ou comme brique d'une application Total.js.

Cas d'usage clés : automatiser un flux IoT, exposer une petite API REST, enchaîner des appels et des transformations, prototyper un workflow d'IA.

Voir aussi la mention dans [Auto-hébergement et homelab](auto-hebergement-et-homelab.md).

### React Flow

- Site officiel : [https://reactflow.dev](https://reactflow.dev)
- Code source : [https://github.com/xyflow/xyflow](https://github.com/xyflow/xyflow)
- Licence : MIT ; une offre [React Flow Pro](https://reactflow.dev/pro) finance la maintenance
- Plateforme : Web (React / JavaScript / TypeScript)

Bibliothèque React personnalisable (par xyflow) pour construire des éditeurs nodaux, diagrammes interactifs, workflows et interfaces d'agents IA (zoom, pan, minimap, sélection multiple, nœuds React natifs).

Les nœuds sont des composants React. Zoom, déplacement, sélection multiple, ajout et suppression d'éléments sont fournis dès l'installation.

Cas d'usage clés : constructeur de workflow, schéma d'agent IA, éditeur de pipeline, diagramme interactif dans une application React.

### js-flow.dev

- Site officiel : [https://www.js-flow.dev](https://www.js-flow.dev)
- Démos : [https://demo.js-flow.dev](https://demo.js-flow.dev)
- Licence : non précisée (voir site officiel)
- Plateforme : Web (JavaScript)

Bibliothèque JavaScript légère pour créer, visualiser et mettre à jour des flux interactifs en temps réel dans le navigateur, avec éditeur intégré.

js-flow s'appuie sur HTML, CSS et JavaScript, sans imposer Node, npm, React ou Vue. Un éditeur aide à poser les nœuds et les liaisons avant de brancher les données.

Cas d'usage clés : organigramme, schéma de base, tableau de bord qui se met à jour, prototype de diagramme nodal sans framework.

### Dexie.js

- Site officiel : [https://dexie.org](https://dexie.org)
- Code source : [https://github.com/dexie/Dexie.js](https://github.com/dexie/Dexie.js)
- Licence : Apache-2.0 ; Dexie Cloud est une option commerciale de synchronisation
- Plateforme : Web, mobile (PWA, Capacitor, Tauri), desktop (Electron)

Wrapper JavaScript/TypeScript minimaliste pour IndexedDB (base de données locale offline-first dans le navigateur, requêtes réactives, compatible React/Vue/Angular/Svelte, avec option Dexie Cloud pour synchronisation temps réel et authentification).

Dexie déclare les tables et les index, puis expose des requêtes Promise. Les données restent d'abord sur l'appareil ; la synchronisation cloud est optionnelle.

Cas d'usage clés : application hors ligne, cache local d'une PWA, stockage structuré dans le navigateur, synchronisation multi-appareils avec Dexie Cloud.

La fiche et le contexte de licence figurent aussi dans [Logiciels sous licence Apache](logiciels-licence-apache.md).

## Données, regex et API

### CyberChef

- Application : [https://gchq.github.io/CyberChef](https://gchq.github.io/CyberChef)
- Code source : [https://github.com/gchq/CyberChef](https://github.com/gchq/CyberChef)
- Licence : Apache-2.0
- Plateforme : navigateur ; auto-hébergement possible

« Couteau suisse » du GCHQ pour encoder, décoder, compresser, hasher et analyser des données. Les opérations s'enchaînent en recettes, entièrement dans le navigateur.

Cas d'usage clés : décoder un Base64, inspecter un jeton, convertir un encodage, préparer un extrait pour une analyse défensive.

### Regex101

- Site officiel : [https://regex101.com](https://regex101.com)
- Licence : application propriétaire, non open source ([FAQ officielle](https://docs.regex101.com/application/faq/))
- Plateforme : navigateur

Éditeur d'expressions régulières qui explique chaque groupe, teste le motif sur un texte d'exemple et indique le moteur utilisé (PCRE2, JavaScript, Python, etc.).

Cas d'usage clés : valider une regex avant de l'intégrer dans un script, comprendre une expression existante, comparer des moteurs.

### Hoppscotch

- Site officiel : [https://hoppscotch.io](https://hoppscotch.io)
- Code source : [https://github.com/hoppscotch/hoppscotch](https://github.com/hoppscotch/hoppscotch)
- Licence : MIT
- Plateforme : navigateur ; auto-hébergement possible

Client API léger pour REST, GraphQL et d'autres protocoles. Il permet d'envoyer une requête, d'inspecter la réponse et d'organiser des collections.

Cas d'usage clés : tester un endpoint, reproduire un appel HTTP, partager une collection d'API.

### IT-Tools

- Site officiel : [https://it-tools.tech](https://it-tools.tech)
- Code source : [https://github.com/CorentinTh/it-tools](https://github.com/CorentinTh/it-tools)
- Licence : GPL-3.0
- Plateforme : navigateur ; auto-hébergement possible

Collection d'outils pour développeurs et administrateurs : conversion, génération, hash, dates, sous-réseaux, tokens et utilitaires texte. Chaque outil fait une tâche courte, sans installation.

Cas d'usage clés : calculer un hash, convertir un timestamp, générer un UUID, inspecter un subnet.

## Documentation et conversions

### DevDocs

- Site officiel : [https://devdocs.io](https://devdocs.io)
- Code source : [https://github.com/freeCodeCamp/devdocs](https://github.com/freeCodeCamp/devdocs)
- Licence : MPL-2.0
- Plateforme : navigateur, avec consultation hors ligne possible

Navigateur de documentation d'API qui regroupe de nombreuses références (langages, frameworks, outils) dans une seule interface de recherche rapide.

Cas d'usage clés : consulter la doc d'une fonction, travailler hors ligne, éviter d'ouvrir dix onglets de documentation.

### Transform.tools

- Site officiel : [https://transform.tools](https://transform.tools)
- Code source : [https://github.com/ritz078/transform](https://github.com/ritz078/transform)
- Licence : MIT
- Plateforme : navigateur

Convertisseur entre formats et langages : JSON vers TypeScript, JSON Schema, GraphQL, et d'autres transformations courantes. Le résultat se copie directement dans le code.

Cas d'usage clés : générer un type à partir d'un JSON d'API, préparer un schéma, accélérer un mapping répétitif.

### Crontab.guru

- Site officiel : [https://crontab.guru](https://crontab.guru)
- Licence : service web gratuit ; le code de l'éditeur n'est pas publié
- Plateforme : navigateur

Éditeur qui traduit une expression cron en phrase lisible et affiche les prochaines exécutions. Il aide à vérifier une planification avant de l'écrire dans une crontab.

Cas d'usage clés : relire `*/15 * * * *`, expliquer une planification à un collègue, éviter une erreur de champ cron.

## Services Cloud & GPU

### EcoHash (RTX Pro 6000)

- Page officielle : [https://ecohash.com/gpu/rtx-pro-6000](https://ecohash.com/gpu/rtx-pro-6000)
- Serveur MCP : [https://mcp.ecohash.com/gpu](https://mcp.ecohash.com/gpu)
- Licence : service cloud commercial
- Plateforme : cloud, workspace SSH / JupyterLab, API et MCP

Plateforme Cloud GPU à la demande louant des NVIDIA RTX Pro 6000 (96 Go VRAM Blackwell) facturées à la seconde sans engagement, pour l'inférence LLM, le fine-tuning LoRA/QLoRA, le rendu 3D, les workspaces SSH/JupyterLab et le pilotage via serveur MCP (`https://mcp.ecohash.com/gpu`).

Un workspace donne un accès root, un terminal navigateur, SSH ou JupyterLab. Le stockage persistant se facture à part et survit à l'arrêt de l'instance. Le serveur MCP permet à un agent compatible de consulter la capacité, chiffrer un lancement et gérer l'instance après authentification.

Cas d'usage clés : inférence d'un modèle ouvert, essai LoRA sur une seule carte, rendu 3D, session Jupyter temporaire.

[← Retour à l'index Outils](./README.md)
