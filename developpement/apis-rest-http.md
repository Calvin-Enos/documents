# API REST et HTTP

Une API REST expose des ressources via HTTP. Ce guide rappelle les conventions utiles pour concevoir, appeler et déboguer une API.

## HTTP en bref

| Élément | Rôle |
| --- | --- |
| Méthode | Action demandée (`GET`, `POST`, `PUT`, `PATCH`, `DELETE`) |
| URL | Identifie la ressource |
| En-têtes | Métadonnées (`Content-Type`, `Authorization`) |
| Corps | Données envoyées, souvent en JSON |
| Code de statut | Résultat de la requête |

## Ressources et verbes

| Méthode | Usage | Idempotente |
| --- | --- | --- |
| `GET /articles` | Lister | Oui |
| `GET /articles/42` | Lire | Oui |
| `POST /articles` | Créer | Non |
| `PUT /articles/42` | Remplacer | Oui |
| `PATCH /articles/42` | Modifier partiellement | Non garantie |
| `DELETE /articles/42` | Supprimer | Oui |

Exemples d'URL :

```text
GET    /api/v1/articles
GET    /api/v1/articles/42
POST   /api/v1/articles
PATCH  /api/v1/articles/42
DELETE /api/v1/articles/42
GET    /api/v1/articles?statut=publie&page=2
```

## Codes de statut courants

| Code | Signification |
| --- | --- |
| `200 OK` | Succès avec corps |
| `201 Created` | Ressource créée |
| `204 No Content` | Succès sans corps |
| `400 Bad Request` | Requête invalide |
| `401 Unauthorized` | Authentification requise ou invalide |
| `403 Forbidden` | Authentifié, mais non autorisé |
| `404 Not Found` | Ressource absente |
| `409 Conflict` | Conflit d'état (doublon, version) |
| `422 Unprocessable Entity` | Données comprises mais invalides |
| `429 Too Many Requests` | Limite de débit atteinte |
| `500 Internal Server Error` | Erreur côté serveur |

## Appels avec curl

```bash
curl -sS https://api.example.com/api/v1/articles

curl -sS -X POST https://api.example.com/api/v1/articles \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_TOKEN}" \
  -d '{"titre":"Guide REST","statut":"brouillon"}'

curl -sS -X PATCH https://api.example.com/api/v1/articles/42 \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer ${API_TOKEN}" \
  -d '{"statut":"publie"}'

curl -i https://api.example.com/api/v1/articles/42
```

## Corps JSON typique

Requête :

```json
{
  "titre": "Guide REST",
  "statut": "brouillon",
  "tags": ["api", "http"]
}
```

Réponse d'erreur utile :

```json
{
  "erreur": {
    "code": "validation_invalide",
    "message": "Le titre est obligatoire",
    "champs": {
      "titre": "requis"
    }
  }
}
```

## Pagination, filtres, versions

```text
GET /api/v1/articles?page=2&taille=20
GET /api/v1/articles?tri=-date_publication
```

- Versionnez l'API (`/api/v1/`) dès qu'elle est consommée par d'autres.
- Documentez les filtres autorisés.
- Limitez la taille de page pour protéger le serveur.

## Authentification

| Mécanisme | Usage courant |
| --- | --- |
| Jeton Bearer | API appelées par un client ou un service |
| Cookie de session | Application web classique |
| Clé d'API | Intégrations serveur à serveur, avec rotation |

Ne placez jamais un jeton dans une URL : il finit dans les journaux et l'historique.

## Bonnes pratiques

- Utilisez des noms de ressources au pluriel : `/articles`.
- Renvoyez des codes de statut cohérents.
- Validez les entrées côté serveur.
- Journalisez l'identifiant de requête pour le support.
- Appliquez HTTPS partout.
- Limitez le débit et la taille des corps de requête.

## Pièges courants

- Utiliser `GET` pour une action qui modifie des données.
- Renvoyer `200` avec un message d'erreur dans le JSON.
- Exposer des détails internes (trace, SQL) au client.
- Oublier `Content-Type: application/json`.
- Casser les clients en changeant un champ sans versionner.

## Exemple Python minimal

```python
import json
import urllib.request

requete = urllib.request.Request(
    "https://api.example.com/api/v1/articles",
    headers={"Accept": "application/json"},
)
with urllib.request.urlopen(requete, timeout=10) as reponse:
    articles = json.load(reponse)
print(len(articles))
```

[← Retour à l'index Développement](./README.md)
