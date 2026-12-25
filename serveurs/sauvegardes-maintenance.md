# Sauvegardes et maintenance

Un serveur maintenu se met à jour, se sauvegarde et se redémarre de façon contrôlée. La maintenance improvisée le jour de la panne coûte plus cher qu'une routine simple.

## Que sauvegarder

| Élément | Exemple |
| --- | --- |
| Données applicatives | Base, fichiers uploadés |
| Configuration | `/etc/nginx`, `/etc/ssh`, unités systemd |
| Secrets | Coffre, pas une copie en clair non protégée |
| Inventaire | Liste des services, DNS, certificats |

Le code déjà présent dans Git n'a pas besoin d'être la seule copie, mais la configuration locale et les données oui.

## Sauvegarde de fichiers

```bash
sudo tar -czf "/var/backups/etc-$(date +%F).tar.gz" /etc
sudo rsync -aHAX --delete /var/www/ /mnt/sauvegardes/www/
```

`rsync` convient aux copies incrémentales. `--delete` aligne la cible : vérifiez le chemin avant de l'utiliser.

## Sauvegarde de base

```bash
pg_dump -Fc -d docs -f "/var/backups/postgres/docs-$(date +%F).dump"
```

Voir aussi [Indexation et sauvegardes](../bases-de-donnees/indexation-sauvegardes.md).

## Rétention

```bash
find /var/backups -name 'etc-*.tar.gz' -mtime +14 -delete
```

Exemple de politique :

- 7 sauvegardes quotidiennes ;
- 4 hebdomadaires ;
- 3 mensuelles ;
- 1 copie hors site.

## Tester la restauration

```bash
mkdir -p /tmp/restore-test
tar -tzf /var/backups/etc-2026-12-25.tar.gz | head
pg_restore -l /var/backups/postgres/docs-2026-12-25.dump | head
```

Une restauration réelle vers un environnement de test reste le seul vrai test.

## Mises à jour

```bash
sudo apt update
apt list --upgradable
sudo apt upgrade
sudo reboot    # si un noyau ou libc a été mis à jour, pendant une fenêtre prévue
```

Avant une mise à jour sensible :

1. Lire les notes de version.
2. Vérifier les sauvegardes.
3. Prévenir les utilisateurs si interruption.
4. Mettre à jour.
5. Vérifier services, logs et healthcheck.

## Fenêtre de maintenance

Checklist :

- [ ] Sauvegarde récente vérifiée
- [ ] Procédure de retour arrière
- [ ] Accès SSH et console OK
- [ ] Espace disque suffisant
- [ ] Healthcheck après intervention
- [ ] Message de fin de maintenance

## Espace disque

```bash
df -h
sudo du -xh --max-depth=1 /var | sort -h
sudo journalctl --vacuum-time=14d
```

## Automatiser

Timer systemd ou cron :

```cron
30 2 * * * root /usr/local/sbin/sauvegarde.sh >> /var/log/sauvegarde.log 2>&1
```

Le script doit échouer clairement et laisser une trace.

## Bonnes pratiques

- Règle 3-2-1.
- Sauvegardes chiffrées si les données sont sensibles.
- Restauration documentée, pas seulement la sauvegarde.
- Mises à jour régulières plutôt que des rattrapages massifs.
- Inventaire des tâches planifiées.

## Pièges courants

- Sauvegarde sur le même disque que la production.
- `rsync --delete` vers le mauvais répertoire.
- Mise à jour sans vérifier l'espace disque.
- Redémarrage sans contrôler que les services reviennent.
- Certificat ou sauvegarde jamais supervisés.

[← Retour à l'index Serveurs](./README.md)
