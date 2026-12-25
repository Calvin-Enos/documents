# Outils et écosystème IA

L'écosystème IA mélange bibliothèques de Machine Learning, notebooks, APIs de modèles, bases vectorielles et outils d'évaluation. Ce guide aide à choisir selon le besoin, sans catalogue exhaustif.

## Familles d'outils

| Besoin | Exemples d'outils | Usage |
| --- | --- | --- |
| Calcul numérique | NumPy | Tableaux, algèbre |
| Données tabulaires | pandas | Nettoyage, agrégation |
| ML classique | scikit-learn | Classification, régression, clustering |
| Deep learning | PyTorch, TensorFlow | Réseaux de neurones |
| Notebooks | Jupyter, VS Code | Exploration et démonstration |
| LLM via API | SDK du fournisseur | Génération, classification, extraction |
| Embeddings / RAG | bases vectorielles, bibliothèques d'orchestration | Recherche sémantique |
| Suivi d'expériences | MLflow, Weights & Biases | Comparer runs et métriques |

## Environnement Python minimal

```bash
python3 -m venv .venv
source .venv/bin/activate
pip install numpy pandas scikit-learn jupyter
python -c "import sklearn; print(sklearn.__version__)"
```

Notebook :

```bash
jupyter notebook
```

## Exemple scikit-learn

```python
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
from sklearn.metrics import accuracy_score

X, y = load_iris(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=0
)
modele = RandomForestClassifier(n_estimators=100, random_state=0)
modele.fit(X_train, y_train)
print(accuracy_score(y_test, modele.predict(X_test)))
```

## Appeler un modèle de langage

Le schéma général, indépendant du fournisseur :

```python
# Pseudocode d'intégration
# client = Fournisseur(api_key=os.environ["LLM_API_KEY"])
# reponse = client.generer(
#     modele="modele-choisi",
#     messages=[{"role": "user", "content": "Résume ce guide en 3 points."}],
# )
```

Règles :

- la clé vient de l'environnement, jamais du dépôt ;
- fixez un timeout et une limite de tokens ;
- journalisez le coût et la latence, pas le contenu sensible.

```bash
export LLM_API_KEY="valeur-locale-uniquement"
```

## Choisir un outil

| Critère | Question |
| --- | --- |
| Tâche | Classification tabulaire, vision, texte, génération ? |
| Données | Volume, sensibilité, langue, mise à jour ? |
| Latence | Batch ou temps réel ? |
| Hébergement | API externe ou modèle local ? |
| Coût | Entraînement, inférence, stockage, évaluation humaine ? |
| Conformité | Où transitent les données ? |

## Local ou API

| Option | Avantage | Limite |
| --- | --- | --- |
| API managée | Démarrage rapide, modèles puissants | Données envoyées au fournisseur, coût à l'usage |
| Modèle local | Contrôle des données, hors ligne possible | GPU, maintenance, qualité variable |
| Hybride | Données sensibles en local, tâches génériques via API | Architecture plus complexe |

## Évaluation et suivi

- Jeu de tests figé pour comparer deux versions.
- Revue humaine d'un échantillon de réponses.
- Suivi des hallucinations sur les questions factuelles.
- Mesure du coût par requête utile.

## Bonnes pratiques

- Isolez les dépendances par projet.
- Versionnez données d'exemple, prompts et métriques.
- Commencez petit : un notebook reproductible vaut mieux qu'une plateforme trop tôt.
- Documentez le modèle, la version et la date d'évaluation.
- Prévoyez un mode dégradé si l'API est indisponible.

## Pièges courants

- Installer un framework lourd pour un problème tabulaire simple.
- Envoyer des données confidentielles à une API sans analyse.
- Comparer deux modèles sur des jeux de test différents.
- Oublier le prétraitement identique entre entraînement et inférence.
- Confondre démo notebook et service de production.

[← Retour à l'index Intelligence Artificielle](./README.md)
