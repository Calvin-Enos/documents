# Fondamentaux du cloud

Le cloud computing fournit des ressources informatiques à la demande : calcul, stockage, réseau, bases de données et services managés. Vous consommez ces ressources sans gérer tout le matériel sous-jacent.

## Modèles de service

| Modèle | Vous gérez | Le fournisseur gère | Exemple |
| --- | --- | --- | --- |
| IaaS | OS, runtime, application | Matériel, virtualisation, réseau de base | Machine virtuelle |
| PaaS | Application et données | OS, runtime, montée en charge de la plateforme | Service d'hébergement d'app |
| SaaS | Usage et configuration métier | Application complète | Messagerie, suite bureautique |
| FaaS | Fonction et déclencheur | Exécution, scalabilité, serveurs | Fonction déclenchée par un événement |

Plus le modèle est managé, moins vous administrez, et plus vous dépendez des choix du fournisseur.

## Modèles de déploiement

| Modèle | Description |
| --- | --- |
| Cloud public | Ressources mutualisées d'un fournisseur |
| Cloud privé | Infrastructure dédiée à une organisation |
| Hybride | Combinaison de privé / on-premise et public |
| Multi-cloud | Plusieurs fournisseurs publics |

## Régions et zones

- Une **région** est une zone géographique (ex. Europe de l'Ouest).
- Une **zone de disponibilité** est un datacenter ou groupe de datacenters isolé dans une région.
- Déployer sur plusieurs zones améliore la disponibilité.
- Le choix de région dépend de la latence, de la conformité et du coût.

## Responsabilité partagée

Le fournisseur sécurise le cloud (datacenters, hyperviseur, réseau physique). Vous sécurisez ce que vous y placez : identités, configuration, données, systèmes d'exploitation selon le service, et applications.

| Couche | IaaS | PaaS | SaaS |
| --- | --- | --- | --- |
| Données et accès | Client | Client | Client |
| Application | Client | Client | Fournisseur |
| OS / runtime | Client | Fournisseur | Fournisseur |
| Virtualisation / matériel | Fournisseur | Fournisseur | Fournisseur |

## Briques de base

| Besoin | Service typique |
| --- | --- |
| Calcul | VM, conteneurs, fonctions |
| Stockage objet | Fichiers, sauvegardes, assets |
| Stockage bloc | Disques attachés aux VM |
| Réseau | VPC / VNet, sous-réseaux, pare-feu |
| Base de données | SQL ou NoSQL managé |
| Identité | IAM, rôles, fédération |
| Observabilité | Métriques, logs, traces |

## Élasticité et paiement

Le cloud permet souvent de :

- démarrer petit ;
- augmenter la capacité en cas de charge ;
- payer à l'usage.

Cette souplesse exige un suivi des coûts : une ressource oubliée continue d'être facturée.

```bash
# Exemple d'inventaire local avant migration : ce qui tourne déjà
df -h
free -h
ss -tulpn
systemctl list-units --type=service --state=running
```

## Haute disponibilité

Principes simples :

- Pas de point unique de défaillance.
- Sauvegardes testées, pas seulement planifiées.
- Santé applicative vérifiée (`/health`).
- Déploiement progressif et possibilité de retour arrière.

## Bonnes pratiques

- Choisissez une région proche des utilisateurs et compatible avec vos contraintes légales.
- Séparez production, préproduction et développement.
- Étiquetez les ressources (`env`, `projet`, `owner`) pour le suivi.
- Activez la journalisation dès le premier jour.
- Estimez le coût avant de créer des ressources permanentes.

## Pièges courants

- Traiter le cloud comme un datacenter identique, sans automatisation.
- Laisser des ports d'administration ouverts à Internet.
- Oublier les snapshots et les tests de restauration.
- Multiplier les comptes et clés sans inventaire.
- Sous-estimer les coûts de sortie réseau et de stockage.

[← Retour à l'index Cloud](./README.md)
