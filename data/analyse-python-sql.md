# Analyse avec Python et SQL

SQL interroge efficacement les données déjà structurées en base. Python, notamment pandas, complète l'analyse : nettoyage, exploration, visualisation et automatisation. Les deux se combinent souvent.

## SQL : questions typiques

```sql
-- Nombre de guides par domaine
SELECT domaine, COUNT(*) AS nb_guides
FROM guides
GROUP BY domaine
ORDER BY nb_guides DESC;

-- Guides publiés récemment
SELECT titre, domaine, date_publication
FROM guides
WHERE publie = TRUE
  AND date_publication >= DATE '2026-01-01'
ORDER BY date_publication DESC;
```

## Jointures

```sql
SELECT g.titre, d.responsable
FROM guides AS g
JOIN domaines AS d ON d.code = g.domaine
WHERE g.publie = TRUE;
```

| Jointure | Résultat |
| --- | --- |
| `INNER JOIN` | Seulement les correspondances |
| `LEFT JOIN` | Toutes les lignes de gauche, même sans correspondance |
| `RIGHT JOIN` | Toutes les lignes de droite |
| `FULL JOIN` | Union des deux côtés |

## pandas : lecture et aperçu

```python
import pandas as pd

df = pd.read_csv("guides.csv")
print(df.head())
print(df.info())
print(df.describe(include="all"))
print(df["domaine"].value_counts())
```

## Nettoyage

```python
df["domaine"] = df["domaine"].str.strip().str.lower()
df["publie"] = df["publie"].astype(bool)
df = df.drop_duplicates(subset=["id"])
df = df.dropna(subset=["titre"])
```

## Agrégations

```python
resume = (
    df.groupby("domaine", as_index=False)
      .agg(nb_guides=("id", "count"), nb_publies=("publie", "sum"))
      .sort_values("nb_guides", ascending=False)
)
print(resume)
```

Équivalent SQL :

```sql
SELECT domaine,
       COUNT(*) AS nb_guides,
       SUM(CASE WHEN publie THEN 1 ELSE 0 END) AS nb_publies
FROM guides
GROUP BY domaine
ORDER BY nb_guides DESC;
```

## Lire une base depuis Python

```python
import pandas as pd
from sqlalchemy import create_engine

engine = create_engine("postgresql+psycopg://app@localhost:5432/docs")
df = pd.read_sql("SELECT id, titre, domaine FROM guides WHERE publie = TRUE", engine)
```

Ne mettez pas le mot de passe dans le dépôt. Utilisez une variable d'environnement.

## Export

```python
resume.to_csv("resume-domaines.csv", index=False)
resume.to_parquet("resume-domaines.parquet", index=False)
```

## Bonnes pratiques

- Filtrez et agrégez en SQL quand les données sont déjà en base.
- Utilisez pandas pour l'exploration et les transformations locales.
- Vérifiez les types après lecture CSV.
- Nommez clairement les colonnes calculées.
- Conservez le script d'analyse, pas seulement le tableur final.

## Pièges courants

- `SELECT *` sur une table énorme pour un simple comptage.
- Jointure sans clé unique, qui multiplie les lignes.
- Moyenne calculée sur des valeurs manquantes mal gérées.
- Graphique produit sans vérifier les totaux.
- Notebook non reproductible, sans versions de données ni de code.

[← Retour à l'index Data](./README.md)
