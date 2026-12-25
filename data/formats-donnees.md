# Formats de données

Le format conditionne la lisibilité, la taille, le typage et la facilité d'échange. Choisir CSV « parce que tout le monde l'ouvre » n'est pas toujours le bon compromis.

## Comparatif

| Format | Type | Forces | Limites |
| --- | --- | --- | --- |
| CSV | Texte tabulaire | Universel, simple | Pas de types, séparateurs fragiles |
| JSON | Texte hiérarchique | APIs, structures imbriquées | Verbeux, peu adapté aux gros volumes analytiques |
| JSONL | Un JSON par ligne | Flux, logs, ingestion | Moins pratique pour un tableur |
| Parquet | Binaire colonnaire | Compression, types, analytique | Moins lisible à l'œil nu |
| Avro | Binaire avec schéma | Pipelines, évolution de schéma | Outillage moins courant côté métier |
| XML | Texte hiérarchique | Systèmes historiques | Verbeux |
| YAML | Texte de configuration | Lisible pour la config | Pièges d'indentation, peu fait pour la data massive |

## CSV

```csv
id,titre,domaine,publie
1,Commandes Linux,linux,true
2,Branches Git,git,true
```

```bash
python3 -c "import csv; print(next(csv.reader(open('guides.csv', encoding='utf-8'))))"
```

Règles :

- UTF-8 par défaut.
- En-tête explicite.
- Échapper les champs contenant le séparateur.
- Documenter le séparateur (`,` ou `;`).

## JSON

```json
{
  "id": 1,
  "titre": "Commandes Linux",
  "tags": ["linux", "cli"],
  "publie": true
}
```

JSONL :

```json
{"id": 1, "titre": "Commandes Linux"}
{"id": 2, "titre": "Branches Git"}
```

## Parquet

Parquet stocke par colonnes, avec types et compression. Il convient aux jeux analytiques volumineux.

```python
import pandas as pd

df = pd.read_csv("guides.csv")
df.to_parquet("guides.parquet", index=False)
relu = pd.read_parquet("guides.parquet")
print(relu.dtypes)
```

## Encodage et dates

| Sujet | Recommandation |
| --- | --- |
| Encodage | UTF-8 |
| Dates | ISO 8601 (`2026-12-25`) |
| Fuseau | UTC en stockage, conversion à l'affichage |
| Décimales | Point, sauf contrainte d'export locale |
| Booléens | `true` / `false` plutôt que `oui` / `non` mélangés |

## Schéma

Un schéma décrit colonnes, types et contraintes. Même un CSV gagne à être accompagné d'un dictionnaire de données :

| Colonne | Type | Description |
| --- | --- | --- |
| `id` | entier | Identifiant stable |
| `titre` | texte | Titre du guide |
| `domaine` | texte | Dossier de rattachement |
| `publie` | booléen | Visible dans l'index |

## Conversion

```bash
# JSON → CSV via Python
python3 - <<'PY'
import pandas as pd
pd.read_json("guides.json").to_csv("guides.csv", index=False)
PY
```

## Bonnes pratiques

- Conservez une source brute immuable, puis des jeux transformés.
- Documentez le schéma à côté des fichiers.
- Préférez Parquet pour l'analytique interne.
- Préférez JSON pour les APIs.
- Validez un échantillon après chaque conversion.

## Pièges courants

- CSV ouvert dans un tableur qui convertit les identifiants en nombres.
- Dates `01/02/2026` ambiguës.
- JSON avec des clés incohérentes d'une ligne à l'autre.
- Fichier Excel utilisé comme base de production.
- Perte d'encodage (`é` devenu `Ã©`).

[← Retour à l'index Data](./README.md)
