# NoSQL : Redis et MongoDB

Les bases NoSQL répondent à des modèles d'accès différents du relationnel. Redis excelle comme magasin clé-valeur en mémoire. MongoDB stocke des documents JSON-like. Aucune des deux ne remplace systématiquement PostgreSQL.

## Quand choisir quoi

| Besoin | Outil souvent adapté |
| --- | --- |
| Transactions, jointures, intégrité | PostgreSQL |
| Cache, sessions, files simples, compteurs | Redis |
| Documents souples, évolution rapide de schéma | MongoDB |
| Analytique relationnelle | Entrepôt SQL |

## Redis

Redis conserve des structures en mémoire, avec persistance optionnelle.

```bash
sudo apt install redis-server
sudo systemctl enable --now redis-server
redis-cli ping
```

### Commandes de base

```bash
redis-cli SET session:42 "alice" EX 3600
redis-cli GET session:42
redis-cli TTL session:42
redis-cli DEL session:42

redis-cli HSET guide:1 titre "Commandes Linux" domaine linux
redis-cli HGETALL guide:1

redis-cli LPUSH file:emails "job-1"
redis-cli RPOP file:emails

redis-cli INCR compteur:pages
```

| Structure | Usage |
| --- | --- |
| String | Cache, compteur, jeton |
| Hash | Objet simple |
| List | File ou pile |
| Set | Ensemble unique |
| Sorted set | Classement |

### Bonnes pratiques Redis

- Préfixez les clés : `app:prod:session:42`.
- Donnez un TTL aux caches.
- N'utilisez pas Redis comme unique source de vérité sans persistance et sauvegarde adaptées.
- Protégez Redis : pas d'exposition Internet, authentification activée.
- Surveillez la mémoire et la politique d'éviction (`maxmemory-policy`).

```bash
redis-cli CONFIG GET maxmemory
redis-cli INFO memory
```

## MongoDB

MongoDB stocke des documents dans des collections.

```javascript
// mongosh
use docs

db.guides.insertOne({
  titre: "Commandes essentielles",
  domaine: "linux",
  tags: ["cli", "systeme"],
  publie: true
})

db.guides.find({ domaine: "linux", publie: true })
db.guides.updateOne(
  { titre: "Commandes essentielles" },
  { $set: { publie: true } }
)
db.guides.createIndex({ domaine: 1, publie: 1 })
```

| Concept SQL | MongoDB |
| --- | --- |
| Table | Collection |
| Ligne | Document |
| Colonne | Champ |
| `JOIN` | Souvent évité ; données parfois embarquées |

### Bonnes pratiques MongoDB

- Concevez le document selon les lectures réelles.
- Indexez les champs filtrés souvent.
- Validez le schéma applicatif, même si la base est souple.
- Évitez les documents sans limite de taille.
- Sauvegardez et testez la restauration.

## Cohabitation

Une architecture fréquente :

- PostgreSQL pour les données métier durables ;
- Redis pour le cache et les sessions ;
- éventuellement MongoDB pour un catalogue documentaire spécifique.

## Pièges courants

- Redis exposé sans mot de passe.
- Cache sans invalidation : données périmées servies longtemps.
- MongoDB utilisé comme SQL, avec des jointures applicatives coûteuses.
- Absence de sauvegarde parce que « c'est du NoSQL ».
- Clés Redis sans convention de nommage, impossibles à inventorier.

[← Retour à l'index Bases de données](./README.md)
