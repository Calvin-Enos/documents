# Logiciels sous licence Apache 2.0

La [licence Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0) est une licence open source permissive, publiée par l'[Apache Software Foundation](https://www.apache.org/licenses/). Elle autorise l'usage, la modification et la redistribution, y compris dans un produit commercial, à condition de conserver les mentions de copyright et de licence, et d'indiquer les modifications apportées.

## Ce que permet la licence Apache 2.0

En résumé, Apache-2.0 permet de :

- utiliser le logiciel pour tout usage, y compris commercial ;
- étudier, modifier et redistribuer le code source ou les binaires ;
- intégrer le logiciel dans un produit sous une autre licence, tant que les obligations de notice sont respectées ;
- bénéficier d'une **concession de brevets** explicite de la part des contributeurs.

Elle demande en contrepartie de :

- fournir une copie de la licence avec la redistribution ;
- conserver les avis de copyright, de licence et d'attribution ;
- signaler les fichiers modifiés ;
- ne pas utiliser les marques du projet sans autorisation.

Apache-2.0 n'impose pas de republier les modifications sous la même licence. C'est une licence **permissive**, distincte des licences copyleft comme la GPL.

Les projets ci-dessous ont été vérifiés comme publiés sous **Apache-2.0**. Pour Android Open Source Project, le code AOSP est majoritairement sous Apache-2.0 ; le noyau Linux reste sous GPL-2.0.

## Tableau récapitulatif

| Outil | Type / Plateforme | Licence | Rôle |
| --- | --- | --- | --- |
| [Apache HTTP Server](https://httpd.apache.org) | Serveur web · multiplateforme | Apache-2.0 | Serveur HTTP historique de l'ASF |
| [Apache Kafka](https://kafka.apache.org) | Streaming · cluster | Apache-2.0 | Journal d'événements distribué |
| [Apache Spark](https://spark.apache.org) | Traitement de données · cluster | Apache-2.0 | Calcul distribué batch et streaming |
| [Apache Airflow](https://airflow.apache.org) | Orchestration · serveur | Apache-2.0 | Planification de pipelines de données |
| [Apache Superset](https://superset.apache.org) | Application web | Apache-2.0 | Exploration et visualisation de données |
| [Apache Cassandra](https://cassandra.apache.org) | Base NoSQL · cluster | Apache-2.0 | Base distribuée haute disponibilité |
| [Apache Lucene](https://lucene.apache.org) | Bibliothèque · JVM | Apache-2.0 | Moteur de recherche et d'indexation |
| [Apache Guacamole](https://guacamole.apache.org) | Passerelle web | Apache-2.0 | Bureau distant dans le navigateur |
| [Apache Arrow](https://arrow.apache.org) | Bibliothèque · multi-langages | Apache-2.0 | Format colonnaire en mémoire |
| [Apache Iceberg](https://iceberg.apache.org) | Format de table · data lake | Apache-2.0 | Tables analytiques sur stockage objet |
| [Apache Tomcat](https://tomcat.apache.org) | Serveur d'applications · JVM | Apache-2.0 | Conteneur Servlet et JSP |
| [Apache Maven](https://maven.apache.org) | Build · JVM | Apache-2.0 | Gestion de projet et de dépendances Java |
| [Kubernetes](https://kubernetes.io) | Orchestration · cluster | Apache-2.0 | Orchestration de conteneurs |
| [Prometheus](https://prometheus.io) | Supervision · serveur | Apache-2.0 | Collecte de métriques et alertes |
| [Envoy](https://www.envoyproxy.io) | Proxy · cloud-native | Apache-2.0 | Proxy de service et edge proxy |
| [ClickHouse](https://clickhouse.com) | Base analytique · serveur | Apache-2.0 | Base colonnaire pour l'analytique |
| [TensorFlow](https://www.tensorflow.org) | Bibliothèque · multiplateforme | Apache-2.0 | Framework de machine learning |
| [Android Open Source Project](https://source.android.com) | Système · mobile | Apache-2.0 (AOSP) | Sources ouvertes d'Android |
| [Helm](https://helm.sh) | CLI · Kubernetes | Apache-2.0 | Gestionnaire de paquets Kubernetes |
| [etcd](https://etcd.io) | Base clé-valeur · cluster | Apache-2.0 | Stockage distribué de configuration |
| [Dexie.js](https://dexie.org) | Bibliothèque · Web, mobile, desktop | Apache-2.0 | Wrapper IndexedDB offline-first |
| [RxDB](https://rxdb.info) | Bibliothèque · JavaScript | Apache-2.0 (cœur) | Base locale offline-first réactive |
| [Playwright](https://playwright.dev) | Framework · multi-navigateurs | Apache-2.0 | Tests end-to-end Chromium, Firefox et WebKit |
| [Coolify](https://coolify.io) | PaaS · auto-hébergé | Apache-2.0 | Déploiement d'applications sur vos serveurs |
| [Databasus](https://databasus.com/) | Application web auto-hébergée · Docker / Kubernetes | Apache-2.0 | Sauvegarde PostgreSQL, PITR et vérification des restaurations |
| [MausBot](https://mausbot.com/) | Desktop · macOS, Windows, Linux ; mobile compagnon | Apache-2.0 | Équipe de bots open source, alternative à Grok Bot |
| [Rakazo](https://rakazo.com/) | Web, desktop et mobile · auto-hébergé ou cloud | Apache-2.0 | Équipe de bots avec mémoire, connecteurs et modèles locaux |

## Projets de l'Apache Software Foundation

### Apache HTTP Server

- Site officiel : [https://httpd.apache.org](https://httpd.apache.org)
- Code source : [https://github.com/apache/httpd](https://github.com/apache/httpd)
- Licence : Apache-2.0

Serveur HTTP de l'ASF, souvent appelé Apache ou `httpd`. Il sert des sites, agit comme reverse proxy via des modules, et reste très présent sur les hébergements mutualisés et les infrastructures classiques.

Cas d'usage clés : hébergement web, virtual hosts, modules d'authentification et de réécriture d'URL.

### Apache Kafka

- Site officiel : [https://kafka.apache.org](https://kafka.apache.org)
- Code source : [https://github.com/apache/kafka](https://github.com/apache/kafka)
- Licence : Apache-2.0

Plateforme de streaming distribué. Kafka conserve des journaux d'événements durables, que plusieurs consommateurs peuvent lire indépendamment.

Cas d'usage clés : bus d'événements, ingestion de logs, découplage entre producteurs et consommateurs.

### Apache Spark

- Site officiel : [https://spark.apache.org](https://spark.apache.org)
- Code source : [https://github.com/apache/spark](https://github.com/apache/spark)
- Licence : Apache-2.0

Moteur de calcul distribué pour le traitement batch, le SQL analytique, le streaming et le machine learning à grande échelle.

Cas d'usage clés : ETL volumineux, agrégations sur un cluster, préparation de jeux de données.

### Apache Airflow

- Site officiel : [https://airflow.apache.org](https://airflow.apache.org)
- Code source : [https://github.com/apache/airflow](https://github.com/apache/airflow)
- Licence : Apache-2.0

Orchestrateur de workflows. Les pipelines sont décrits en Python (DAG), planifiés, supervisés et rejoués depuis une interface web.

Cas d'usage clés : enchaîner des jobs data, relancer une tâche en échec, suivre l'historique d'exécution.

### Apache Superset

- Site officiel : [https://superset.apache.org](https://superset.apache.org)
- Code source : [https://github.com/apache/superset](https://github.com/apache/superset)
- Licence : Apache-2.0

Application web d'exploration et de visualisation. Superset se connecte à de nombreuses bases SQL et permet de construire des graphiques et des tableaux de bord.

Cas d'usage clés : dashboard métier, exploration SQL, partage de visualisations en lecture.

### Apache Cassandra

- Site officiel : [https://cassandra.apache.org](https://cassandra.apache.org)
- Code source : [https://github.com/apache/cassandra](https://github.com/apache/cassandra)
- Licence : Apache-2.0

Base NoSQL distribuée, conçue pour rester disponible même en cas de panne de nœud. Les données sont réparties et répliquées sur le cluster.

Cas d'usage clés : écritures massives, données réparties géographiquement, service qui doit rester joignable pendant une maintenance.

### Apache Lucene

- Site officiel : [https://lucene.apache.org](https://lucene.apache.org)
- Code source : [https://github.com/apache/lucene](https://github.com/apache/lucene)
- Licence : Apache-2.0

Bibliothèque Java d'indexation et de recherche plein texte. Lucene est le moteur sous-jacent de plusieurs moteurs de recherche, dont Elasticsearch et Solr.

Cas d'usage clés : recherche dans un catalogue, indexation de documents, base d'un moteur de recherche interne.

### Apache Guacamole

- Site officiel : [https://guacamole.apache.org](https://guacamole.apache.org)
- Code source : [https://github.com/apache/guacamole-client](https://github.com/apache/guacamole-client)
- Licence : Apache-2.0

Passerelle de bureau distant sans client local. Guacamole affiche RDP, VNC ou SSH dans le navigateur, via un serveur central.

Cas d'usage clés : accès bastion web, support à distance, lab accessible sans client VPN lourd.

Voir aussi la fiche dans [Réseaux, proxy et serveurs](reseaux-proxy-et-serveurs.md).

### Apache Arrow

- Site officiel : [https://arrow.apache.org](https://arrow.apache.org)
- Code source : [https://github.com/apache/arrow](https://github.com/apache/arrow)
- Licence : Apache-2.0

Format colonnaire en mémoire, partagé entre langages. Arrow évite de recopier et de reconvertir les données entre Python, Java, C++ et d'autres moteurs.

Cas d'usage clés : échange rapide entre outils data, lecture de fichiers Parquet, pipelines analytiques.

### Apache Iceberg

- Site officiel : [https://iceberg.apache.org](https://iceberg.apache.org)
- Code source : [https://github.com/apache/iceberg](https://github.com/apache/iceberg)
- Licence : Apache-2.0

Format de table ouvert pour les data lakes. Iceberg ajoute schéma évolutif, snapshots et transactions sur des fichiers stockés dans un lac de données.

Cas d'usage clés : table analytique fiable sur stockage objet, évolution de schéma, lecture concurrente par Spark ou d'autres moteurs.

### Apache Tomcat

- Site officiel : [https://tomcat.apache.org](https://tomcat.apache.org)
- Code source : [https://github.com/apache/tomcat](https://github.com/apache/tomcat)
- Licence : Apache-2.0

Conteneur d'applications Java qui implémente les spécifications Servlet et JSP. Tomcat exécute des applications web Java derrière un connecteur HTTP.

Cas d'usage clés : déployer une application Java, servir des Servlet, héberger un service interne JVM.

### Apache Maven

- Site officiel : [https://maven.apache.org](https://maven.apache.org)
- Code source : [https://github.com/apache/maven](https://github.com/apache/maven)
- Licence : Apache-2.0

Outil de build et de gestion de dépendances pour les projets Java. Maven décrit le projet dans un `pom.xml` et résout les bibliothèques depuis des dépôts.

Cas d'usage clés : compiler un projet Java, publier un artefact, standardiser le cycle de build d'une équipe.

## Grands outils tiers sous Apache-2.0

### Kubernetes

- Site officiel : [https://kubernetes.io](https://kubernetes.io)
- Code source : [https://github.com/kubernetes/kubernetes](https://github.com/kubernetes/kubernetes)
- Licence : Apache-2.0

Orchestrateur de conteneurs. Kubernetes déploie, met à l'échelle et répare des charges de travail déclarées, sur un cluster de machines.

Cas d'usage clés : héberger des microservices, rolling update, auto-réparation d'un pod en échec.

### Prometheus

- Site officiel : [https://prometheus.io](https://prometheus.io)
- Code source : [https://github.com/prometheus/prometheus](https://github.com/prometheus/prometheus)
- Licence : Apache-2.0

Système de supervision qui collecte des métriques en mode pull, les stocke en séries temporelles, et déclenche des alertes via des règles.

Cas d'usage clés : surveiller CPU, latence et erreurs, alerter une astreinte, alimenter des tableaux Grafana.

### Envoy

- Site officiel : [https://www.envoyproxy.io](https://www.envoyproxy.io)
- Code source : [https://github.com/envoyproxy/envoy](https://github.com/envoyproxy/envoy)
- Licence : Apache-2.0

Proxy L4/L7 conçu pour les architectures cloud-native. Envoy sert de sidecar, d'ingress ou d'edge proxy, avec observabilité et routage avancé.

Cas d'usage clés : maillage de services, terminaison TLS en entrée de cluster, répartition fine du trafic.

### ClickHouse

- Site officiel : [https://clickhouse.com](https://clickhouse.com)
- Code source : [https://github.com/ClickHouse/ClickHouse](https://github.com/ClickHouse/ClickHouse)
- Licence : Apache-2.0

Base de données colonnaire orientée analytique. ClickHouse exécute des agrégations sur de très grands volumes avec une latence faible.

Cas d'usage clés : tableaux de bord temps réel, analyse de logs, requêtes OLAP.

### TensorFlow

- Site officiel : [https://www.tensorflow.org](https://www.tensorflow.org)
- Code source : [https://github.com/tensorflow/tensorflow](https://github.com/tensorflow/tensorflow)
- Licence : Apache-2.0

Framework de machine learning pour entraîner et déployer des modèles, du prototype jusqu'à la production, sur CPU, GPU ou TPU.

Cas d'usage clés : entraînement d'un modèle, inférence, expérimentation en recherche appliquée.

### Android Open Source Project

- Site officiel : [https://source.android.com](https://source.android.com)
- Licence : Apache-2.0 pour le code AOSP ; le noyau Linux reste sous GPL-2.0

Ensemble des sources ouvertes d'Android publiées par Google. AOSP permet d'étudier, de compiler et d'adapter le système, dans le respect des licences de chaque composant.

Cas d'usage clés : comprendre l'architecture Android, construire une image AOSP, contribuer à un composant ouvert.

### Helm

- Site officiel : [https://helm.sh](https://helm.sh)
- Code source : [https://github.com/helm/helm](https://github.com/helm/helm)
- Licence : Apache-2.0

Gestionnaire de paquets pour Kubernetes. Un chart Helm décrit une application et ses valeurs ; Helm l'installe, la met à jour et la désinstalle comme une unité.

Cas d'usage clés : déployer une stack reproductible, paramétrer un chart par environnement, versionner une release Kubernetes.

### etcd

- Site officiel : [https://etcd.io](https://etcd.io)
- Code source : [https://github.com/etcd-io/etcd](https://github.com/etcd-io/etcd)
- Licence : Apache-2.0

Base clé-valeur distribuée, fortement cohérente. Kubernetes s'en sert comme magasin de configuration et d'état du cluster.

Cas d'usage clés : stockage de configuration distribuée, coordination de services, backend d'état d'un orchestrateur.

### Dexie.js

- Site officiel : [https://dexie.org](https://dexie.org)
- Code source : [https://github.com/dexie/Dexie.js](https://github.com/dexie/Dexie.js)
- Licence : Apache-2.0

Wrapper JavaScript/TypeScript minimaliste pour IndexedDB. Dexie simplifie le stockage local offline-first dans le navigateur, avec des requêtes Promise et une compatibilité React, Vue, Angular et Svelte. Dexie Cloud, proposé à part, ajoute synchronisation temps réel et authentification.

Cas d'usage clés : application hors ligne, cache local d'une PWA, stockage structuré dans le navigateur.

Voir aussi la fiche dans [Applications web et extensions](applications-web-et-extensions.md).

### RxDB

- Site officiel : [https://rxdb.info](https://rxdb.info)
- Code source : [https://github.com/pubkey/rxdb](https://github.com/pubkey/rxdb)
- Licence : Apache-2.0 pour le cœur open source ; les plugins Premium sont sous licence commerciale

Base de données locale offline-first réactive pour JavaScript. Le cœur Apache-2.0 couvre les schémas, les requêtes, la réplication et des stockages par défaut. Certains stockages de production et plugins avancés font partie de l'offre Premium.

Cas d'usage clés : application locale-first, synchronisation hors ligne, liste réactive.

Voir aussi la fiche dans [Applications web et extensions](applications-web-et-extensions.md).

### Playwright

- Site officiel : [https://playwright.dev](https://playwright.dev)
- Code source : [https://github.com/microsoft/playwright](https://github.com/microsoft/playwright)
- Licence : Apache-2.0

Framework de tests end-to-end maintenu par Microsoft. Playwright pilote Chromium, Firefox et WebKit avec une seule API, et produit traces, captures et vidéos pour diagnostiquer un échec.

Cas d'usage clés : parcours de connexion, non-régression d'interface, test multi-navigateurs en CI.

Voir aussi la fiche dans [Applications web et extensions](applications-web-et-extensions.md).

### Coolify

- Site officiel : [https://coolify.io](https://coolify.io)
- Code source : [https://github.com/coollabsio/coolify](https://github.com/coollabsio/coolify)
- Licence : Apache-2.0

PaaS open source auto-hébergeable. Coolify déploie sites, applications, bases et services en un clic sur vos serveurs, comme alternative à Vercel, Heroku ou Netlify.

Cas d'usage clés : déployer depuis Git, héberger une petite stack sur un VPS, garder le contrôle de l'infrastructure.

Voir aussi la fiche dans [Auto-hébergement et homelab](auto-hebergement-et-homelab.md).

### Databasus

- Site officiel : [https://databasus.com/](https://databasus.com/)
- Code source : [https://github.com/databasus/databasus](https://github.com/databasus/databasus)
- Licence : Apache-2.0

Outil auto-hébergé de sauvegarde de bases, centré sur PostgreSQL, avec aussi MySQL, MariaDB, MongoDB et SQLite. Databasus planifie les sauvegardes, les envoie vers S3, Azure ou FTP, notifie l'équipe, permet une récupération ponctuelle (PITR) et vérifie les restaurations.

Usage principal : automatiser et vérifier des sauvegardes PostgreSQL.

Cas d'usage clés : sauvegarde planifiée, alerte en cas d'échec, restauration à un instant donné.

Voir aussi la fiche dans [Auto-hébergement et homelab](auto-hebergement-et-homelab.md).

### MausBot

- Site officiel : [https://mausbot.com/](https://mausbot.com/)
- Code source : [https://github.com/milind-soni/OpenMausBot](https://github.com/milind-soni/OpenMausBot)
- Licence : Apache-2.0

Alternative open source à Grok Bot. MausBot fait tourner une équipe de bots en parallèle sur macOS, Windows ou Linux, avec applications mobiles compagnon et cloud optionnel. Certaines actions attendent une validation humaine.

Usage principal : confier des tâches récurrentes à plusieurs bots sur sa machine.

Cas d'usage clés : boîte mail, relances, support, factures.

Voir aussi la fiche dans [Applications desktop](applications-desktop.md).

### Rakazo

- Site officiel : [https://rakazo.com/](https://rakazo.com/)
- Code source : [https://github.com/elie222/rakazo](https://github.com/elie222/rakazo)
- Licence : Apache-2.0

Alternative open source à Grok Bot, publiée par Inbox Zero Inc. Rakazo fait tourner une équipe de bots avec mémoire, ordinateur dédié, connecteurs (Gmail, GitHub, Notion, MCP), déclencheurs et modèles locaux (Ollama, LM Studio). L'outil s'utilise en web, desktop ou mobile, auto-hébergé ou via le cloud du projet.

Usage principal : déléguer des tâches métier récurrentes à des bots que l'on possède et peut héberger soi-même.

Cas d'usage clés : tâches métier récurrentes, modèles locaux, hébergement de l'équipe de bots.

Voir aussi les fiches dans [Applications desktop](applications-desktop.md) et [Applications web et extensions](applications-web-et-extensions.md).

## Aperçus officiels

Visuels officiels des outils Apache-2.0 ajoutés dans cette série, enregistrés localement. Chaque image provient du site officiel ou du dépôt GitHub du projet.

### Dexie.js

![Aperçu officiel — Dexie.js](assets/screenshots/dexie.webp)

Source : [https://dexie.org](https://dexie.org)

### RxDB

![Aperçu officiel — RxDB](assets/screenshots/rxdb.webp)

Source : [https://rxdb.info](https://rxdb.info)

### Playwright

![Aperçu officiel — Playwright](assets/screenshots/playwright.webp)

Source : [documentation officielle Playwright](https://playwright.dev/docs/intro)

### Coolify

![Aperçu officiel — Coolify](assets/screenshots/coolify.webp)

Source : [dépôt GitHub coollabsio/coolify](https://github.com/coollabsio/coolify)

### Databasus

![Aperçu officiel — Databasus](assets/screenshots/databasus.webp)

Source : [https://databasus.com/](https://databasus.com/)

### MausBot

![Aperçu officiel — MausBot](assets/screenshots/mausbot.webp)

Source : [https://mausbot.com/](https://mausbot.com/)

### Rakazo

![Aperçu officiel — Rakazo](assets/screenshots/rakazo.webp)

Source : [https://rakazo.com/](https://rakazo.com/)

[← Retour à l'index Outils](./README.md)
