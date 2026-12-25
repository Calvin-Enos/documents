# Guide PostgreSQL

PostgreSQL est un SGBD relationnel robuste, adapté aux applications, à l'analytique légère et aux données géospatiales. Ce guide couvre l'installation, `psql` et les opérations courantes.

## Installation (Debian / Ubuntu)

```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
sudo systemctl enable --now postgresql
systemctl status postgresql
```

## Connexion

```bash
sudo -u postgres psql
```

Dans `psql` :

```sql
CREATE USER app WITH PASSWORD 'changez-moi';
CREATE DATABASE docs OWNER app;
\c docs
```

Connexion applicative :

```bash
psql "postgresql://app@localhost:5432/docs"
```

## Commandes psql

| Commande | Rôle |
| --- | --- |
| `\l` | Lister les bases |
| `\c docs` | Changer de base |
| `\dt` | Lister les tables |
| `\d guides` | Décrire une table |
| `\du` | Lister les rôles |
| `\q` | Quitter |

## Types courants

| Type | Usage |
| --- | --- |
| `INTEGER` / `BIGINT` | Entiers |
| `TEXT` | Chaînes |
| `BOOLEAN` | Vrai / faux |
| `DATE` / `TIMESTAMPTZ` | Dates, avec fuseau pour `TIMESTAMPTZ` |
| `NUMERIC` | Décimaux exacts |
| `JSONB` | Documents JSON indexables |
| `UUID` | Identifiants uniques |

```sql
CREATE TABLE articles (
    id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    titre       TEXT NOT NULL,
    meta        JSONB NOT NULL DEFAULT '{}'::jsonb,
    publie_le   TIMESTAMPTZ
);
```

## JSONB

```sql
INSERT INTO articles (titre, meta)
VALUES ('Guide PostgreSQL', '{"domaine":"bases-de-donnees","niveau":"debutant"}');

SELECT titre
FROM articles
WHERE meta->>'domaine' = 'bases-de-donnees';
```

## Transactions et verrous

PostgreSQL applique MVCC : les lecteurs ne bloquent généralement pas les écrivains. Gardez les transactions courtes.

```sql
BEGIN;
SELECT * FROM articles WHERE id = '...' FOR UPDATE;
UPDATE articles SET titre = 'Nouveau titre' WHERE id = '...';
COMMIT;
```

## Rôles et droits

```sql
GRANT CONNECT ON DATABASE docs TO app;
GRANT USAGE ON SCHEMA public TO app;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public TO app;
```

Le compte applicatif n'a pas besoin d'être superutilisateur.

## Configuration utile

Fichiers typiques :

- `/etc/postgresql/16/main/postgresql.conf`
- `/etc/postgresql/16/main/pg_hba.conf`

`pg_hba.conf` contrôle qui peut se connecter, depuis où, et avec quelle méthode. N'ouvrez pas PostgreSQL à Internet.

```bash
sudo systemctl reload postgresql
```

## Sauvegarde rapide

```bash
pg_dump -Fc -d docs -f docs.dump
pg_restore -d docs_restore docs.dump
```

Le détail est dans [Indexation et sauvegardes](indexation-sauvegardes.md).

## Bonnes pratiques

- Utilisez `TIMESTAMPTZ` pour les instants.
- Préférez `TEXT` à `VARCHAR(n)` sauf contrainte réelle.
- Activez les sauvegardes dès la création de la base.
- Surveillez la taille, les connexions et les requêtes lentes.
- Séparez les bases de développement et de production.

## Pièges courants

- Superutilisateur dans l'application.
- `trust` dans `pg_hba.conf` sur une machine partagée.
- Mot de passe dans l'URL versionnée.
- Transaction laissée ouverte dans un outil graphique.
- `DELETE` sans `WHERE` dans `psql`.

[← Retour à l'index Bases de données](./README.md)
