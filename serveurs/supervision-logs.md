# Supervision et logs

Superviser, c'est savoir si le service fonctionne, pourquoi il a échoué, et être prévenu assez tôt. Les journaux expliquent le passé ; les métriques montrent la tendance.

## Sources de journaux

| Source | Commande |
| --- | --- |
| systemd | `journalctl -u nginx -e` |
| Nginx | `/var/log/nginx/access.log`, `error.log` |
| Application | stdout du service, ou fichier dédié |
| Auth / SSH | `journalctl -u ssh` |
| Noyau | `journalctl -k` |

```bash
journalctl -u nginx --since "1 hour ago"
journalctl -p err -b
sudo tail -f /var/log/nginx/error.log
```

## Lire un journal Nginx

```text
203.0.113.10 - - [25/Dec/2026:10:15:01 +0000] "GET /health HTTP/1.1" 200 12 "-" "curl/8.5.0"
```

| Champ | Signification |
| --- | --- |
| IP | Client (ou proxy) |
| Date | Instant de la requête |
| Requête | Méthode, chemin, protocole |
| Code | Statut HTTP |
| Taille | Octets envoyés |

```bash
# Codes 5xx récents
sudo awk '$9 ~ /^5/' /var/log/nginx/access.log | tail
```

## Rotation

`logrotate` évite qu'un journal remplisse le disque.

```bash
cat /etc/logrotate.d/nginx
sudo logrotate -d /etc/logrotate.d/nginx
df -h /var
```

## Métriques minimales

| Métrique | Pourquoi |
| --- | --- |
| Disponibilité HTTP | Le service répond-il ? |
| Taux d'erreur 5xx | L'application casse-t-elle ? |
| Latence | Les utilisateurs attendent-ils trop ? |
| CPU / RAM / disque | La machine sature-t-elle ? |
| Certificat | Expire-t-il bientôt ? |

```bash
uptime
free -h
df -h
ss -tulpn
curl -fsS -o /dev/null -w "%{http_code} %{time_total}\n" https://app.example.com/health
```

## Healthcheck simple

```bash
#!/usr/bin/env bash
set -euo pipefail
code="$(curl -sS -o /dev/null -w "%{http_code}" https://app.example.com/health)"
if [[ "$code" != "200" ]]; then
  echo "Healthcheck en échec : HTTP ${code}" >&2
  exit 1
fi
```

Planifiez-le avec un timer systemd ou un outil de supervision.

## Alertes

Une alerte utile :

- arrive à une personne qui peut agir ;
- contient le symptôme et un lien vers les logs ;
- ne se déclenche pas pour chaque pic anodin.

Évitez la fatigue d'alerte : trop de notifications, plus personne ne lit.

## Outils

| Outil | Usage |
| --- | --- |
| `journalctl`, `tail` | Diagnostic immédiat |
| Netdata, Prometheus + Grafana | Métriques et tableaux de bord |
| Uptime Kuma, healthchecks externes | Disponibilité |
| fail2ban | Réaction à des échecs d'auth |

Commencez petit : healthcheck, disque, certificat, journaux d'erreur.

## Bonnes pratiques

- Journalisez sur stdout pour les services systemd/Docker.
- N'écrivez pas de secrets dans les logs.
- Conservez assez d'historique pour enquêter.
- Synchronisez l'heure (NTP) : des logs décalés compliquent l'analyse.
- Testez qu'une alerte arrive vraiment.

## Pièges courants

- Disque plein à cause de journaux non rotatés.
- Superviser seulement le ping, pas l'application.
- Logs uniquement sur la machine qui peut tomber.
- Alerte sans procédure de réponse.
- Fuseaux horaires mélangés entre serveurs.

[← Retour à l'index Serveurs](./README.md)
