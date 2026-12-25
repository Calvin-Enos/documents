# Docker essentiels

Docker empaquette une application et ses dépendances dans une image, puis exécute cette image sous forme de conteneur. Le résultat est plus reproductible qu'une installation manuelle sur chaque machine.

## Installation et vérification

```bash
docker --version
docker info
docker run --rm hello-world
```

Sur Linux, ajoutez votre utilisateur au groupe `docker` seulement si vous en acceptez les implications de sécurité (ce groupe équivaut presque à root) :

```bash
sudo usermod -aG docker "$USER"
```

## Images et conteneurs

| Terme | Définition |
| --- | --- |
| Image | Modèle en lecture seule |
| Conteneur | Instance en cours d'exécution d'une image |
| Registre | Dépôt d'images (Docker Hub, GHCR, etc.) |
| Volume | Stockage persistant hors du cycle de vie du conteneur |
| Dockerfile | Recette de construction d'une image |

```bash
docker pull nginx:1.27
docker images
docker run -d --name web -p 8080:80 nginx:1.27
docker ps
docker logs -f web
docker exec -it web sh
docker stop web
docker rm web
```

## Ports, volumes, environnement

```bash
docker run -d --name web \
  -p 8080:80 \
  -v "$PWD/html:/usr/share/nginx/html:ro" \
  -e NGINX_HOST=localhost \
  nginx:1.27
```

| Option | Rôle |
| --- | --- |
| `-d` | Arrière-plan |
| `-p hote:conteneur` | Publier un port |
| `-v` | Monter un volume ou un dossier |
| `-e` | Variable d'environnement |
| `--rm` | Supprimer le conteneur à l'arrêt |
| `--name` | Nom lisible |

## Dockerfile minimal

```dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
EXPOSE 8000
USER nobody
CMD ["python", "app.py"]
```

```bash
docker build -t mon-app:1.0.0 .
docker run --rm -p 8000:8000 mon-app:1.0.0
```

`.dockerignore` :

```text
.git
.venv
__pycache__
*.pyc
.env
```

## Nettoyage

```bash
docker system df
docker container prune
docker image prune
```

N'utilisez `docker system prune -a` que si vous acceptez de supprimer les images non utilisées.

## Bonnes pratiques

- Épinglez les versions d'images (`nginx:1.27`, pas seulement `latest`).
- Construisez des images petites et sans secrets.
- Exécutez le processus applicatif avec un utilisateur non root quand c'est possible.
- Un processus principal par conteneur.
- Journalisez sur la sortie standard, pas uniquement dans un fichier interne.

## Pièges courants

- Stocker des données importantes uniquement dans la couche writable du conteneur.
- Copier `.env` dans l'image.
- Publier un port de base de données sur `0.0.0.0` sans besoin.
- Oublier `.dockerignore` et envoyer tout le contexte Git au démon.
- Confondre `EXPOSE` (documentation) et `-p` (publication réelle).

[← Retour à l'index DevOps](./README.md)
