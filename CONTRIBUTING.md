# 🤝 Contribuer à la documentation

Merci de vouloir enrichir cette base de connaissances. Les corrections, précisions, nouveaux guides et retours d'expérience sont les bienvenus.

Retour à l'accueil : [Readme.md](Readme.md)

## 📝 Format des documents

- Rédigez en **français** clair, avec un Markdown simple (titres, listes, tableaux, blocs de code).
- Utilisez des blocs de code typés (`bash`, `sql`, `yaml`, `python`, `json`, `nginx`, etc.).
- Préférez des exemples **concrets et reproductibles**, avec les commandes exactes.
- Ajoutez, lorsque c'est utile, un tableau récapitulatif, les bonnes pratiques et les pièges courants.
- Terminez chaque guide par un lien de retour vers le `README.md` du domaine.

## 🏷️ Conventions de nommage

- Dossiers et fichiers en **minuscules**, **kebab-case**, **sans accents** : `commandes-essentielles.md`, `bases-de-donnees/`.
- Un `README.md` par domaine, servant d'index cliquable.
- Titres de guides explicites, sans espaces ni caractères spéciaux dans les noms de fichiers.

Exemple :

```text
linux/
├── README.md
├── commandes-essentielles.md
├── permissions-utilisateurs.md
├── bash-scripting.md
└── systemd-services.md
```

## 🔗 Liens internes

- Utilisez des **liens relatifs** (`linux/README.md`, `../Readme.md`, `./README.md`).
- Vérifiez qu'aucun lien ne pointe vers un fichier absent.
- Dans un guide de domaine, le retour se fait vers `./README.md`.
- Dans un `README.md` de domaine, le retour se fait vers `../Readme.md`.

## 🔀 Processus de contribution

1. Forkez le dépôt, ou créez une branche depuis `main`.
2. Ajoutez ou modifiez les fichiers Markdown concernés.
3. Mettez à jour le `README.md` du domaine si vous ajoutez un guide.
4. Relisez le rendu Markdown (titres, tableaux, blocs de code, liens).
5. Ouvrez une **pull request** vers `main` avec un résumé clair des changements.

### Message de commit

Un message court et descriptif suffit, par exemple :

```text
Ajoute un guide systemd dans linux/
Corrige les exemples de permissions Linux
```

## ✅ Checklist avant la pull request

- [ ] Le Markdown s'affiche correctement
- [ ] Les commandes et extraits de code sont exacts
- [ ] Les noms de fichiers respectent le kebab-case sans accents
- [ ] Les liens relatifs fonctionnent
- [ ] Le `README.md` du domaine liste le nouveau guide

## 📌 Périmètre

Cette documentation vise un usage **pratique et pédagogique**. Les contenus de cybersécurité restent orientés défense, configuration et bonnes pratiques, dans un cadre légal et autorisé.

Merci pour votre contribution.
