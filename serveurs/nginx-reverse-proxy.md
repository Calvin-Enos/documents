# Nginx reverse proxy

Nginx peut servir des fichiers statiques et transmettre les requêtes à une application (Node, Python, conteneur). En reverse proxy, le client parle à Nginx ; Nginx parle à l'application en interne.

## Installation

```bash
sudo apt update
sudo apt install nginx
sudo systemctl enable --now nginx
curl -I http://127.0.0.1
```

## Fichiers importants

| Chemin | Rôle |
| --- | --- |
| `/etc/nginx/nginx.conf` | Configuration principale |
| `/etc/nginx/sites-available/` | Sites disponibles |
| `/etc/nginx/sites-enabled/` | Sites actifs (liens symboliques) |
| `/var/log/nginx/` | Journaux d'accès et d'erreur |

## Site reverse proxy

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
```

## Fichiers statiques + application

```nginx
server {
    listen 80;
    server_name app.example.com;
    root /var/www/app/public;

    location /static/ {
        try_files $uri =404;
        expires 7d;
    }

    location / {
        proxy_pass http://127.0.0.1:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

## HTTPS avec Certbot

```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d app.example.com
sudo certbot renew --dry-run
```

Après émission, vérifiez la redirection HTTP → HTTPS et le certificat.

## En-têtes de sécurité utiles

```nginx
add_header X-Content-Type-Options nosniff;
add_header X-Frame-Options SAMEORIGIN;
add_header Referrer-Policy strict-origin-when-cross-origin;
```

Ajoutez `Strict-Transport-Security` seulement lorsque HTTPS est stable sur le domaine.

## Journaux et test

```bash
sudo nginx -t
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
curl -I http://app.example.com
```

## Codes fréquents

| Code | Cause probable |
| --- | --- |
| `502` | Application arrêtée ou mauvais `proxy_pass` |
| `504` | Application trop lente |
| `404` | Mauvais `root` ou chemin |
| `413` | Corps de requête trop grand (`client_max_body_size`) |

## Bonnes pratiques

- Toujours `nginx -t` avant `reload`.
- L'application n'écoute que sur localhost ou le réseau interne.
- Un vhost par site, nommé clairement.
- Journaux rotatés (`logrotate` est souvent déjà fourni).
- HTTPS dès que le site est public.

## Pièges courants

- Oublier d'activer le site (`sites-enabled`).
- `proxy_pass` vers `localhost` alors que l'app écoute ailleurs.
- Recharger sans tester la syntaxe.
- Laisser le site par défaut répondre sur l'IP publique.
- Certificat émis pour un autre nom que `server_name`.

[← Retour à l'index Serveurs](./README.md)
