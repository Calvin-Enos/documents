# SQL essentiels

SQL interroge et modifie des données relationnelles. Les exemples ci-dessous utilisent une syntaxe proche de PostgreSQL, largement transposable.

## Créer une table

```sql
CREATE TABLE guides (
    id          INTEGER PRIMARY KEY,
    titre       TEXT NOT NULL,
    domaine     TEXT NOT NULL,
    publie      BOOLEAN NOT NULL DEFAULT FALSE,
    cree_le     DATE NOT NULL DEFAULT CURRENT_DATE
);
```

## Insérer, lire, modifier, supprimer

```sql
INSERT INTO guides (id, titre, domaine, publie)
VALUES (1, 'Commandes essentielles', 'linux', TRUE);

SELECT id, titre, domaine
FROM guides
WHERE publie = TRUE
ORDER BY domaine, titre;

UPDATE guides
SET publie = TRUE
WHERE id = 1;

DELETE FROM guides
WHERE id = 99;
```

Toujours vérifier le `WHERE` avant un `UPDATE` ou un `DELETE`. Sans `WHERE`, toute la table est concernée.

## Filtres utiles

```sql
SELECT * FROM guides WHERE domaine = 'linux';
SELECT * FROM guides WHERE titre ILIKE '%ssh%';
SELECT * FROM guides WHERE domaine IN ('linux', 'git');
SELECT * FROM guides WHERE cree_le BETWEEN DATE '2026-01-01' AND DATE '2026-12-31';
SELECT * FROM guides WHERE publie IS TRUE;
```

| Clause | Rôle |
| --- | --- |
| `WHERE` | Filtrer les lignes |
| `ORDER BY` | Trier |
| `LIMIT` | Limiter le nombre de lignes |
| `DISTINCT` | Dédupliquer le résultat |

## Agrégations

```sql
SELECT domaine, COUNT(*) AS nb
FROM guides
GROUP BY domaine
HAVING COUNT(*) >= 3
ORDER BY nb DESC;
```

`WHERE` filtre avant agrégation, `HAVING` après.

## Jointures

```sql
CREATE TABLE domaines (
    code         TEXT PRIMARY KEY,
    responsable  TEXT NOT NULL
);

SELECT g.titre, d.responsable
FROM guides AS g
INNER JOIN domaines AS d ON d.code = g.domaine;
```

## Contraintes

| Contrainte | Effet |
| --- | --- |
| `PRIMARY KEY` | Identifiant unique |
| `NOT NULL` | Valeur obligatoire |
| `UNIQUE` | Pas de doublon |
| `FOREIGN KEY` | Référence une autre table |
| `CHECK` | Condition métier |

```sql
ALTER TABLE guides
ADD CONSTRAINT guides_domaine_fk
FOREIGN KEY (domaine) REFERENCES domaines (code);
```

## Transactions

```sql
BEGIN;
UPDATE guides SET publie = TRUE WHERE id = 2;
INSERT INTO domaines (code, responsable) VALUES ('git', 'équipe docs');
COMMIT;
-- ou ROLLBACK; en cas d'erreur
```

## Bonnes pratiques

- Nommez tables et colonnes clairement.
- Utilisez des requêtes paramétrées côté application.
- Limitez les droits du compte applicatif.
- Écrivez les migrations de façon rejouable.
- Testez les `DELETE` avec un `SELECT` du même `WHERE`.

## Pièges courants

- `NULL = NULL` est inconnu : utilisez `IS NULL`.
- `SELECT *` en production applicative, fragile si le schéma change.
- Jointure oubliée, qui produit un produit cartésien.
- Comparer des dates stockées en texte.
- Concaténer une entrée utilisateur dans une requête SQL.

[← Retour à l'index Bases de données](./README.md)
