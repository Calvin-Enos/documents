# Qualité et gouvernance des données

Des données utiles sont exactes, complètes, à jour et compréhensibles. La gouvernance définit qui en est responsable, qui peut y accéder, et combien de temps elles sont conservées.

## Dimensions de qualité

| Dimension | Question | Exemple de contrôle |
| --- | --- | --- |
| Exactitude | La valeur reflète-t-elle la réalité ? | Titre conforme au guide publié |
| Complétude | Les champs obligatoires sont-ils remplis ? | `titre` non nul |
| Unicité | Y a-t-il des doublons ? | `id` unique |
| Cohérence | Les sources s'accordent-elles ? | Même domaine dans l'index et le fichier |
| Fraîcheur | La donnée est-elle à jour ? | Date de dernière modification |
| Validité | Le format est-il respecté ? | Date ISO, domaine dans la liste |

## Contrôles SQL

```sql
-- Complétude
SELECT COUNT(*) AS titres_manquants
FROM guides
WHERE titre IS NULL OR titre = '';

-- Unicité
SELECT id, COUNT(*) AS n
FROM guides
GROUP BY id
HAVING COUNT(*) > 1;

-- Validité du domaine
SELECT DISTINCT domaine
FROM guides
WHERE domaine NOT IN (
  'linux', 'git', 'developpement', 'cloud',
  'intelligence-artificielle', 'cybersecurite', 'reseaux',
  'devops', 'data', 'bases-de-donnees', 'outils',
  'serveurs', 'tutoriels'
);
```

## Contrôles Python

```python
assert df["id"].is_unique
assert df["titre"].notna().all()
assert set(df["domaine"]).issubset(domaines_autorises)
```

Automatisez ces assertions dans le pipeline, pas seulement dans un notebook ponctuel.

## Métadonnées

Documentez au minimum :

| Métadonnée | Exemple |
| --- | --- |
| Nom du jeu | `guides` |
| Propriétaire | Équipe documentation |
| Source | Dépôt Git |
| Fréquence | À chaque fusion dans `main` |
| Schéma | Colonnes et types |
| Sensibilité | Public |
| Durée de conservation | Illimitée tant que le guide existe |

Un dictionnaire de données évite les interprétations divergentes.

## Accès et sensibilité

| Niveau | Exemple | Règle |
| --- | --- | --- |
| Public | Documentation publiée | Lecture libre |
| Interne | Brouillons, métriques d'usage | Accès authentifié |
| Confidentiel | Données personnelles | Besoin d'en connaître, journalisation |
| Secret | Jetons, clés | Coffre, jamais dans un jeu analytique |

Anonymisez ou pseudonymisez dès que l'identité n'est pas nécessaire à l'analyse.

## Cycle de vie

1. Création / collecte
2. Stockage
3. Usage
4. Archivage
5. Suppression

Conservez seulement ce qui a une finalité. Une donnée personnelle sans durée de conservation devient un risque.

## Rôles

| Rôle | Responsabilité |
| --- | --- |
| Propriétaire métier | Sens, règles, usage |
| Steward | Qualité au quotidien, dictionnaire |
| Ingénieur data | Pipelines, accès techniques |
| Consommateur | Signaler les anomalies |

## Bonnes pratiques

- Placez les contrôles au plus près de l'ingestion.
- Publiez un indicateur de fraîcheur avec le jeu de données.
- Versionnez le schéma.
- Journalisez qui a modifié une règle de qualité.
- Traitez une anomalie comme un incident, pas comme un détail cosmétique.

## Pièges courants

- Mesurer la qualité une fois, puis plus jamais.
- Corriger à la main la cible sans corriger la source.
- Partager un export complet « pour dépanner ».
- Absence de propriétaire : personne ne tranche en cas de conflit.
- Confondre donnée brute et indicateur déjà transformé.

[← Retour à l'index Data](./README.md)
