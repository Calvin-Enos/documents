# RAG et agents

Un LLM seul répond à partir de son entraînement et du prompt. Pour s'appuyer sur une documentation interne à jour, on utilise souvent le RAG. Pour agir sur des outils, on parle d'agents.

## RAG : Retrieval-Augmented Generation

Le RAG récupère d'abord des passages pertinents, puis demande au modèle de répondre **à partir de ces passages**.

```text
Question
  → recherche dans l'index documentaire
  → sélection des extraits
  → prompt = consignes + extraits + question
  → réponse ancrée, idéalement avec sources
```

| Étape | Rôle |
| --- | --- |
| Ingestion | Lire PDF, Markdown, pages, tickets |
| Découpage | Couper en chunks de taille utile |
| Embeddings | Transformer le texte en vecteurs |
| Index | Stocker et rechercher les vecteurs |
| Retrieval | Trouver les k passages les plus proches |
| Génération | Rédiger la réponse à partir des passages |

## Qualité d'un RAG

Le retrieval compte autant que le modèle.

À soigner :

- découpage qui respecte les titres et les paragraphes ;
- métadonnées (domaine, date, chemin du fichier) ;
- nettoyage des documents ;
- nombre de passages renvoyés ;
- consigne : « si la réponse n'est pas dans les extraits, dis-le ».

Exemple de consigne :

```text
Réponds uniquement à partir des extraits fournis.
Cite le chemin du fichier source.
Si les extraits ne suffisent pas, réponds : "Information absente de la documentation."
```

## Évaluer un RAG

| Test | Objectif |
| --- | --- |
| Question couverte | La bonne source est-elle retrouvée ? |
| Question hors corpus | Le système refuse-t-il d'inventer ? |
| Question ambiguë | Demande-t-il une précision ? |
| Document obsolète | La date ou la version est-elle visible ? |

## Agents

Un agent enchaîne raisonnement et actions : chercher, lire un fichier, appeler une API, écrire un brouillon. Il dispose d'outils décrits clairement.

```text
Outils disponibles :
- rechercher_doc(requete)
- lire_fichier(chemin)
- creer_brouillon(titre, contenu)

Règles :
- n'écris rien en production
- demande confirmation avant toute action irréversible
- journalise chaque appel d'outil
```

| Composant | Rôle |
| --- | --- |
| Planificateur | Décide la prochaine action |
| Outils | Capacités bornées et auditées |
| Mémoire | Historique utile, pas tout le passé |
| Garde-fous | Permissions, validation, arrêt |

## Garde-fous indispensables

- Principe du moindre privilège pour chaque outil.
- Confirmation humaine pour suppression, paiement, publication.
- Limitation du nombre d'itérations.
- Journal des appels et des arguments.
- Filtrage des secrets dans les traces.
- Interdiction d'exécuter une commande système non prévue.

## Architecture simple pour cette documentation

```text
documents/*.md
  → indexation par domaine
  → recherche "permissions linux"
  → extraits de linux/permissions-utilisateurs.md
  → réponse avec lien vers le guide
```

## Bonnes pratiques

- Commencez par un RAG en lecture seule.
- Affichez les sources à l'utilisateur.
- Versionnez le corpus indexé.
- Séparez les outils de lecture et d'écriture.
- Mesurez le taux de réponses « absentes du corpus ».

## Pièges courants

- Indexer des documents obsolètes sans métadonnée de date.
- Chunks trop grands ou trop petits.
- Laisser l'agent appeler n'importe quelle URL ou commande.
- Confondre une réponse fluide et une réponse sourcée.
- Stocker des données personnelles dans l'index sans base légale ni durée de conservation.

[← Retour à l'index Intelligence Artificielle](./README.md)
