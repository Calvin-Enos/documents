# Bonnes pratiques de code

Un code utile n'est pas seulement un code qui fonctionne aujourd'hui. Il doit rester lisible, testable et modifiable par quelqu'un d'autre — ou par vous dans six mois.

## Lisibilité

- Noms explicites : `calculer_total_ttc` plutôt que `calc` ou `x`.
- Fonctions courtes, avec une responsabilité claire.
- Commentaires pour le *pourquoi*, pas pour répéter le *quoi*.
- Formatage automatique pour éviter les débats de style.

Exemple Python plus clair :

```python
def calculer_total_ttc(prix_ht: float, taux_tva: float = 0.20) -> float:
    if prix_ht < 0:
        raise ValueError("Le prix HT ne peut pas être négatif")
    return round(prix_ht * (1 + taux_tva), 2)
```

## Structure d'un petit projet

```text
mon-projet/
├── Readme.md
├── src/
│   └── app.py
├── tests/
│   └── test_app.py
├── pyproject.toml
└── .gitignore
```

Séparez la logique métier, les accès externes (fichiers, API, base) et l'interface (CLI, HTTP).

## Principes utiles

| Principe | Idée pratique |
| --- | --- |
| DRY | Éviter la duplication réelle, sans abstraction prématurée |
| KISS | Choisir la solution la plus simple qui répond au besoin |
| YAGNI | Ne pas coder une fonctionnalité « au cas où » |
| SRP | Une fonction ou un module a une raison principale de changer |

## Gestion des erreurs

```python
from pathlib import Path

def lire_configuration(chemin: Path) -> str:
    try:
        return chemin.read_text(encoding="utf-8")
    except FileNotFoundError as exc:
        raise RuntimeError(f"Configuration introuvable : {chemin}") from exc
```

- Échouez tôt et avec un message utile.
- N'avalez pas une exception sans la traiter (`except: pass`).
- Distinguez erreur attendue (fichier absent) et bug (état impossible).

## Tests

```python
def test_calculer_total_ttc():
    assert calculer_total_ttc(100) == 120.0
```

| Type de test | Objectif |
| --- | --- |
| Unitaire | Vérifier une fonction isolée |
| Intégration | Vérifier plusieurs composants ensemble |
| Bout en bout | Vérifier un parcours utilisateur réel |

Un bon test est rapide, déterministe et nommé selon le comportement attendu.

## Revue de code

Checklist minimale :

- Le changement résout-il le besoin annoncé ?
- Les noms et la structure sont-ils clairs ?
- Les cas d'erreur sont-ils gérés ?
- Y a-t-il un test ou une vérification manuelle décrite ?
- Des secrets ou données personnelles sont-ils exposés ?

## Dépendances et configuration

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
```

- Verrouillez les versions en production.
- Placez la configuration dans l'environnement, pas dans le code.
- Mettez à jour les dépendances de façon régulière et contrôlée.

## Dette technique

La dette technique est le coût futur d'un raccourci actuel. Elle n'est pas toujours évitable, mais elle doit être visible :

- TODO daté et justifié
- Issue de suivi
- Refactorisation planifiée après livraison

## Bonnes pratiques

- Écrivez d'abord le comportement attendu, puis le code.
- Relisez le diff comme si vous étiez le relecteur.
- Gardez les fonctions pures quand c'est possible : même entrée, même sortie.
- Journalisez les événements utiles, sans données sensibles.
- Documentez l'installation et le lancement dans le README du projet.

## Pièges courants

- Optimiser trop tôt un code encore instable.
- Copier-coller un bloc au lieu d'extraire une fonction.
- Mélanger logique métier et détails d'affichage.
- Considérer l'absence de tests comme un gain de temps durable.
- Committer un correctif sans comprendre la cause.

[← Retour à l'index Développement](./README.md)
