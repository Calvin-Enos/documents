# Outils d'audit de sécurité

Un audit défensif commence par l'inventaire : quels services écoutent, quels comptes existent, quelles mises à jour manquent. Les outils ci-dessous servent à **vérifier des systèmes que vous administrez ou que vous êtes autorisé à contrôler**.

N'utilisez jamais un scanner contre une cible tierce sans autorisation écrite.

## Démarche d'audit simple

1. Définir le périmètre et l'autorisation.
2. Inventorier machines, noms DNS et services.
3. Vérifier mises à jour, comptes et exposition.
4. Contrôler TLS, SSH et sauvegardes.
5. Prioriser les écarts.
6. Corriger, puis revérifier.

## Inventaire local

```bash
hostnamectl
cat /etc/os-release
uname -a
ip addr
ss -tulpn
systemctl list-units --type=service --state=running
sudo ufw status verbose
```

| Commande | Ce qu'elle révèle |
| --- | --- |
| `ss -tulpn` | Ports en écoute et processus associés |
| `systemctl list-units` | Services actifs |
| `ufw status` | Règles de pare-feu locales |
| `last -a` | Connexions récentes |

## Comptes et droits

```bash
getent passwd
sudo awk -F: '($2 != "!" && $2 != "*") {print $1}' /etc/shadow
sudo grep -R "NOPASSWD" /etc/sudoers /etc/sudoers.d 2>/dev/null
find / -perm -4000 -type f 2>/dev/null
```

Ces commandes aident à repérer des comptes actifs, des règles sudo trop larges et des binaires setuid. Analysez chaque résultat avant de modifier quoi que ce soit.

## Mises à jour et paquets

```bash
sudo apt update
apt list --upgradable
sudo unattended-upgrade --dry-run
```

## Durcissement assisté

Lynis produit un rapport de durcissement local :

```bash
sudo apt install lynis
sudo lynis audit system
```

Lisez le rapport, puis traitez les suggestions une par une. Un score n'est pas une certification.

## TLS et certificats

```bash
echo | openssl s_client -connect example.com:443 -servername example.com 2>/dev/null | openssl x509 -noout -dates -subject
curl -I https://example.com
```

Vérifiez l'expiration, le nom de domaine et la redirection HTTPS.

## SSH

```bash
sudo sshd -T | grep -Ei 'permitrootlogin|passwordauthentication|pubkeyauthentication'
sudo ls -l /etc/ssh/sshd_config
```

## Journaux

```bash
journalctl -p warning --since "7 days ago"
sudo journalctl -u ssh --since today
```

Cherchez les échecs répétés, les connexions inattendues et les services qui redémarrent en boucle.

## Outils selon le besoin

| Outil | Usage défensif |
| --- | --- |
| `ss`, `ufw`, `nft` | Exposition réseau locale |
| `lynis` | Audit de durcissement système |
| `openssl`, `curl` | Contrôle TLS/HTTPS |
| `osquery` (si déployé) | Inventaire requêtable |
| Gestionnaire de paquets | Correctifs manquants |
| Scanner de dépendances (`npm audit`, équivalents) | Bibliothèques applicatives |

Un scan de ports n'a de sens que sur votre périmètre autorisé, de préférence depuis l'intérieur, et avec une fenêtre de maintenance si le service est sensible.

## Prioriser les écarts

| Priorité | Exemple |
| --- | --- |
| Critique | Service d'admin exposé sans MFA, secret fuité, faille connue exploitée |
| Élevée | SSH par mot de passe sur Internet, certificat expiré |
| Moyenne | Paquets en retard, journaux trop courts |
| Faible | Durcissement cosmétique sans exposition |

## Bonnes pratiques

- Écrivez le périmètre avant de lancer un outil.
- Conservez les rapports datés.
- Corrigez, puis relancez le même contrôle.
- Limitez les droits des outils d'audit.
- Ne stockez pas les rapports contenant des secrets dans un dépôt public.

## Pièges courants

- Scanner un réseau sans autorisation.
- Appliquer automatiquement toutes les suggestions Lynis.
- Confondre « port ouvert en local » et « port exposé à Internet ».
- Publier un rapport d'audit contenant des chemins, comptes ou versions sensibles.
- S'arrêter au score au lieu de traiter les risques réels.

[← Retour à l'index Cybersécurité](./README.md)
