# Déployer une application Docker avec Nginx et HTTPS

Ce tutoriel publie une application conteneurisée derrière Nginx, puis active HTTPS avec Let's Encrypt. L'application n'est pas exposée directement sur Internet : seul Nginx écoute en 80/443.

## Prérequis

- Serveur Debian/Ubuntu avec un nom DNS pointant vers son IP
- Accès SSH administrateur
- Ports 80 et 443 ouverts
- Docker et Nginx installables

```bash
sudo apt update
sudo apt install -y docker.io docker-compose-v2 nginx
sudo systemctl enable --now docker nginx
```

Vérifiez le DNS :

```bash
dig +short app.example.com
```

## 1. Lancer l'application en local

Exemple avec une image Nginx de démonstration, à remplacer par votre image :

```bash
docker run -d --name app \
  --restart unless-stopped \
  -p 127.0.0.1:8000:80 \
  nginx:1.27
```

Le bind `127.0.0.1` empêche l'accès direct depuis l'extérieur.

```bash
curl -I http://127.0.0.1:8000
```

Variante Compose (`compose.yaml`) :

```yaml
services:
  app:
    image: nginx:1.27
    restart: unless-stopped
    ports:
      - "127.0.0.1:8000:80"
```

```bash
docker compose up -d
```

## 2. Configurer Nginx

`/etc/nginx/sites-available/app` :

```nginx
server {
    listen 80;
    server_name app.example.com;

    location / {
        proxy_pass http://127.0.0.1:8000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/app /etc/nginx/sites-enabled/app
sudo nginx -t
sudo systemctl reload nginx
curl -I http://app.example.com
```

## 3. Pare-feu

```bash
sudo ufw allow OpenSSH
sudo ufw allow 'Nginx Full'
sudo ufw enable
sudo ufw status
```

## 4. Activer HTTPS

```bash
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d app.example.com
```

Certbot modifie le vhost pour écouter en 443 et, en général, rediriger HTTP vers HTTPS.

```bash
curl -I https://app.example.com
sudo certbot renew --dry-run
```

## 5. Vérifications

| Contrôle | Commande | Attendu |
| --- | --- | --- |
| Conteneur | `docker ps` | `app` en cours |
| App locale | `curl -I http://127.0.0.1:8000` | `200` |
| HTTP public | `curl -I http://app.example.com` | redirection HTTPS |
| HTTPS | `curl -I https://app.example.com` | `200` et certificat valide |
| Nginx | `sudo nginx -t` | syntaxe OK |

```bash
sudo tail -n 50 /var/log/nginx/error.log
docker logs --tail 50 app
```

## 6. Mise à jour de l'application

```bash
docker pull nginx:1.27
docker stop app && docker rm app
docker run -d --name app --restart unless-stopped -p 127.0.0.1:8000:80 nginx:1.27
curl -I https://app.example.com
```

Adaptez le tag à votre version réelle. Évitez de déployer uniquement `latest` sans suivi.

## Bonnes pratiques

- Application liée à localhost uniquement.
- Secrets hors de l'image et du dépôt.
- Healthcheck après chaque déploiement.
- Renouvellement de certificat testé.
- Sauvegarde de la configuration Nginx et des volumes.

## Pièges courants

- DNS pas encore propagé : Certbot échoue.
- Port 80 fermé : validation Let's Encrypt impossible.
- Application publiée sur `0.0.0.0:8000`.
- `nginx -t` oublié après modification.
- Pare-feu activé sans autoriser 80/443.

[← Retour à l'index Tutoriels](./README.md)
