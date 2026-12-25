# Bonnes pratiques de sécurité

La sécurité repose d'abord sur des habitudes régulières : comptes bien gérés, systèmes à jour, secrets protégés et sauvegardes testées. Ce guide est volontairement défensif et opérationnel.

## Principes

| Principe | Application concrète |
| --- | --- |
| Moindre privilège | Un compte n'a que les droits nécessaires |
| Défense en profondeur | Plusieurs contrôles, pas un seul outil miracle |
| Surface d'attaque réduite | Services inutiles désactivés |
| Traçabilité | Journaux conservés et consultables |
| Préparation | Sauvegardes et procédure d'incident |

## Comptes et authentification

```bash
# Vérifier l'identité et les droits sudo
whoami
id
sudo -l
```

- Activez le MFA partout où c'est possible.
- Utilisez un gestionnaire de mots de passe.
- Un mot de passe unique par service.
- Désactivez les comptes des personnes parties.
- Évitez le compte administrateur pour le travail quotidien.

## Mises à jour

```bash
sudo apt update
sudo apt list --upgradable
sudo apt upgrade
```

- Appliquez les correctifs de sécurité rapidement.
- Redémarrez si un noyau ou une bibliothèque critique a été mis à jour.
- Inventoriez les services exposés après chaque changement majeur.

## Secrets

| À faire | À éviter |
| --- | --- |
| Variables d'environnement ou coffre | Secret dans Git |
| Droits `600` sur les fichiers sensibles | Secret dans une capture d'écran |
| Rotation après suspicion de fuite | Secret envoyé par messagerie non chiffrée |

```bash
chmod 600 .env
ls -l .env
```

Si un secret a fuité : révoquez-le d'abord, puis nettoyez les copies.

## Poste de travail et serveur

- Verrouillage automatique de session.
- Disque chiffré sur les portables.
- Pare-feu actif.
- SSH par clé, pas par mot de passe lorsque c'est possible.
- Sauvegardes hors de la machine principale.

```bash
sudo ufw status verbose
sudo ss -tulpn
```

## Sauvegardes

Règle 3-2-1 :

- 3 copies des données ;
- 2 supports différents ;
- 1 copie hors site.

Une sauvegarde n'existe vraiment que si la restauration a été testée.

## Journalisation

```bash
journalctl -p err --since today
sudo last -a | head
```

Conservez les journaux assez longtemps pour enquêter, sans y écrire de mots de passe.

## En cas d'incident

1. Isoler le système concerné si nécessaire.
2. Préserver les journaux.
3. Révoquer les accès compromis.
4. Corriger la cause.
5. Restaurer depuis un état sain.
6. Documenter et améliorer les contrôles.

## Bonnes pratiques

- Inventoriez machines, domaines, certificats et comptes.
- Automatisez les mises à jour de sécurité quand c'est raisonnable.
- Relisez les droits après chaque nouveau service.
- Formez les utilisateurs au hameçonnage.
- Testez les restaurations.

## Pièges courants

- Reporter indéfiniment une mise à jour « pour ne pas casser ».
- Partager un compte administrateur.
- Croire qu'un antivirus remplace les correctifs.
- Sauvegarder sur le même disque que la production.
- Ouvrir un port « temporairement ».

[← Retour à l'index Cybersécurité](./README.md)
