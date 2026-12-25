# Fondamentaux de l'IA et du Machine Learning

L'intelligence artificielle désigne des systèmes capables d'effectuer des tâches qui demandent habituellement un raisonnement humain : classer, prédire, générer, recommander. Le Machine Learning (ML) est une branche de l'IA où le système apprend des régularités à partir de données.

## Vocabulaire

| Terme | Définition courte |
| --- | --- |
| Donnée d'entraînement | Exemples utilisés pour ajuster le modèle |
| Feature | Variable d'entrée (âge, texte, pixel, etc.) |
| Label | Valeur à prédire en apprentissage supervisé |
| Modèle | Fonction apprise qui produit une sortie |
| Inférence | Utilisation du modèle sur de nouvelles données |
| Surapprentissage | Le modèle mémorise le jeu d'entraînement et généralise mal |
| LLM | Grand modèle de langage, entraîné sur de vastes corpus textuels |

## Types d'apprentissage

| Type | Principe | Exemple |
| --- | --- | --- |
| Supervisé | On fournit entrée + réponse attendue | Détecter un e-mail indésirable |
| Non supervisé | On cherche une structure sans label | Regrouper des clients similaires |
| Par renforcement | Un agent apprend par récompenses | Optimiser une stratégie de contrôle |
| Auto-supervisé | Le modèle crée sa propre tâche à partir des données | Prédire le mot suivant |

## Pipeline ML classique

1. Définir le problème et la métrique de succès.
2. Collecter et nettoyer les données.
3. Séparer entraînement, validation et test.
4. Choisir un modèle de base simple.
5. Entraîner et évaluer.
6. Itérer sur les données, les features et le modèle.
7. Déployer, surveiller, réentraîner si besoin.

```python
from sklearn.model_selection import train_test_split
from sklearn.linear_model import LogisticRegression
from sklearn.metrics import classification_report

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

modele = LogisticRegression(max_iter=1000)
modele.fit(X_train, y_train)
predictions = modele.predict(X_test)
print(classification_report(y_test, predictions))
```

## Métriques

| Métrique | Usage |
| --- | --- |
| Accuracy | Proportion de bonnes prédictions, trompeuse si les classes sont déséquilibrées |
| Précision | Parmi les positifs prédits, combien le sont vraiment |
| Rappel | Parmi les vrais positifs, combien ont été trouvés |
| F1 | Moyenne harmonique précision / rappel |
| RMSE / MAE | Erreur d'une prédiction numérique |

Choisissez la métrique selon le coût métier d'une erreur, pas seulement selon un score global.

## Données : le vrai levier

Un modèle simple sur de bonnes données bat souvent un modèle complexe sur des données sales.

À vérifier :

- valeurs manquantes ;
- doublons ;
- fuites entre train et test ;
- biais d'échantillonnage ;
- labels incohérents.

## IA générative

Les modèles génératifs produisent du texte, du code, des images ou du son. Un LLM prédit des tokens ; il ne « consulte » pas une base de vérité interne. D'où l'intérêt :

- de consignes claires ;
- d'un contexte fourni (documents, extraits) ;
- d'une vérification humaine sur les sujets sensibles.

## Bonnes pratiques

- Commencez par une baseline simple.
- Gardez un jeu de test intact jusqu'à l'évaluation finale.
- Documentez la provenance des données.
- Mesurez aussi la latence, le coût et la robustesse.
- Prévoyez une revue humaine pour les décisions à fort impact.

## Pièges courants

- Évaluer le modèle sur les données d'entraînement.
- Optimiser l'accuracy sur un jeu très déséquilibré.
- Ignorer la dérive des données en production.
- Confondre corrélation et causalité.
- Déployer un LLM sans garde-fous ni journalisation.

[← Retour à l'index Intelligence Artificielle](./README.md)
