# Python essentiels

Python est largement utilisé pour les scripts, l'automatisation, les API, la data et l'IA. Ce guide couvre l'environnement et les constructions les plus utiles au quotidien.

## Installation et environnement

```bash
python3 --version
python3 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip
pip install requests
pip freeze > requirements.txt
deactivate
```

| Commande | Rôle |
| --- | --- |
| `python3 -m venv .venv` | Créer un environnement isolé |
| `source .venv/bin/activate` | Activer l'environnement |
| `pip install paquet` | Installer une dépendance |
| `pip freeze` | Lister les versions installées |

## Types et structures

```python
nom = "Ada"
age = 36
actif = True
tags = ["python", "cli"]
config = {"env": "prod", "debug": False}

print(nom.upper())
print(tags[0])
print(config.get("timeout", 10))
```

| Type | Exemple | Mutable |
| --- | --- | --- |
| `str` | `"linux"` | Non |
| `int` / `float` | `42`, `3.14` | Non |
| `bool` | `True` | Non |
| `list` | `[1, 2]` | Oui |
| `tuple` | `(1, 2)` | Non |
| `dict` | `{"a": 1}` | Oui |
| `set` | `{1, 2}` | Oui |

## Conditions et boucles

```python
fichiers = ["a.md", "b.txt", "c.md"]

for fichier in fichiers:
    if fichier.endswith(".md"):
        print(fichier)

compteur = 0
while compteur < 3:
    compteur += 1
```

Compréhension de liste :

```python
guides = [f for f in fichiers if f.endswith(".md")]
```

## Fonctions

```python
def saluer(nom: str, ponctuation: str = "!") -> str:
    return f"Bonjour, {nom}{ponctuation}"

print(saluer("Camille"))
```

## Fichiers et chemins

```python
from pathlib import Path

dossier = Path("linux")
for chemin in sorted(dossier.glob("*.md")):
    texte = chemin.read_text(encoding="utf-8")
    print(chemin.name, len(texte.splitlines()))

Path("sortie.txt").write_text("ok\n", encoding="utf-8")
```

## JSON et HTTP

```python
import json
from pathlib import Path

donnees = {"domaine": "python", "guides": 4}
Path("index.json").write_text(json.dumps(donnees, indent=2), encoding="utf-8")
lu = json.loads(Path("index.json").read_text(encoding="utf-8"))
```

```python
import urllib.request

with urllib.request.urlopen("https://example.com", timeout=10) as reponse:
    print(reponse.status)
```

## Script CLI minimal

```python
#!/usr/bin/env python3
import argparse
from pathlib import Path

def main() -> None:
    parser = argparse.ArgumentParser(description="Compte les lignes d'un fichier")
    parser.add_argument("fichier", type=Path)
    args = parser.parse_args()
    lignes = args.fichier.read_text(encoding="utf-8").splitlines()
    print(len(lignes))

if __name__ == "__main__":
    main()
```

```bash
python3 compter.py Readme.md
```

## Erreurs

```python
try:
    valeur = int("abc")
except ValueError as exc:
    print(f"Conversion impossible : {exc}")
```

## Bonnes pratiques

- Travaillez dans un environnement virtuel par projet.
- Utilisez `pathlib` plutôt que de concaténer des chemins à la main.
- Précisez l'encodage `utf-8` à l'ouverture des fichiers texte.
- Ajoutez des annotations de types sur les fonctions publiques.
- Formatez avec un outil comme `ruff` ou `black` si le projet l'adopte.

## Pièges courants

- Installer des paquets hors venv et polluer le Python système.
- Modifier une liste pendant qu'on la parcourt.
- Utiliser un argument par défaut mutable (`def f(x=[])`).
- Oublier `if __name__ == "__main__"` dans un module importable.
- Comparer des flottants avec `==` sans tolérance.

```python
def ajouter(element, liste=None):
    if liste is None:
        liste = []
    liste.append(element)
    return liste
```

[← Retour à l'index Développement](./README.md)
