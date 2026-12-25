# Indexation et sauvegardes

Un index accélère les lectures au prix d'un coût en écriture et en espace. Une sauvegarde ne vaut que si la restauration a été testée. Les deux sujets conditionnent la tenue en charge et la reprise après incident.

## Index : principe

Sans index, PostgreSQL peut parcourir toute la table (`Seq Scan`). Avec un index adapté, il retrouve plus vite les lignes utiles.

```sql
CREATE INDEX guides_domaine_idx ON guides (domaine);
CREATE UNIQUE INDEX guides_titre_domaine_uidx ON guides (domaine, titre);
```

| Type | Usage |
| --- | --- |
| B-tree (défaut) | Égalité, intervalles, tri |
| Unique | Unicité + recherche |
| GIN | `JSONB`, recherche plein texte |
| BRIN | Très grandes tables naturellement ordonnées |

## Lire un plan

```sql
EXPLAIN ANALYZE
SELECT titre
FROM guides
WHERE domaine = 'linux';
```

À observer :

- `Seq Scan` vs `Index Scan` ;
- nombre de lignes estimé vs réel ;
- temps total.

Un index n'est pas toujours choisi : sur une petite table, le parcours séquentiel peut être moins cher.

## Quand indexer

Indexez les colonnes souvent présentes dans :

- `WHERE` ;
- `JOIN` ;
- `ORDER BY` combiné à un filtre sélectif.

Évitez d'indexer chaque colonne « au cas où ».

```sql
-- Utile si les recherches filtrent souvent domaine + publie
CREATE INDEX guides_domaine_publie_idx ON guides (domaine, publie);
```

## Maintenance

```sql
ANALYZE guides;
REINDEX TABLE guides;
VACUUM (ANALYZE) guides;
```

`VACUUM` récupère l'espace des lignes mortes. Autovacuum s'en charge en général ; surveillez-le sur les tables très écrites.

## Sauvegardes PostgreSQL

### Dump logique

```bash
pg_dump -Fc -d docs -f "/var/backups/postgres/docs-$(date +%F).dump"
pg_dumpall --globals-only > /var/backups/postgres/globals.sql
```

### Restauration

```bash
createdb docs_restore
pg_restore -d docs_restore /var/backups/postgres/docs-2026-12-25.dump
```

### Sauvegarde physique (aperçu)

Pour de grosses bases, une sauvegarde physique (`pg_basebackup`) et l'archivage WAL permettent une restauration à un instant donné (PITR). Cela demande une configuration dédiée.

## Redis et MongoDB

```bash
# Redis : snapshot RDB
redis-cli BGSAVE
ls -l /var/lib/redis/dump.rdb

# MongoDB
mongodump --db docs --out "/var/backups/mongo/docs-$(date +%F)"
mongorestore --db docs_restore "/var/backups/mongo/docs-2026-12-25/docs"
```

## Politique simple

| Élément | Recommandation |
| --- | --- |
| Fréquence | Selon la perte acceptable (RPO) |
| Rétention | 7 jours quotidiens + quelques hebdomadaires |
| Copie hors machine | Obligatoire |
| Chiffrement | Oui si données sensibles |
| Test de restauration | Régulier, documenté |

RPO : quantité de données que l'on accepte de perdre.  
RTO : temps acceptable pour revenir en service.

## Script minimal de dump

```bash
#!/usr/bin/env bash
set -euo pipefail
DEST="/var/backups/postgres"
mkdir -p "$DEST"
pg_dump -Fc -d docs -f "${DEST}/docs-$(date +%F).dump"
find "$DEST" -name 'docs-*.dump' -mtime +14 -delete
```

## Bonnes pratiques

- Sauvegardez avant une migration de schéma.
- Vérifiez que le fichier de dump n'est pas vide.
- Restaurez vers une base de test, pas seulement vers la production.
- Surveillez l'espace disque des sauvegardes.
- Documentez la procédure de restauration pas à pas.

## Pièges courants

- Croire qu'un snapshot de VM suffit sans cohérence de la base.
- Index inutilisés qui ralentissent les écritures.
- `EXPLAIN` jamais consulté alors que l'application ralentit.
- Dump stocké sur le même disque que les données.
- Restauration jamais essayée avant le jour de l'incident.

[← Retour à l'index Bases de données](./README.md)
