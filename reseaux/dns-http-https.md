# DNS, HTTP et HTTPS

Le DNS traduit un nom en adresse. HTTP transporte les échanges web. HTTPS ajoute TLS pour chiffrer et authentifier ces échanges.

## DNS

| Type d'enregistrement | Rôle |
| --- | --- |
| `A` | Nom → adresse IPv4 |
| `AAAA` | Nom → adresse IPv6 |
| `CNAME` | Alias vers un autre nom |
| `MX` | Serveur de messagerie |
| `TXT` | Texte libre (SPF, vérifications) |
| `NS` | Serveurs DNS autoritaires |
| `PTR` | Adresse → nom (résolution inverse) |

```bash
dig example.com A
dig example.com AAAA
dig example.com MX
dig +short example.com
nslookup example.com
getent hosts example.com
```

Le résolveur local est souvent visible ici :

```bash
resolvectl status
cat /etc/resolv.conf
```

### TTL et cache

Le TTL indique combien de temps une réponse peut être mise en cache. Après un changement DNS, attendez la propagation liée au TTL, et videz le cache local si besoin :

```bash
sudo resolvectl flush-caches
```

## HTTP

Une requête HTTP contient une méthode, un chemin, des en-têtes et éventuellement un corps.

```bash
curl -I http://example.com
curl -v http://example.com
```

| Code | Signification |
| --- | --- |
| `200` | Succès |
| `301` / `302` | Redirection |
| `400` | Requête invalide |
| `401` / `403` | Authentification / autorisation |
| `404` | Introuvable |
| `500` | Erreur serveur |
| `502` / `503` | Passerelle ou service indisponible |

En-têtes utiles :

| En-tête | Rôle |
| --- | --- |
| `Host` | Nom du site demandé |
| `Content-Type` | Type du corps |
| `Location` | Cible d'une redirection |
| `Cache-Control` | Politique de cache |
| `Strict-Transport-Security` | Forcer HTTPS côté navigateur |

## HTTPS

HTTPS = HTTP + TLS. Le certificat doit correspondre au nom demandé et ne pas être expiré.

```bash
curl -I https://example.com
echo | openssl s_client -connect example.com:443 -servername example.com 2>/dev/null | openssl x509 -noout -subject -dates
```

Redirection recommandée :

```bash
curl -I http://example.com
# Attendu : 301 ou 308 vers https://
```

## Chaîne complète d'un accès web

1. Le client demande `www.example.com` au DNS.
2. Il obtient une adresse IP.
3. Il ouvre une connexion TCP vers le port 443.
4. TLS négocie et vérifie le certificat.
5. HTTP envoie `GET /`.
6. Le serveur répond avec un code et un contenu.

Si une étape échoue, le symptôme change : nom introuvable, timeout, erreur de certificat, ou code HTTP.

## Fichier hosts (dépannage local)

```bash
getent hosts mon-site.local
# /etc/hosts peut forcer une résolution locale
```

N'utilisez `/etc/hosts` que pour un test temporaire, puis retirez l'entrée.

## Bonnes pratiques

- Utilisez des TTL raisonnables avant une migration DNS.
- Vérifiez `A`/`AAAA` **et** le certificat après un changement.
- Redirigez HTTP vers HTTPS.
- Surveillez l'expiration des certificats.
- Documentez qui gère la zone DNS.

## Pièges courants

- Créer un `CNAME` à la racine d'une zone qui ne le permet pas.
- Oublier l'enregistrement `AAAA` alors que le serveur n'écoute pas en IPv6.
- Tester uniquement depuis un cache DNS local encore ancien.
- Certificat émis pour `example.com` alors que le site est servi en `www.example.com`.
- Confondre erreur DNS et erreur applicative.

[← Retour à l'index Réseaux](./README.md)
