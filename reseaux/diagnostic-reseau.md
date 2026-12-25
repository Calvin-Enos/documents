# Diagnostic réseau

Un bon diagnostic suit une méthode : vérifier le local, puis la route, puis le nom, puis le port, puis l'application. Ce guide donne les commandes et l'ordre dans lequel les utiliser.

## Méthode

1. L'interface est-elle up et adressée ?
2. La passerelle répond-elle ?
3. Une IP externe répond-elle ?
4. Le DNS résout-il le nom ?
5. Le port du service est-il ouvert ?
6. L'application répond-elle correctement ?

## 1. Interface et adresse

```bash
ip addr
ip link
nmcli device status    # si NetworkManager est utilisé
```

## 2. Route et passerelle

```bash
ip route
ping -c 3 192.168.1.1
```

Remplacez `192.168.1.1` par votre passerelle réelle, lue dans `ip route`.

## 3. Connectivité IP externe

```bash
ping -c 4 1.1.1.1
traceroute 1.1.1.1
# ou :
tracepath 1.1.1.1
```

Si l'IP répond mais pas le nom, le problème est probablement DNS.

## 4. DNS

```bash
dig +short example.com
getent hosts example.com
resolvectl query example.com
```

## 5. Ports et sockets

```bash
ss -tulpn
ss -tn state established
```

Tester un port TCP distant :

```bash
nc -vz example.com 443
curl -I https://example.com
```

## 6. Application

```bash
curl -v https://example.com
curl -I http://example.com
```

Regardez le code HTTP, les redirections et les erreurs de certificat.

## Tableau de lecture rapide

| Symptôme | Piste |
| --- | --- |
| Pas d'adresse IP | DHCP, câble, Wi-Fi, interface down |
| Passerelle injoignable | Réseau local, VLAN, pare-feu local |
| IP externe OK, nom KO | DNS |
| Nom OK, port fermé | Service arrêté ou pare-feu |
| Port ouvert, HTTP 502 | Reverse proxy ou application en amont |
| Erreur certificat | Nom, expiration, chaîne TLS |

## Capture légère

```bash
sudo tcpdump -ni any port 53
sudo tcpdump -ni any host 1.1.1.1 and port 443
```

Capturez uniquement ce qui est nécessaire, et ne conservez pas de traces contenant des données sensibles sans besoin.

## Côté serveur

```bash
systemctl status nginx
journalctl -u nginx -e --no-pager
ss -tulpn | grep ':80\|:443'
sudo ufw status verbose
```

## Exemple concret : site inaccessible

```bash
ip route
ping -c 3 1.1.1.1
dig +short docs.example.com
nc -vz docs.example.com 443
curl -I https://docs.example.com
```

Notez à quelle étape cela casse. Cette information vaut mieux qu'un « ça ne marche pas ».

## Bonnes pratiques

- Changez une seule chose à la fois.
- Testez depuis le client **et** depuis le serveur.
- Distinguez panne locale, panne DNS et panne applicative.
- Conservez les commandes et sorties utiles dans le ticket d'incident.
- Vérifiez aussi IPv6 si le nom publie un `AAAA`.

## Pièges courants

- Conclure trop vite à partir d'un ping bloqué.
- Oublier un pare-feu local (`ufw`, `nftables`).
- Tester un nom alors que `/etc/hosts` le surcharge.
- Diagnostiquer uniquement depuis le serveur, jamais depuis le réseau utilisateur.
- Redémarrer un service sans lire ses journaux.

[← Retour à l'index Réseaux](./README.md)
