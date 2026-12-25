# Comparatif AWS, Azure et GCP

AWS, Microsoft Azure et Google Cloud Platform (GCP) proposent des briques proches, avec des noms et des intégrations différents. Ce guide aide à s'orienter, sans prétendre à un classement universel.

## Correspondance des services courants

| Besoin | AWS | Azure | GCP |
| --- | --- | --- | --- |
| Machine virtuelle | EC2 | Virtual Machines | Compute Engine |
| Conteneurs managés | ECS / EKS | AKS / Container Apps | GKE / Cloud Run |
| Fonctions | Lambda | Functions | Cloud Functions / Cloud Run functions |
| Stockage objet | S3 | Blob Storage | Cloud Storage |
| Disque VM | EBS | Managed Disks | Persistent Disk |
| Réseau privé | VPC | Virtual Network | VPC |
| Base SQL managée | RDS / Aurora | Azure SQL / Database | Cloud SQL / AlloyDB |
| NoSQL clé-valeur / document | DynamoDB | Cosmos DB | Firestore / Bigtable |
| File de messages | SQS | Queue Storage / Service Bus | Pub/Sub |
| DNS | Route 53 | Azure DNS | Cloud DNS |
| Identité | IAM | Microsoft Entra ID + RBAC | Cloud IAM |
| Secrets | Secrets Manager | Key Vault | Secret Manager |
| Supervision | CloudWatch | Azure Monitor | Cloud Monitoring |
| Kubernetes | EKS | AKS | GKE |

Les noms évoluent : vérifiez toujours la documentation officielle du fournisseur avant un choix d'architecture.

## Forces souvent citées

| Fournisseur | Points forts fréquents |
| --- | --- |
| AWS | Catalogue très large, maturité, écosystème, présence mondiale |
| Azure | Intégration Microsoft (Entra ID, Windows, Microsoft 365), entreprises déjà équipées |
| GCP | Data, Kubernetes, réseau, simplicité de certains services managés |

Ces tendances dépendent du contexte : compétences internes, contrats, localisation des données et services réellement utilisés.

## Critères de choix

| Critère | Questions à poser |
| --- | --- |
| Compétences | L'équipe connaît-elle déjà un fournisseur ? |
| Intégration | Faut-il s'aligner sur un SI Microsoft, Google ou autre ? |
| Données | Où doivent résider les données ? |
| Services | Le service managé nécessaire existe-t-il dans la région visée ? |
| Coût | Quel est le coût complet : calcul, stockage, réseau, support ? |
| Sortie | Comment migrer ou exporter si le besoin change ? |

## Exemple de lecture d'architecture

Une application web simple peut se décliner ainsi :

| Couche | AWS | Azure | GCP |
| --- | --- | --- | --- |
| Entrée HTTPS | ALB + ACM | Application Gateway | Cloud Load Balancing |
| Application | ECS Fargate | Container Apps | Cloud Run |
| Base | RDS PostgreSQL | Azure Database for PostgreSQL | Cloud SQL |
| Fichiers | S3 | Blob Storage | Cloud Storage |
| Secrets | Secrets Manager | Key Vault | Secret Manager |

## CLI : premiers repères

```bash
# AWS
aws sts get-caller-identity
aws s3 ls

# Azure
az account show
az group list --output table

# GCP
gcloud auth list
gcloud config list
gcloud projects list
```

Ces commandes supposent une CLI déjà installée et authentifiée. Ne stockez pas les clés d'accès dans le dépôt Git.

## Multi-cloud

Le multi-cloud peut réduire une dépendance, mais il augmente :

- la complexité réseau et identité ;
- le coût d'exploitation ;
- le nombre d'outils et de compétences.

Pour une première plateforme, un fournisseur principal bien maîtrisé est souvent plus sûr qu'une dispersion précoce.

## Bonnes pratiques

- Comparez les services **équivalents réellement managés**, pas seulement les VM.
- Vérifiez la disponibilité régionale du service choisi.
- Estimez les coûts avec la calculatrice officielle et un scénario de charge.
- Standardisez les noms, tags et conventions IAM dès le départ.
- Documentez les correspondances internes pour l'équipe.

## Pièges courants

- Choisir un fournisseur uniquement sur le prix d'une VM.
- Ignorer les coûts de transfert de données.
- Mélanger les consoles sans inventaire central.
- Recréer à la main ce qu'un service managé ferait mieux.
- Supposer qu'un service a le même comportement d'un cloud à l'autre.

[← Retour à l'index Cloud](./README.md)
