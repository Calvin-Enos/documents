# Terminal et productivité

Le terminal devient rapide quand la navigation, l'historique et le multiplexage sont fluides. Ce guide rassemble des habitudes simples, sans configuration ésotérique.

## Navigation

```bash
pwd
cd -
cd ~/projets/documents
pushd /var/log
popd
ls -lah
```

| Raccourci | Effet |
| --- | --- |
| `Ctrl+A` | Début de ligne |
| `Ctrl+E` | Fin de ligne |
| `Ctrl+U` | Effacer avant le curseur |
| `Ctrl+K` | Effacer après le curseur |
| `Ctrl+R` | Rechercher dans l'historique |
| `Ctrl+L` | Effacer l'écran |
| `Tab` | Complétion |

## Historique

```bash
history | tail
!42                 # rejouer la commande 42
!!                  # rejouer la dernière commande
sudo !!             # relancer la dernière commande avec sudo
```

```bash
# ~/.bashrc
HISTSIZE=10000
HISTFILESIZE=20000
HISTCONTROL=ignoredups:erasedups
```

N'enregistrez pas de secrets dans des commandes en clair : l'historique les conserve.

## Redirections et tubes

```bash
commande > sortie.txt
commande >> sortie.txt
commande 2> erreurs.txt
commande > tout.txt 2>&1
ps aux | grep nginx | grep -v grep
```

## Alias utiles

```bash
alias ll='ls -lah'
alias gs='git status'
alias ..='cd ..'
```

Placez-les dans `~/.bashrc` ou `~/.zshrc`, puis rechargez :

```bash
source ~/.bashrc
```

## tmux

`tmux` garde des sessions ouvertes même si la connexion SSH coupe.

```bash
tmux new -s docs
# Ctrl+b puis d  → détacher
tmux ls
tmux attach -t docs
```

| Raccourci (préfixe `Ctrl+b`) | Effet |
| --- | --- |
| `c` | Nouvelle fenêtre |
| `n` / `p` | Fenêtre suivante / précédente |
| `%` | Split vertical |
| `"` | Split horizontal |
| flèches | Changer de panneau |
| `d` | Détacher |

## Recherche et fichiers

```bash
grep -RIn "TODO" .
find . -name '*.md'
```

Les alternatives modernes (`rg`, `fd`) sont décrites dans [Utilitaires CLI modernes](utilitaires-cli-modernes.md).

## Copier-coller et SSH

```bash
ssh utilisateur@serveur
scp fichier.md utilisateur@serveur:/tmp/
```

Pour GitHub, voir le tutoriel [Configurer SSH](../tutoriels/configurer-ssh-github.md).

## Bonnes pratiques

- Une session `tmux` par sujet long (déploiement, logs).
- Des alias courts, mais des scripts pour les tâches complexes.
- Relisez une commande destructive avant d'appuyer sur Entrée.
- Utilisez la complétion plutôt que de retaper les chemins.
- Documentez les alias d'équipe s'ils deviennent un standard.

## Pièges courants

- `Ctrl+R` puis Entrée trop vite sur une ancienne commande dangereuse.
- Alias qui masquent une option importante (`rm` aliasé en `rm -i` sur une machine, pas sur une autre).
- Session SSH fermée pendant une mise à jour : utilisez `tmux`.
- Coller une commande trouvée en ligne sans la comprendre.

[← Retour à l'index Outils](./README.md)
