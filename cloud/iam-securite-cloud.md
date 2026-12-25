# IAM et sécurité cloud

IAM (Identity and Access Management) décide **qui** peut faire **quoi** sur **quelles** ressources. Dans le cloud, une mauvaise identité est souvent plus dangereuse qu'un port mal nommé.

## Principes

| Principe | Application |
| --- | --- |
| Moindre privilège | Accorder uniquement les actions nécessaires |
| Identités nominatives | Éviter les comptes partagés |
| Rôles plutôt que clés longues | Préférer des identités temporaires |
| Séparation des environnements | Comptes ou projets distincts prod / dev |
| Traçabilité | Journaliser les appels d'API et les connexions |

## Identités typiques

| Type | Usage |
| --- | --- |
| Utilisateur humain | Console, CLI, avec MFA |
| Groupe | Regrouper des droits communs |
| Rôle / service account | Application, CI, VM |
| Identité fédérée | SSO d'entreprise |

## MFA et comptes racines

- Activez le MFA sur tous les comptes humains, en priorité les administrateurs.
- Réservez le compte racine / owner aux opérations exceptionnelles.
- Créez des comptes d'administration nominatifs.
- Stockez les codes de récupération hors ligne, de façon contrôlée.

## Politique de moindre privilège

Exemple conceptuel (forme simplifiée, à adapter au fournisseur) :

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["s3:GetObject", "s3:ListBucket"],
      "Resource": [
        "arn:aws:s3:::docs-app-prod",
        "arn:aws:s3:::docs-app-prod/*"
      ]
    }
  ]
}
```

Évitez les politiques du type `Action: "*"` sur `Resource: "*"`.

## Clés d'accès

```bash
# Vérifier l'identité courante (AWS)
aws sts get-caller-identity

# Lister les clés d'un utilisateur (administration)
aws iam list-access-keys --user-name alice
```

Règles :

- Pas de clé dans Git, un ticket ou un chat.
- Rotation régulière.
- Une clé par usage, révocable indépendamment.
- Préférer un rôle assumé par la CI plutôt qu'une clé permanente.

## Secrets

| À faire | À éviter |
| --- | --- |
| Coffre de secrets du fournisseur | Secret en clair dans une image Docker |
| Injection à l'exécution | Secret dans le dépôt Git |
| Droits de lecture limités | Secret partagé entre tous les environnements |

```bash
# Exemple : lire un secret au déploiement, sans l'écrire dans le dépôt
export DATABASE_URL="$(commande-du-coffre-de-secrets)"
```

## Réseau et exposition

- Bases de données en réseau privé.
- Administration via bastion, VPN ou accès identité, pas via SSH ouvert au monde.
- Groupes de sécurité / NSG restrictifs.
- Buckets de stockage privés par défaut.

## Journalisation

Activez au minimum :

- journaux d'activité IAM / audit ;
- journaux d'accès aux données sensibles ;
- alertes sur création de clés, désactivation de MFA, ouverture large d'un pare-feu.

## Checklist de durcissement

- [ ] MFA administrateurs
- [ ] Pas de clé racine active au quotidien
- [ ] Rôles applicatifs limités
- [ ] Buckets privés
- [ ] Secrets hors du code
- [ ] Journaux d'audit activés
- [ ] Revue périodique des droits
- [ ] Environnements séparés

## Bonnes pratiques

- Partez d'un refus par défaut, puis ajoutez les autorisations.
- Nommez les rôles selon l'usage : `app-prod-lecture-stockage`.
- Revoyez les droits après chaque départ ou changement de poste.
- Testez qu'un compte trop limité échoue bien sur une action interdite.
- Documentez qui peut élever ses privilèges.

## Pièges courants

- Donner `Administrator` pour « débloquer » un déploiement.
- Réutiliser la même clé en local, en CI et en production.
- Oublier qu'un snapshot ou un journal peut contenir des données sensibles.
- Laisser un bucket public « temporairement ».
- Confondre authentification (qui vous êtes) et autorisation (ce que vous pouvez faire).

[← Retour à l'index Cloud](./README.md)
