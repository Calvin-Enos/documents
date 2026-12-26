# Applications desktop

Applications installées sur le poste : gestion de fichiers, édition de code, IDE d'agents, assistants IA locaux, notes, transfert, bases de données, multimédia et sécurité locale.

## Tableau récapitulatif

| Outil | Type / Plateforme | Licence | Rôle |
| --- | --- | --- | --- |
| [RustyFiles](https://rustyfiles.com) | Desktop · Windows, macOS | MIT | Explorateur de fichiers rapide écrit en Rust |
| [Everything](https://www.voidtools.com) | Desktop · Windows | Freeware (licence MIT) | Recherche instantanée de fichiers par nom |
| [7-Zip](https://www.7-zip.org) | Desktop · Windows | LGPL (avec exceptions) | Compression et extraction d'archives |
| [Visual Studio Code](https://code.visualstudio.com) | Desktop · Windows, macOS, Linux | Produit Microsoft ; sources MIT | Éditeur de code extensible |
| [VSCodium](https://vscodium.com) | Desktop · Windows, macOS, Linux | MIT | Build communautaire de VS Code sans télémétrie Microsoft |
| [Zed](https://zed.dev) | Desktop · macOS, Linux, Windows | GPL-3.0 (éditeur) ; Apache-2.0 (`gpui`) | Éditeur de code rapide, collaboration intégrée |
| [Orca](https://orca.dev/) | Desktop, CLI et mobile · macOS, Windows, Linux | MIT | IDE pour agents de code en parallèle, chacun dans son worktree |
| [TinyHumans (OpenHuman)](https://tinyhumans.ai/) | Vitrine éditeur ; OpenHuman en desktop local | OpenHuman GPL-3.0 ; ToolRouter MIT ; Medulla et Totum GPL-3.0 | Vitrine Tiny Human Intelligence Inc ; produit phare OpenHuman |
| [OpenClaw](https://openclaw.ai/) | Desktop et CLI · Windows, macOS, Linux | MIT | Assistant IA qui pilote apps, fichiers et navigateur |
| [MausBot](https://mausbot.com/) | Desktop · macOS, Windows, Linux ; mobile compagnon | Apache-2.0 | Équipe de bots open source, alternative à Grok Bot |
| [Rakazo](https://rakazo.com/) | Web, desktop et mobile · auto-hébergé ou cloud | Apache-2.0 | Équipe de bots avec mémoire, connecteurs et modèles locaux |
| [Obsidian](https://obsidian.md) | Desktop · Windows, macOS, Linux | Propriétaire, usage gratuit | Base de notes Markdown locales |
| [Hyperbox](https://hyperbox.email) | Desktop · Linux, macOS, Windows | GPL-3.0 ou ultérieure | Client e-mail local, rapide et pilotable au clavier |
| [Mirada](https://github.com/jleiva831/mirada) | Desktop · Linux, macOS expérimental | MIT | Téléprompteur sous la webcam, défilement à la voix |
| [Bruno](https://www.usebruno.com) | Desktop · Windows, macOS, Linux | MIT | Client API hors ligne, collections en fichiers |
| [DBeaver](https://dbeaver.io) | Desktop · Windows, macOS, Linux | Apache-2.0 (Community) | Client universel de bases de données |
| [LocalSend](https://localsend.org) | Desktop et mobile · multiplateforme | Apache-2.0 | Transfert de fichiers sur le réseau local |
| [Bitwarden](https://bitwarden.com) | Desktop · Windows, macOS, Linux | GPL-3.0 (clients) | Gestionnaire de mots de passe synchronisé |
| [KeePassXC](https://keepassxc.org) | Desktop · Windows, macOS, Linux | GPL-3.0 | Coffre de mots de passe local et hors ligne |
| [VLC](https://www.videolan.org) | Desktop · multiplateforme | GPL-2.0 | Lecteur multimédia universel |
| [Flameshot](https://flameshot.org) | Desktop · Linux, Windows, macOS | GPL-3.0 | Capture d'écran annotée |
| [ShareX](https://getsharex.com) | Desktop · Windows | GPL-3.0 | Capture, enregistrement et partage d'écran |

## Fichiers et archives

### RustyFiles

- Site officiel : [https://rustyfiles.com](https://rustyfiles.com)
- Code source : [https://github.com/gelenmedya/rustyfiles](https://github.com/gelenmedya/rustyfiles)
- Licence : MIT
- Plateforme : Windows et macOS

Explorateur de fichiers desktop ultra-rapide écrit en Rust (Windows et macOS), avec onglets, double panneau, ouverture d'archives comme dossiers, aperçu instantané et analyse d'espace disque.

Cas d'usage clés :

- remplacer l'explorateur système pour parcourir de gros dossiers sans gel de l'interface ;
- travailler en double panneau et en onglets ;
- ouvrir ZIP, 7z, RAR et autres archives comme des dossiers ;
- prévisualiser un fichier et mesurer l'espace disque.

> **Avertissement sécurité.** Téléchargez RustyFiles **uniquement** depuis GitHub ([gelenmedya/rustyfiles](https://github.com/gelenmedya/rustyfiles)) ou depuis [rustyfiles.com](https://rustyfiles.com). N'utilisez **jamais** le faux site `rustyfiles.org` : l'auteur a signalé cette usurpation malveillante, qui a distribué une copie piégée. Les copies publiées sous d'autres comptes ou d'autres domaines ne sont pas le projet officiel.

### Everything

- Site officiel : [https://www.voidtools.com](https://www.voidtools.com)
- Licence : freeware ; le texte de licence publié par voidtools est de forme MIT ([License.txt](https://www.voidtools.com/License.txt))
- Plateforme : Windows

Moteur de recherche local qui indexe les noms de fichiers et de dossiers et répond dès la première frappe. Contrairement à la recherche Windows classique, il affiche d'abord l'ensemble des entrées indexées, puis filtre au fur et à mesure.

Cas d'usage clés : retrouver un fichier dont on ne connaît que le nom, filtrer par extension, localiser rapidement un journal ou un export.

### 7-Zip

- Site officiel : [https://www.7-zip.org](https://www.7-zip.org)
- Licence : GNU LGPL pour la majeure partie du code ; certaines parties sont en BSD ; le décodage RAR est soumis à la restriction unRAR ([licence](https://www.7-zip.org/license.txt))
- Plateforme : Windows (le site officiel publie aussi les sources)

Archiveur libre qui crée et extrait 7z, ZIP, TAR, et lit de nombreux autres formats. Le format 7z offre en général un meilleur taux de compression que ZIP.

Cas d'usage clés : compresser une sauvegarde, extraire une archive reçue, vérifier le contenu d'un paquet avant installation.

## Éditeurs et IDE

### Visual Studio Code

- Site officiel : [https://code.visualstudio.com](https://code.visualstudio.com)
- Code source : [https://github.com/microsoft/vscode](https://github.com/microsoft/vscode)
- Licence : le produit Visual Studio Code est distribué sous la [licence Microsoft](https://code.visualstudio.com/license) ; le dépôt `microsoft/vscode` (Code - OSS) est sous licence MIT
- Plateforme : Windows, macOS, Linux

Éditeur de code extensible avec coloration, terminal intégré, Git, débogage et un vaste catalogue d'extensions. C'est l'éditeur de référence pour beaucoup d'équipes web, Python et DevOps.

Cas d'usage clés : éditer ce dépôt Markdown, développer une API, se connecter en SSH à un serveur, déboguer un script.

### VSCodium

- Site officiel : [https://vscodium.com](https://vscodium.com)
- Code source : [https://github.com/VSCodium/vscodium](https://github.com/VSCodium/vscodium)
- Licence : MIT
- Plateforme : Windows, macOS, Linux

Build communautaire de VS Code, construit à partir des sources MIT, sans la marque Microsoft ni la télémétrie du produit officiel. L'interface et les raccourcis restent très proches de VS Code. Certaines extensions du marketplace Microsoft peuvent être indisponibles ; Open VSX est alors l'alternative habituelle.

Cas d'usage clés : même usage que VS Code, lorsque l'on veut une distribution entièrement libre.

### Zed

- Site officiel : [https://zed.dev](https://zed.dev)
- Code source : [https://github.com/zed-industries/zed](https://github.com/zed-industries/zed)
- Licence : l'éditeur est sous GPL-3.0 ; le framework d'interface `gpui` est sous Apache-2.0 ([aperçu des licences](https://zed.dev/software-overview))
- Plateforme : macOS, Linux, Windows

Éditeur de code écrit pour la rapidité, avec collaboration en temps réel, agents intégrés et une interface native. Il vise les sessions d'édition longues où la latence compte.

Cas d'usage clés : édition quotidienne de code, revue à plusieurs sur le même buffer, navigation rapide dans un grand dépôt.

### Orca

- Site officiel : [https://orca.dev/](https://orca.dev/)
- Code source : [https://github.com/stablyai/orca](https://github.com/stablyai/orca)
- Licence : MIT
- Plateforme : application desktop (macOS, Windows, Linux), CLI et application mobile

IDE conçu pour les agents de code. Orca exécute plusieurs agents (Claude Code, Codex, etc.) en parallèle, chacun dans son propre Git worktree, avec revue de diff, navigateur intégré, terminal, serveurs distants et Orca Bots (chat, e-mail, planification).

Chaque agent travaille dans un espace isolé. Vous relisez le diff, annotez une ligne et renvoyez le commentaire à l'agent. Un serveur distant ou une machine SSH permet de laisser le travail continuer lorsque le portable se met en veille.

Usage principal : faire tourner plusieurs agents de code en parallèle sur un même dépôt sans conflits.

Cas d'usage clés : découper une tâche entre deux agents, relire un diff avant fusion, piloter un agent depuis le téléphone, brancher l'abonnement d'agent déjà utilisé.

## Assistants et agents IA

### TinyHumans (OpenHuman)

- Site officiel : [https://tinyhumans.ai/](https://tinyhumans.ai/)
- Organisation GitHub : [https://github.com/orgs/tinyhumansai](https://github.com/orgs/tinyhumansai)
- Produit phare OpenHuman : [https://github.com/tinyhumansai/openhuman](https://github.com/tinyhumansai/openhuman)
- Licence : OpenHuman GPL-3.0 ; ToolRouter MIT ; Medulla GPL-3.0 ; Totum GPL-3.0
- Plateforme : vitrine de Tiny Human Intelligence Inc ; OpenHuman en application desktop locale (macOS, Windows, Linux)

`tinyhumans.ai` est la vitrine de Tiny Human Intelligence Inc. L'éditeur y présente la conception d'agents sur mesure et une suite open source : OpenHuman, ToolRouter, Medulla et Totum. Chaque produit a son propre dépôt et sa propre licence.

Le produit phare **OpenHuman** est un assistant IA personnel local. Il orchestre des agents, se connecte aux outils de travail, et s'installe comme application desktop, application terminal ou serveur. ToolRouter réduit le coût des appels d'outils. Medulla suit plusieurs agents de code. Totum vérifie des modèles physiques.

Usage principal : vitrine de l'éditeur ; son produit phare OpenHuman sert d'assistant IA desktop local relié aux applications de travail.

Cas d'usage clés : découvrir la suite TinyHumans, installer OpenHuman sur le poste, relier l'assistant aux applications déjà utilisées, consulter les dépôts de ToolRouter, Medulla et Totum.

### OpenClaw

- Site officiel : [https://openclaw.ai/](https://openclaw.ai/)
- Code source : [https://github.com/openclaw/openclaw](https://github.com/openclaw/openclaw)
- Licence : MIT
- Plateforme : application desktop et CLI (Windows, macOS, Linux) ; application mobile compagnon

Assistant IA open source qui pilote directement un ordinateur (apps, fichiers, navigateur). Il est accessible depuis un téléphone, avec tâches planifiées et intégrations WhatsApp, Telegram, Discord, Slack, iMessage et Signal.

Vous choisissez ce que l'agent peut atteindre. L'application mobile se couple à OpenClaw déjà lancé sur un ordinateur. Les fournisseurs de modèles hébergés reçoivent la conversation et les données utiles aux outils.

Usage principal : assistant personnel qui agit directement sur sa propre machine, y compris à distance.

Cas d'usage clés : confier une tâche depuis le téléphone, planifier un travail récurrent, dialoguer avec l'agent depuis une messagerie, automatiser une action dans le navigateur ou les fichiers locaux.

### MausBot

- Site officiel : [https://mausbot.com/](https://mausbot.com/)
- Code source : [https://github.com/milind-soni/OpenMausBot](https://github.com/milind-soni/OpenMausBot)
- Licence : Apache-2.0
- Plateforme : application desktop (macOS, Windows 64 bits, Linux x86-64), applications mobiles compagnon, cloud optionnel

Alternative open source à Grok Bot. MausBot fait tourner une équipe de bots en parallèle, chacun avec son rôle, son modèle et éventuellement son propre ordinateur, avec validation humaine avant certaines actions.

L'application desktop est gratuite. Vous apportez un compte ou une clé de modèle. Les applications téléphone se connectent à la machine ou au serveur qui héberge les bots. Une offre cloud optionnelle fait tourner les planifications en continu.

Usage principal : confier des tâches récurrentes (boîte mail, relances, support, factures) à plusieurs bots sur sa machine.

Cas d'usage clés : brief du matin, tri du support, relance commerciale, préparation de factures, validation d'une action avant envoi.

La fiche et le contexte de licence figurent aussi dans [Logiciels sous licence Apache](logiciels-licence-apache.md).

### Rakazo

- Site officiel : [https://rakazo.com/](https://rakazo.com/)
- Code source : [https://github.com/elie222/rakazo](https://github.com/elie222/rakazo)
- Licence : Apache-2.0
- Plateforme : web, desktop (macOS, Windows, Linux) et mobile ; auto-hébergé ou cloud

Alternative open source à Grok Bot, publiée par Inbox Zero Inc. Rakazo fait tourner une équipe de bots avec mémoire, ordinateur et navigateur dédiés, connecteurs (Gmail, GitHub, Notion, MCP), déclencheurs planifiés, webhooks ou événements, et modèles locaux (Ollama, LM Studio).

Chaque bot peut garder ce qu'il apprend. Vous choisissez les actions qui attendent votre accord, comme l'envoi d'un e-mail. L'instance peut tourner chez vous ou via l'offre cloud du projet.

Usage principal : déléguer des tâches métier récurrentes à des bots que l'on possède et peut héberger soi-même.

Cas d'usage clés : vider une boîte mail, préparer des relances, suivre des renouvellements, brancher un modèle local, héberger l'équipe de bots sur son serveur.

Voir aussi les fiches dans [Applications web et extensions](applications-web-et-extensions.md) et [Logiciels sous licence Apache](logiciels-licence-apache.md).

## Productivité

### Obsidian

- Site officiel : [https://obsidian.md](https://obsidian.md)
- Licence : logiciel propriétaire, gratuit pour un usage personnel, commercial et associatif ([licence](https://obsidian.md/license))
- Plateforme : Windows, macOS, Linux, mobile

Application de prise de notes Markdown locale. Chaque note est un fichier texte sur le disque, lisible hors d'Obsidian. Les liens entre pages forment un graphe de connaissances, et des plugins communautaires ajoutent recherche, tableaux, tâches ou publication.

Cas d'usage clés : base de connaissances personnelle, journal technique, documentation d'équipe versionnable, exploration des liens entre notes.

### Hyperbox

- Site officiel : [https://hyperbox.email](https://hyperbox.email)
- Code source : [https://github.com/daedlock/hyperbox](https://github.com/daedlock/hyperbox)
- Licence : GPL-3.0 ou ultérieure
- Plateforme : Linux, macOS, Windows

Client e-mail desktop rapide multiplateforme (Linux, macOS, Windows) avec palette de commandes, raccourcis clavier, recherche locale et support CalDAV.

Hyperbox regroupe plusieurs comptes dans une seule fenêtre. Le courrier reste sur l'ordinateur, la recherche plein texte s'exécute en local, et le calendrier accepte Google, Microsoft 365 et CalDAV. `Ctrl+K` ouvre la palette de commandes.

Cas d'usage clés : lire et chercher son courrier hors ligne, piloter la boîte au clavier, consulter un agenda CalDAV à côté des messages.

### Mirada

- Code source : [https://github.com/jleiva831/mirada](https://github.com/jleiva831/mirada)
- Licence : MIT
- Plateforme : Linux ; macOS expérimental depuis les sources

Téléprompteur open source desktop (Linux et macOS) qui s'affiche sous la webcam et fait défiler le texte à la voix localement, sans envoyer l'audio dans le cloud.

Mirada place le script dans une bande collée au bord supérieur de l'écran, sous la caméra. Le texte avance tant que le micro détecte de la voix, et s'arrête pendant les pauses. La détection mesure le volume localement.

Cas d'usage clés : enregistrer une vidéo en gardant le regard vers la caméra, lire un script de démo, présenter sans faire défiler le texte à la main.

## Transfert, API et bases de données

### Bruno

- Site officiel : [https://www.usebruno.com](https://www.usebruno.com)
- Code source : [https://github.com/usebruno/bruno](https://github.com/usebruno/bruno)
- Licence : MIT
- Plateforme : Windows, macOS, Linux

Client API desktop qui enregistre les collections sous forme de fichiers texte dans le dépôt Git. Les requêtes restent sur la machine : Bruno n'impose pas de compte cloud pour travailler.

Cas d'usage clés : explorer une API REST, versionner des scénarios de requêtes avec le code, rejouer un appel pendant un incident.

### DBeaver

- Site officiel : [https://dbeaver.io](https://dbeaver.io)
- Code source : [https://github.com/dbeaver/dbeaver](https://github.com/dbeaver/dbeaver)
- Licence : Apache-2.0 pour DBeaver Community
- Plateforme : Windows, macOS, Linux

Client SQL universel. Une même interface permet de se connecter à PostgreSQL, MySQL, SQLite, SQL Server et de nombreux autres moteurs, d'exécuter des requêtes et d'inspecter le schéma.

Cas d'usage clés : explorer une base de développement, exporter un résultat, comparer des schémas.

### LocalSend

- Site officiel : [https://localsend.org](https://localsend.org)
- Code source : [https://github.com/localsend/localsend](https://github.com/localsend/localsend)
- Licence : Apache-2.0
- Plateforme : Windows, macOS, Linux, Android, iOS

Application de transfert de fichiers sur le réseau local, sans compte et sans serveur intermédiaire. Les appareils se découvrent mutuellement tant qu'ils partagent le même réseau.

Cas d'usage clés : envoyer un dossier entre un PC et un téléphone, partager un export sans clé USB, transférer dans un réseau isolé.

## Sécurité locale

### Bitwarden

- Site officiel : [https://bitwarden.com](https://bitwarden.com)
- Code source : [https://github.com/bitwarden/clients](https://github.com/bitwarden/clients)
- Licence : GPL-3.0 pour le code client principal ; certaines fonctions d'entreprise sont sous Bitwarden License
- Plateforme : Windows, macOS, Linux (aussi web, mobile et extension)

Gestionnaire de mots de passe avec coffre chiffré, générateur, et synchronisation optionnelle. Le client desktop sert à déverrouiller le coffre et à remplir les identifiants hors du navigateur.

Cas d'usage clés : stocker les mots de passe d'équipe, générer des secrets uniques, partager un coffre d'organisation.

### KeePassXC

- Site officiel : [https://keepassxc.org](https://keepassxc.org)
- Code source : [https://github.com/keepassxreboot/keepassxc](https://github.com/keepassxreboot/keepassxc)
- Licence : GPL-3.0
- Plateforme : Windows, macOS, Linux

Gestionnaire de mots de passe local. Le coffre est un fichier chiffré que vous conservez vous-même, sans service cloud obligatoire. KeePassXC 2.7.9 a reçu un visa de sécurité de l'ANSSI.

Cas d'usage clés : coffre hors ligne, poste sans synchronisation cloud, stockage de clés et de notes sensibles.

## Multimédia et capture

### VLC

- Site officiel : [https://www.videolan.org](https://www.videolan.org)
- Code source : [https://github.com/videolan/vlc](https://github.com/videolan/vlc)
- Licence : GPL-2.0
- Plateforme : Windows, macOS, Linux, mobile

Lecteur multimédia libre qui lit la plupart des formats audio et vidéo sans codec pack séparé. Il lit aussi des flux réseau et des DVD.

Cas d'usage clés : lire un enregistrement d'incident, vérifier un export vidéo, ouvrir un fichier qu'un lecteur système refuse.

### Flameshot

- Site officiel : [https://flameshot.org](https://flameshot.org)
- Code source : [https://github.com/flameshot-org/flameshot](https://github.com/flameshot-org/flameshot)
- Licence : GPL-3.0
- Plateforme : Linux, Windows, macOS

Outil de capture d'écran avec annotation immédiate : flèches, cadres, texte et flou. La capture peut être copiée, enregistrée ou envoyée.

Cas d'usage clés : illustrer un ticket, masquer une donnée sensible avant partage, documenter une interface.

### ShareX

- Site officiel : [https://getsharex.com](https://getsharex.com)
- Code source : [https://github.com/ShareX/ShareX](https://github.com/ShareX/ShareX)
- Licence : GPL-3.0
- Plateforme : Windows

Suite de capture pour Windows : capture d'écran, enregistrement, OCR, et envoi vers de nombreuses destinations. Les flux après capture sont configurables.

Cas d'usage clés : capturer une région d'écran, enregistrer une courte démo, automatiser l'envoi d'une capture.

## Aperçus officiels

Visuels officiels des outils ajoutés dans cette série, enregistrés localement. Chaque image provient du site officiel du projet.

### Orca

![Aperçu officiel — Orca](assets/screenshots/orca.webp)

Source : [https://orca.dev/](https://orca.dev/)

### TinyHumans (OpenHuman)

![Aperçu officiel — TinyHumans](assets/screenshots/tinyhumans.webp)

Source : [https://tinyhumans.ai/](https://tinyhumans.ai/)

### OpenClaw

![Aperçu officiel — OpenClaw](assets/screenshots/openclaw.webp)

Source : [https://openclaw.ai/](https://openclaw.ai/)

### MausBot

![Aperçu officiel — MausBot](assets/screenshots/mausbot.webp)

Source : [https://mausbot.com/](https://mausbot.com/)

### Rakazo

![Aperçu officiel — Rakazo](assets/screenshots/rakazo.webp)

Source : [https://rakazo.com/](https://rakazo.com/)

[← Retour à l'index Outils](./README.md)
