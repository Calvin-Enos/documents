# Dépannage courant Linux

Ce guide propose une méthode et des recettes pour les pannes fréquentes : disque plein, service arrêté, droits incorrects, réseau, et processus bloqué. Changez une seule chose à la fois et notez ce que vous observez.

## Méthode

1. Quel est le symptôme exact ?
2. Depuis quand ?
3. Qu'est-ce qui a changé (mise à jour, config, déploiement) ?
4. Le problème est-il local, réseau ou applicatif ?
5. Que disent les journaux ?

```bash
uptime
who -b
df -h
free -h
systemctl --failed
journalctl -p err -b --no-pager | tail -n 50
```

## Disque plein

```bash
df -h
sudo du -xh --max-depth=1 /var | sort -h
sudo find /var/log -type f -size +100M -printf '%s %p\n' | sort -n
```

Pistes :

- journaux non rotatés ;
- dumps oubliés ;
- images Docker inutilisées.

```bash
docker system df
sudo journalctl --vacuum-time=14d
```

Ne supprimez pas un fichier ouvert par un service sans comprendre l'impact. Parfois, tronquer un log est plus sûr que le supprimer :

```bash
sudo truncate -s 0 /var/log/application.log
```

## Service arrêté ou en échec

```bash
systemctl status nginx -l
journalctl -u nginx -e --no-pager
sudo nginx -t
sudo systemctl restart nginx
```

| Message | Piste |
| --- | --- |
| `Unit not found` | Nom du service |
| `status=203/EXEC` | Binaire ou droits d'exécution |
| `Address already in use` | Port déjà pris (`ss -tulpn`) |
| `Permission denied` | Utilisateur du service, droits fichiers |

## Droits et permissions

```bash
ls -l /chemin/fichier
namei -l /chemin/fichier
id
sudo -u www-data test -r /var/www/app/index.html && echo lisible
```

Rappels : `chmod 600` pour un secret, `755` pour un répertoire traversable, pas de `777` par réflexe.

## Réseau

```bash
ip addr
ip route
ping -c 3 1.1.1.1
dig +short example.com
ss -tulpn
curl -I https://example.com
```

Voir aussi [Diagnostic réseau](../reseaux/diagnostic-reseau.md).

## Processus et charge

```bash
top
ps aux --sort=-%mem | head
ps aux --sort=-%cpu | head
```

Si un processus doit être arrêté :

```bash
kill PID
# seulement si nécessaire :
kill -9 PID
```

## Paquets cassés

```bash
sudo apt update
sudo apt --fix-broken install
sudo dpkg --configure -a
```

## SSH inaccessible

Depuis la console fournisseur :

```bash
sudo systemctl status ssh
sudo sshd -t
sudo ufw status
sudo journalctl -u ssh -e
```

Vérifiez aussi l'espace disque : un disque plein peut empêcher de nouvelles connexions.

## Recette : site en 502

1. `curl -I http://127.0.0.1:8000` — l'application répond-elle ?
2. `systemctl status mon-app` ou `docker ps`
3. `sudo tail /var/log/nginx/error.log`
4. `ss -tulpn | grep 8000`
5. Corriger, puis `curl -I https://app.example.com`

## Bonnes pratiques

- Lire les journaux avant de redémarrer.
- Sauvegarder un fichier de config avant de le modifier.
- Garder une session ouverte pendant un changement SSH ou pare-feu.
- Documenter la cause, pas seulement le redémarrage.

## Pièges courants

- Redémarrer en boucle sans lire `journalctl`.
- `rm -rf` pour « faire de la place » dans `/var`.
- `chmod -R 777` pour corriger un droit.
- Diagnostiquer uniquement depuis le serveur, jamais depuis le client.
- Oublier qu'un disque plein mime beaucoup d'autres pannes.

[← Retour à l'index Tutoriels](./README.md)
