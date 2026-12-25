# CI/CD avec GitHub Actions

L'intégration continue (CI) vérifie automatiquement chaque changement. Le déploiement continu (CD) publie ensuite un artefact ou une application. GitHub Actions décrit ces pipelines dans des fichiers YAML du dépôt.

## Où placer un workflow

```text
.github/workflows/ci.yml
```

## Workflow minimal

```yaml
name: CI

on:
  push:
    branches: [main]
  pull_request:

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - name: Récupérer le code
        uses: actions/checkout@v4

      - name: Installer Python
        uses: actions/setup-python@v5
        with:
          python-version: "3.12"

      - name: Installer les dépendances
        run: |
          python -m pip install --upgrade pip
          pip install -r requirements.txt

      - name: Lancer les tests
        run: pytest -q
```

## Concepts

| Terme | Rôle |
| --- | --- |
| Workflow | Fichier YAML déclenché par un événement |
| Job | Ensemble d'étapes sur un runner |
| Step | Action réutilisable ou commande `run` |
| Runner | Machine qui exécute le job |
| Secret | Valeur chiffrée injectée à l'exécution |

## Déclencheurs courants

```yaml
on:
  push:
    branches: [main]
  pull_request:
  workflow_dispatch:
  schedule:
    - cron: "0 6 * * 1"
```

## Secrets

Dans GitHub : Settings → Secrets and variables → Actions.

```yaml
- name: Déployer
  env:
    DEPLOY_TOKEN: ${{ secrets.DEPLOY_TOKEN }}
  run: ./scripts/deploy.sh
```

N'affichez jamais un secret avec `echo`. GitHub masque certaines valeurs, mais ce n'est pas une raison pour les journaliser.

## Matrice

```yaml
strategy:
  matrix:
    python-version: ["3.11", "3.12"]
steps:
  - uses: actions/setup-python@v5
    with:
      python-version: ${{ matrix.python-version }}
```

## Artefacts et cache

```yaml
- uses: actions/upload-artifact@v4
  with:
    name: site
    path: dist/
```

Le cache des dépendances accélère la CI, à condition d'invalider correctement la clé.

## Pipeline documentation

Pour ce dépôt, une CI utile peut :

- vérifier que les liens Markdown relatifs existent ;
- contrôler la présence des `README.md` de domaine ;
- refuser les fichiers temporaires.

## Bonnes pratiques

- La CI doit être rapide et déterministe.
- Une PR ne se fusionne que si les checks requis sont verts.
- Épinglez les versions d'actions (`@v4`) et mettez-les à jour consciemment.
- Donnez au workflow le moindre privilège (`permissions:`).
- Séparez CI (vérifier) et CD (déployer).

Exemple de permissions réduites :

```yaml
permissions:
  contents: read
```

## Pièges courants

- Secret dans le YAML versionné.
- Workflow trop lent, contourné par l'équipe.
- Déploiement depuis une PR non fusionnée.
- `pull_request_target` mal utilisé, avec exécution de code non fiable.
- Runner auto-hébergé exposé sans durcissement.

[← Retour à l'index DevOps](./README.md)
