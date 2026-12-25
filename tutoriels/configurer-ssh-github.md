# Configurer SSH pour GitHub

Ce tutoriel permet de cloner et pousser vers GitHub sans saisir un mot de passe à chaque fois. Vous générez une clé, vous ajoutez la partie **publique** à GitHub, puis vous testez.

## Prérequis

- Git installé
- Un compte GitHub
- Un terminal

```bash
git --version
ssh -V
```

## 1. Vérifier les clés existantes

```bash
ls -la ~/.ssh
```

Si `id_ed25519` et `id_ed25519.pub` existent déjà, vous pouvez réutiliser cette paire. Ne partagez jamais `id_ed25519` (clé privée).

## 2. Générer une clé

```bash
ssh-keygen -t ed25519 -C "votre.email@example.com"
```

- Acceptez le chemin par défaut (`~/.ssh/id_ed25519`).
- Choisissez une phrase de passe : elle protège la clé si le fichier est copié.

## 3. Démarrer l'agent et charger la clé

```bash
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
```

## 4. Copier la clé publique

```bash
cat ~/.ssh/id_ed25519.pub
```

La ligne commence par `ssh-ed25519`. Copiez-la entièrement.

Sur GitHub :

1. Settings
2. SSH and GPG keys
3. New SSH key
4. Collez la clé publique
5. Enregistrez

## 5. Tester la connexion

```bash
ssh -T git@github.com
```

À la première connexion, vérifiez l'empreinte affichée avec la [documentation GitHub des empreintes SSH](https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/githubs-ssh-key-fingerprints).

Message attendu : une authentification réussie, avec un rappel que GitHub ne fournit pas d'accès shell.

## 6. Utiliser une URL SSH

```bash
git clone git@github.com:Calvin-Enos/documents.git
cd documents
git remote -v
```

Si le dépôt a été cloné en HTTPS, basculez :

```bash
git remote set-url origin git@github.com:Calvin-Enos/documents.git
```

## 7. Fichier `~/.ssh/config` (optionnel)

```text
Host github.com
    HostName github.com
    User git
    IdentityFile ~/.ssh/id_ed25519
    IdentitiesOnly yes
```

```bash
chmod 600 ~/.ssh/config
```

## Vérification finale

```bash
ssh -T git@github.com
git ls-remote git@github.com:Calvin-Enos/documents.git HEAD
```

## Dépannage

| Symptôme | Piste |
| --- | --- |
| `Permission denied (publickey)` | Clé non ajoutée à GitHub, ou mauvaise clé chargée |
| `Could not resolve hostname` | DNS ou réseau |
| Agent vide après reboot | Relancer `ssh-add` |
| Mauvaise identité | `ssh -vT git@github.com` pour voir la clé utilisée |

```bash
ssh-add -l
ssh -vT git@github.com
```

## Bonnes pratiques

- Une clé par machine.
- Phrase de passe sur la clé privée.
- Révocation de la clé GitHub si le poste est perdu.
- Droits : `chmod 700 ~/.ssh` et `chmod 600 ~/.ssh/id_ed25519`.

## Pièges courants

- Coller la clé **privée** dans GitHub.
- Copier une clé publique tronquée.
- Continuer à utiliser une URL HTTPS alors que l'on croit être en SSH.
- Permissions trop ouvertes : SSH ignore alors la clé.

[← Retour à l'index Tutoriels](./README.md)
