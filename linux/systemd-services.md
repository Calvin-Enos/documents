# Services systemd

systemd gère le démarrage du système, les services, les journaux et de nombreuses tâches planifiées. Ce guide présente les commandes et fichiers utiles pour administrer des services.

## Concepts

| Terme | Rôle |
| --- | --- |
| Unité (`.service`, `.timer`, `.socket`) | Description d'une ressource gérée par systemd |
| Cible (`multi-user.target`) | Groupe d'unités correspondant à un état du système |
| `systemctl` | Commande principale d'administration |
| `journalctl` | Consultation des journaux |

Emplacements courants :

- `/lib/systemd/system/` : unités fournies par les paquets
- `/etc/systemd/system/` : unités et surcharges locales
- `~/.config/systemd/user/` : unités utilisateur

## Commandes essentielles

```bash
systemctl status nginx
systemctl start nginx
systemctl stop nginx
systemctl restart nginx
systemctl reload nginx
systemctl enable --now nginx     # activer au boot et démarrer
systemctl disable --now nginx
systemctl is-active nginx
systemctl is-enabled nginx
systemctl list-units --type=service --state=running
systemctl list-unit-files --type=service
```

Après modification d'un fichier d'unité :

```bash
sudo systemctl daemon-reload
sudo systemctl restart mon-app.service
```

## Lire une unité

```bash
systemctl cat nginx
systemctl show nginx -p FragmentPath -p ActiveState -p MainPID
```

Exemple d'unité simple `/etc/systemd/system/mon-app.service` :

```ini
[Unit]
Description=Application interne
After=network-online.target
Wants=network-online.target

[Service]
Type=simple
User=www-data
Group=www-data
WorkingDirectory=/var/www/app
Environment=APP_ENV=production
ExecStart=/usr/bin/python3 /var/www/app/app.py
Restart=on-failure
RestartSec=5
NoNewPrivileges=true

[Install]
WantedBy=multi-user.target
```

| Directive | Rôle |
| --- | --- |
| `After=` | Ordre de démarrage |
| `Wants=` / `Requires=` | Dépendances souples ou strictes |
| `ExecStart=` | Commande de lancement |
| `Restart=` | Politique de redémarrage |
| `User=` | Compte d'exécution |
| `WantedBy=` | Cible qui active l'unité au boot |

## Journaux

```bash
journalctl -u nginx
journalctl -u nginx -f                 # suivi
journalctl -u nginx --since "1 hour ago"
journalctl -u nginx -p err             # erreurs et plus grave
journalctl -b                          # boot courant
journalctl --disk-usage
sudo journalctl --vacuum-time=14d
```

## Timers systemd

Un timer remplace souvent une entrée cron, avec journalisation intégrée.

`/etc/systemd/system/sauvegarde.service` :

```ini
[Unit]
Description=Sauvegarde quotidienne

[Service]
Type=oneshot
ExecStart=/usr/local/sbin/sauvegarde.sh
```

`/etc/systemd/system/sauvegarde.timer` :

```ini
[Unit]
Description=Lance la sauvegarde chaque nuit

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
```

## Surcharger une unité existante

```bash
sudo systemctl edit nginx
```

Cela crée un fichier de surcharge, par exemple :

```ini
[Service]
LimitNOFILE=65535
```

Puis :

```bash
sudo systemctl daemon-reload
sudo systemctl restart nginx
```

## Dépannage

```bash
systemctl --failed
systemctl status mon-app.service -l
journalctl -u mon-app.service -e --no-pager
systemd-analyze blame
systemd-analyze critical-chain
```

| Symptôme | Piste |
| --- | --- |
| `Unit not found` | Nom incorrect ou `daemon-reload` oublié |
| Service qui redémarre en boucle | Lire `journalctl -u`, vérifier `ExecStart` et les droits |
| `status=203/EXEC` | Binaire introuvable ou non exécutable |
| `status=200/CHDIR` | `WorkingDirectory` inexistant |
| Port déjà utilisé | `ss -tulpn` |

## Bonnes pratiques

- Exécutez les services applicatifs avec un utilisateur dédié, pas `root` si ce n'est pas nécessaire.
- Utilisez `Restart=on-failure` plutôt qu'un redémarrage infini sans délai.
- Rechargez (`reload`) quand le service le permet, pour limiter l'interruption.
- Préférez un timer systemd à cron si vous voulez des journaux et des dépendances claires.
- Testez une unité avec `systemctl start` avant de l'activer au boot.

## Pièges courants

- Modifier un fichier d'unité sans `daemon-reload`.
- Chemins relatifs dans `ExecStart` : systemd attend un chemin absolu.
- Oublier `enable` : le service démarre à la main, puis disparaît après reboot.
- Variables d'environnement absentes parce que le service ne lit pas `~/.bashrc`.

[← Retour à l'index Linux](./README.md)
