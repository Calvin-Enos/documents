# Automatiser avec cron et systemd

Les tâches répétitives (sauvegarde, nettoyage, healthcheck) doivent tourner sans intervention. `cron` reste simple ; les timers systemd offrent de meilleurs journaux et dépendances.

## Choisir l'outil

| Besoin | Outil |
| --- | --- |
| Tâche simple, machine classique | cron |
| Journalisation, dépendances, rattrapage | timer systemd |
| Orchestration complexe | outil dédié (voir pipelines data) |

## cron

Éditer la crontab de l'utilisateur courant :

```bash
crontab -e
crontab -l
```

Format :

```text
# minute heure jour_du_mois mois jour_semaine commande
15 2 * * * /usr/local/sbin/sauvegarde.sh
```

| Champ | Valeurs |
| --- | --- |
| Minute | 0-59 |
| Heure | 0-23 |
| Jour du mois | 1-31 |
| Mois | 1-12 |
| Jour de semaine | 0-7 (0 et 7 = dimanche) |

Exemples :

```cron
0 * * * * /usr/local/bin/healthcheck.sh
30 2 * * * /usr/local/sbin/sauvegarde.sh >> /var/log/sauvegarde.log 2>&1
0 8 * * 1 /usr/local/bin/rapport-hebdo.sh
```

### Règles cron

- Chemins **absolus**.
- Rediriger la sortie vers un journal.
- Environnement minimal : ne comptez pas sur `~/.bashrc`.
- Tester la commande à la main avant de la planifier.

```bash
sudo grep CRON /var/log/syslog | tail
```

## Script à planifier

```bash
#!/usr/bin/env bash
set -euo pipefail
DEST="/var/backups/app"
mkdir -p "$DEST"
tar -czf "${DEST}/app-$(date +%F).tar.gz" /var/www/app
find "$DEST" -name 'app-*.tar.gz' -mtime +14 -delete
```

```bash
sudo install -m 750 sauvegarde.sh /usr/local/sbin/sauvegarde.sh
sudo /usr/local/sbin/sauvegarde.sh
```

## Timer systemd

`/etc/systemd/system/sauvegarde.service` :

```ini
[Unit]
Description=Sauvegarde de l'application

[Service]
Type=oneshot
ExecStart=/usr/local/sbin/sauvegarde.sh
```

`/etc/systemd/system/sauvegarde.timer` :

```ini
[Unit]
Description=Sauvegarde quotidienne à 02:30

[Timer]
OnCalendar=*-*-* 02:30:00
Persistent=true

[Install]
WantedBy=timers.target
```

```bash
sudo systemctl daemon-reload
sudo systemctl enable --now sauvegarde.timer
systemctl list-timers --all
journalctl -u sauvegarde.service
```

`Persistent=true` rattrape une exécution manquée si la machine était éteinte.

## Vérifier qu'une tâche a tourné

```bash
# cron
sudo grep sauvegarde /var/log/syslog | tail

# systemd
systemctl status sauvegarde.timer
journalctl -u sauvegarde.service --since today
ls -l /var/backups/app
```

## Bonnes pratiques

- Une tâche = un script testable.
- Journaliser début, fin et erreur.
- Verrouiller si deux exécutions ne doivent pas se chevaucher (`flock`).
- Surveiller l'espace disque des sorties.
- Documenter chaque tâche planifiée.

Exemple de verrou :

```bash
flock -n /var/lock/sauvegarde.lock /usr/local/sbin/sauvegarde.sh
```

## Pièges courants

- Commande relative introuvable dans l'environnement cron.
- Pas de redirection : l'erreur disparaît.
- `%` non échappé dans une crontab.
- Timer créé mais non activé (`enable --now` oublié).
- Script non exécutable ou shebang incorrect.

[← Retour à l'index Tutoriels](./README.md)
