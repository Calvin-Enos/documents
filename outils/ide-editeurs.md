# IDE et éditeurs

L'éditeur est l'outil le plus utilisé d'une journée technique. Le bon choix dépend du contexte : serveur distant, développement applicatif, ou simple correction Markdown.

## Comparatif rapide

| Outil | Forces | Limites |
| --- | --- | --- |
| VS Code / VSCodium | Extensions, Git, terminal intégré, débogage | Plus lourd qu'un éditeur minimal |
| Vim / Neovim | Disponible presque partout, très rapide au clavier | Courbe d'apprentissage |
| nano | Simple, présent sur beaucoup de serveurs | Peu d'assistance au code |
| JetBrains (PyCharm, WebStorm) | Refactorisation et analyse poussées | Licence selon l'édition |
| Cursor | Édition assistée par IA, proche de VS Code | Dépend d'un compte et d'un service |

## nano : le minimum serveur

```bash
nano /etc/hosts
```

| Raccourci | Effet |
| --- | --- |
| `Ctrl+O` | Enregistrer |
| `Ctrl+X` | Quitter |
| `Ctrl+W` | Rechercher |
| `Ctrl+K` | Couper la ligne |

## Vim : survie

```bash
vim fichier.md
```

| Commande | Effet |
| --- | --- |
| `i` | Mode insertion |
| `Échap` | Mode normal |
| `:w` | Enregistrer |
| `:q` | Quitter |
| `:wq` | Enregistrer et quitter |
| `:q!` | Quitter sans enregistrer |
| `/motif` | Rechercher |

## VS Code : réglages utiles

Extensions souvent pertinentes :

- Markdown
- Python
- ESLint
- Docker
- YAML

Fichier `.vscode/settings.json` d'équipe (exemple) :

```json
{
  "editor.formatOnSave": true,
  "files.encoding": "utf8",
  "files.insertFinalNewline": true,
  "editor.rulers": [100]
}
```

Raccourcis :

| Raccourci | Effet |
| --- | --- |
| `Ctrl+P` | Ouvrir un fichier |
| `Ctrl+Shift+P` | Palette de commandes |
| `Ctrl+`` | Terminal |
| `Ctrl+Shift+F` | Recherche globale |
| `F12` | Aller à la définition |

## Édition distante

```bash
# VS Code Remote SSH, une fois l'extension installée
# Palette : Remote-SSH: Connect to Host
ssh utilisateur@serveur
```

Sur un serveur, préférez éditer une copie locale versionnée plutôt que de modifier la production à la main, sauf urgence documentée.

## Markdown dans ce dépôt

Pour les guides :

- prévisualisation Markdown ;
- relecture des liens relatifs ;
- blocs de code typés ;
- pas de mise en forme propriétaire.

```bash
# Vérifier rapidement qu'un fichier est bien en UTF-8
file -i linux/README.md
```

## Bonnes pratiques

- Activez l'enregistrement automatique ou prenez l'habitude de sauver souvent.
- Utilisez un formateur pour le code, pas pour réécrire toute la documentation sans relecture.
- Gardez une configuration minimale et partageable.
- Apprenez au moins `nano` et les bases de Vim pour les serveurs.
- Séparez thème visuel et qualité du contenu.

## Pièges courants

- Installer trop d'extensions et ralentir l'éditeur.
- Éditer en root un fichier utilisateur, puis casser les droits.
- Faire confiance à une suggestion d'IA sans relire la commande.
- Oublier que le fichier ouvert en SSH est celui du serveur, pas du poste local.
- Mélanger tabulations et espaces dans un YAML.

[← Retour à l'index Outils](./README.md)
