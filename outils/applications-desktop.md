# Applications desktop

Applications installées sur le poste : gestion de fichiers, édition de code, notes, transfert, bases de données, multimédia et sécurité locale.

## Tableau récapitulatif

| Outil | Type / Plateforme | Licence | Rôle |
| --- | --- | --- | --- |
| [RustyFiles](https://rustyfiles.com) | Desktop · Windows, macOS | MIT | Explorateur de fichiers rapide écrit en Rust |
| [Everything](https://www.voidtools.com) | Desktop · Windows | Freeware (licence MIT) | Recherche instantanée de fichiers par nom |
| [7-Zip](https://www.7-zip.org) | Desktop · Windows | LGPL (avec exceptions) | Compression et extraction d'archives |
| [Visual Studio Code](https://code.visualstudio.com) | Desktop · Windows, macOS, Linux | Produit Microsoft ; sources MIT | Éditeur de code extensible |
| [VSCodium](https://vscodium.com) | Desktop · Windows, macOS, Linux | MIT | Build communautaire de VS Code sans télémétrie Microsoft |
| [Zed](https://zed.dev) | Desktop · macOS, Linux, Windows | GPL-3.0 (éditeur) ; Apache-2.0 (`gpui`) | Éditeur de code rapide, collaboration intégrée |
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

[← Retour à l'index Outils](./README.md)
