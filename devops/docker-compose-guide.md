# Docker Compose

Compose décrit une application multi-conteneurs dans un fichier YAML : services, réseaux, volumes et variables. Une commande suffit ensuite à démarrer l'ensemble.

## Fichier de base

`compose.yaml` :

```yaml
services:
  web:
    image: nginx:1.27
    ports:
      - "8080:80"
    volumes:
      - ./html:/usr/share/nginx/html:ro
    depends_on:
      - api

  api:
    build: ./api
    environment:
      APP_ENV: production
      DATABASE_URL: postgres://app:secret@db:5432/app
    expose:
      - "8000"

  db:
    image: postgres:16
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: secret
      POSTGRES_DB: app
    volumes:
      - db-data:/var/lib/postgresql/data

volumes:
  db-data:
```

Les mots de passe de cet exemple sont illustratifs. En vrai, utilisez un fichier d'environnement non versionné ou un coffre de secrets.

## Commandes

```bash
docker compose up -d
docker compose ps
docker compose logs -f api
docker compose exec api sh
docker compose restart web
docker compose down
docker compose down -v    # supprime aussi les volumes nommés
```

| Commande | Effet |
| --- | --- |
| `up -d` | Créer et démarrer en arrière-plan |
| `ps` | État des services |
| `logs -f` | Suivre les journaux |
| `exec` | Commande dans un service en cours |
| `down` | Arrêter et supprimer les conteneurs du projet |
| `build` | Reconstruire les images |

## Variables d'environnement

Fichier `.env` à côté de `compose.yaml` (non commité s'il contient des secrets) :

```text
POSTGRES_PASSWORD=changez-moi
WEB_PORT=8080
```

```yaml
services:
  web:
    ports:
      - "${WEB_PORT}:80"
  db:
    environment:
      POSTGRES_PASSWORD: "${POSTGRES_PASSWORD}"
```

## Santé et dépendances

```yaml
services:
  db:
    image: postgres:16
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U app -d app"]
      interval: 5s
      timeout: 3s
      retries: 10

  api:
    build: ./api
    depends_on:
      db:
        condition: service_healthy
```

`depends_on` seul attend le démarrage du conteneur, pas forcément que le service soit prêt.

## Réseau interne

Par défaut, Compose crée un réseau projet. Les services se joignent par leur nom (`db`, `api`). Publiez vers l'hôte uniquement les ports nécessaires, souvent le reverse proxy.

## Exemple : application + Nginx

```yaml
services:
  app:
    build: .
    expose:
      - "8000"

  proxy:
    image: nginx:1.27
    ports:
      - "80:80"
    volumes:
      - ./nginx.conf:/etc/nginx/conf.d/default.conf:ro
    depends_on:
      - app
```

## Bonnes pratiques

- Versionnez `compose.yaml`, pas les secrets.
- Utilisez des volumes nommés pour les données.
- Ajoutez des healthchecks aux bases et files.
- Nommez le projet clairement (`docker compose -p docs up -d`).
- Reconstruisez après un changement de Dockerfile : `docker compose up -d --build`.

## Pièges courants

- `down -v` en production par habitude : cela efface les données.
- Mot de passe en clair dans le fichier versionné.
- Port de PostgreSQL publié sur Internet.
- Modifier un conteneur à la main au lieu de changer l'image ou le volume.
- Oublier que `localhost` dans un conteneur désigne le conteneur lui-même, pas l'hôte ni un autre service.

[← Retour à l'index DevOps](./README.md)
