# LLM et prompt engineering

Un prompt est la consigne donnée à un grand modèle de langage. La qualité de la réponse dépend fortement du contexte, du format demandé et des contraintes explicites.

## Structure d'un bon prompt

1. **Rôle** : ce que le modèle doit incarner.
2. **Tâche** : l'action précise à réaliser.
3. **Contexte** : faits, extraits, contraintes métier.
4. **Format** : liste, tableau, JSON, étapes.
5. **Critères** : ce qui est acceptable ou interdit.

Exemple :

```text
Tu es un assistant de documentation technique.
Tâche : résumer le guide Linux en 5 points actionnables.
Contexte : le lecteur connaît déjà le terminal.
Format : liste numérotée, phrases courtes.
Contraintes : n'invente aucune commande absente du guide.
```

## Techniques utiles

| Technique | Quand l'utiliser |
| --- | --- |
| Instruction directe | Tâche simple et bien cadrée |
| Exemples (few-shot) | Format de sortie strict |
| Décomposition | Problème en plusieurs étapes |
| Demande de justification courte | Vérifier le raisonnement sans roman |
| Schéma de sortie | Intégration dans un programme |

Few-shot :

```text
Classe le ticket.
Exemples :
- "Impossible de me connecter en SSH" → incident
- "Ajouter un guide DNS" → demande
Ticket : "Le certificat HTTPS a expiré"
Réponse : uniquement le label.
```

## Sortie structurée

Pour un usage programmatique, exigez un format stable :

```json
{
  "titre": "Configurer SSH",
  "niveau": "debutant",
  "etapes": [
    "Générer une clé",
    "Copier la clé publique",
    "Tester la connexion"
  ]
}
```

Consigne associée :

```text
Réponds uniquement avec un objet JSON valide, sans Markdown.
Champs obligatoires : titre, niveau, etapes.
```

## Contexte et fenêtre

Un LLM ne voit que le contexte fourni dans la requête (plus ses connaissances internes, parfois datées). Pour un sujet interne :

- joignez les extraits pertinents ;
- indiquez la date des documents ;
- demandez de citer la source ;
- autorisez explicitement « je ne sais pas ».

## Itération

Si la réponse est trop vague :

- réduisez le périmètre ;
- donnez un exemple de bonne réponse ;
- imposez une longueur ;
- séparez extraction et rédaction.

```text
Étape 1 : extrais uniquement les commandes présentes dans le texte.
Étape 2 : rédige un tutoriel à partir de ces commandes.
```

## Évaluation simple

| Critère | Question |
| --- | --- |
| Exactitude | Les faits sont-ils vérifiables ? |
| Complétude | Les contraintes ont-elles été respectées ? |
| Format | La sortie est-elle exploitable telle quelle ? |
| Sobriété | Y a-t-il du remplissage inutile ? |
| Sécurité | Des secrets ou données personnelles sont-ils répétés ? |

Testez un prompt sur plusieurs cas, y compris des cas limites.

## Bonnes pratiques

- Une tâche principale par prompt.
- Des contraintes positives et négatives claires.
- Des exemples représentatifs, pas seulement le cas idéal.
- Une température basse pour les tâches factuelles, si l'outil le permet.
- Une relecture humaine pour la production de documentation publiée.

## Pièges courants

- Prompt trop long et contradictoire.
- Demander « sois précis » sans donner de critère.
- Faire confiance à une citation inventée.
- Coller des secrets, jetons ou données personnelles dans le prompt.
- Enchaîner des consignes sans vérifier l'étape précédente.

## Exemple concret : transformer des notes en guide

```text
À partir des notes ci-dessous, rédige un guide Markdown en français.
Structure obligatoire :
1. Objectif
2. Prérequis
3. Étapes numérotées avec commandes en blocs bash
4. Vérification
5. Pièges courants
N'ajoute aucune commande absente des notes.
Si une information manque, écris "À compléter".

Notes :
- générer une clé ed25519
- ssh-keygen -t ed25519 -C "commentaire"
- copier la clé publique vers GitHub
```

[← Retour à l'index Intelligence Artificielle](./README.md)
