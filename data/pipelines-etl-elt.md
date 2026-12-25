# Pipelines ETL et ELT

Un pipeline de données déplace et prépare l'information depuis des sources vers un usage : reporting, application, modèle. ETL et ELT décrivent l'ordre des étapes.

## ETL et ELT

| Approche | Ordre | Quand l'utiliser |
| --- | --- | --- |
| ETL | Extraire → Transformer → Charger | Transformations lourdes avant l'entrepôt, contraintes historiques |
| ELT | Extraire → Charger → Transformer | Entrepôt cloud capable de transformer en SQL à grande échelle |

Dans les deux cas, l'extraction doit être fiable et rejouable.

## Étapes d'un pipeline

1. **Extraire** depuis fichiers, API, base ou file.
2. **Valider** schéma, volumes, valeurs obligatoires.
3. **Transformer** : nettoyer, joindre, agréger, anonymiser.
4. **Charger** dans la cible.
5. **Contrôler** les totaux et les écarts.
6. **Journaliser** et alerter en cas d'échec.

## Exemple Python simple

```python
from pathlib import Path
import pandas as pd

source = Path("brut/guides.csv")
cible = Path("propre/guides.parquet")

df = pd.read_csv(source)
df["domaine"] = df["domaine"].str.strip().str.lower()
df = df.drop_duplicates(subset=["id"])
df = df[df["titre"].notna()]

cible.parent.mkdir(parents=True, exist_ok=True)
df.to_parquet(cible, index=False)
print(f"{len(df)} lignes écrites dans {cible}")
```

## Idempotence

Un pipeline idempotent peut être relancé sans dupliquer les données.

Stratégies :

- clé primaire et `UPSERT` ;
- partition par date, réécrite entièrement ;
- table de staging puis bascule.

```sql
INSERT INTO guides (id, titre, domaine)
VALUES (1, 'Commandes Linux', 'linux')
ON CONFLICT (id) DO UPDATE
SET titre = EXCLUDED.titre,
    domaine = EXCLUDED.domaine;
```

## Orchestration

| Besoin | Outil possible |
| --- | --- |
| Tâche simple quotidienne | cron ou timer systemd |
| Dépendances entre tâches | Airflow, Prefect, Dagster |
| Transformation SQL | dbt |
| Flux événementiel | file + consommateurs |

Exemple cron :

```cron
15 2 * * * /usr/local/bin/python3 /opt/pipelines/guides.py >> /var/log/pipelines/guides.log 2>&1
```

## Qualité en cours de route

| Contrôle | Exemple |
| --- | --- |
| Volume | Le nombre de lignes n'a pas chuté de 80 % |
| Unicité | `id` sans doublon |
| Complétude | `titre` jamais vide |
| Fraîcheur | Données du jour présentes |
| Référentiel | `domaine` appartient à la liste connue |

## Gestion des erreurs

- Échouer clairement plutôt que charger des données partielles silencieusement.
- Isoler les lignes rejetées dans un fichier de rebut.
- Permettre un rejeu depuis la source brute.
- Alerter avec le nom du pipeline, l'heure et l'étape.

## Bonnes pratiques

- Conservez les données brutes.
- Versionnez le code du pipeline.
- Paramétrez les chemins et secrets hors du code.
- Mesurez la durée et le volume à chaque exécution.
- Documentez le propriétaire métier du jeu de données.

## Pièges courants

- Transformer directement la seule copie des données.
- Pipeline non rejouable après un échec à mi-parcours.
- Dépendre d'un fichier déposé « quelque part » sans contrat de nommage.
- Mélanger fuseaux horaires dans les partitions.
- Charger en production sans contrôle de volume.

[← Retour à l'index Data](./README.md)
