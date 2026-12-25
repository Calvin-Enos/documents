# 🗄️ Serveurs & Administration

Ce domaine couvre la sécurisation SSH, Nginx en reverse proxy, la supervision et les journaux, ainsi que les sauvegardes et la maintenance.

## 📑 Guides

| Guide | Description |
| --- | --- |
| [Sécurisation SSH d'un serveur](securisation-ssh-serveur.md) | Clés, durcissement `sshd`, accès et vérifications |
| [Nginx reverse proxy](nginx-reverse-proxy.md) | Virtual hosts, proxy, en-têtes et HTTPS |
| [Supervision et logs](supervision-logs.md) | `journalctl`, Nginx, métriques et alertes simples |
| [Sauvegardes et maintenance](sauvegardes-maintenance.md) | Dumps, rétention, mises à jour et fenêtres de maintenance |

## 🧭 Par où commencer

1. Durcissez d'abord [SSH](securisation-ssh-serveur.md).
2. Publiez ensuite l'application derrière [Nginx](nginx-reverse-proxy.md).
3. Mettez en place [supervision](supervision-logs.md) et [sauvegardes](sauvegardes-maintenance.md).

## 🔗 Voir aussi

- [Tutoriel : Docker, Nginx et HTTPS](../tutoriels/deployer-app-docker-nginx-https.md)
- [Cybersécurité : TLS et SSH](../cybersecurite/chiffrement-tls-ssh.md)
- [Linux : systemd](../linux/systemd-services.md)

[← Retour à l'accueil](../Readme.md)
