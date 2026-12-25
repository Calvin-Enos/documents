# Bonnes pratiques GitHub

GitHub héberge le dépôt, les pull requests, les revues et l'intégration continue. Ce guide décrit une façon simple et sûre de collaborer.

## Préparer le dépôt

- Un `Readme.md` clair à la racine.
- Un `CONTRIBUTING.md` pour le format et le processus.
- Un `.gitignore` adapté au langage.
- Une branche par défaut stable (`main`).
- Des règles de protection sur `main` dès que plusieurs personnes contribuent.

## Pull requests

Une pull request (PR) propose d'intégrer une branche dans `main`.

Bon contenu de PR :

- Titre précis : `Ajoute les guides Linux et Git`
- Résumé des changements
- Liste des fichiers ou domaines touchés
- Points à vérifier pour le relecteur

```bash
git switch -c cursor/guides-linux
# ... commits ...
git push -u origin cursor/guides-linux
```

Ensuite, ouvrez la PR depuis l'interface GitHub, en ciblant `main`.

## Revue de code

| Côté | Bonne pratique |
| --- | --- |
| Auteur | PR courte, description claire, CI verte |
| Relecteur | Commentaires concrets, questions plutôt que jugements |
| Les deux | Résoudre les fils une fois le point traité |

Une revue utile vérifie :

- Exactitude technique des commandes
- Clarté du français et du Markdown
- Liens internes valides
- Absence de secrets

## Protection de `main`

Réglages recommandés :

- Interdire le push direct
- Exiger une pull request
- Exiger une revue si l'équipe est assez grande
- Exiger que les checks CI passent
- Interdire le force-push sur `main`

## Commits et historique

```text
Ajoute le guide systemd
Corrige les exemples chmod
Met à jour l'index du domaine réseaux
```

Évitez les messages vagues (`update`, `fix`, `wip`) dans l'historique publié.

## Secrets et sécurité

- Ne jamais committer de jeton, mot de passe ou clé privée.
- Utiliser les secrets GitHub Actions plutôt que des valeurs en clair dans un workflow.
- Activer l'analyse de secrets si elle est disponible.
- En cas de fuite : révoquer le secret immédiatement, puis nettoyer l'historique si nécessaire.

Si un secret a été poussé :

```bash
# 1. Révoquer le secret côté service
# 2. Retirer le fichier du suivi
git rm --cached .env
echo '.env' >> .gitignore
git add .gitignore
git commit -m "Retire le fichier d'environnement du dépôt"
```

Révoquer le secret reste prioritaire : le retirer du dernier commit ne l'efface pas de l'historique déjà cloné.

## Issues et organisation

- Une issue = un problème ou une amélioration identifiable.
- Liez la PR à l'issue quand c'est utile.
- Utilisez des labels simples : `documentation`, `bug`, `amélioration`.
- Fermez l'issue lorsque le changement est fusionné.

## README de domaine

Chaque dossier de ce dépôt doit rester navigable :

- `README.md` d'index
- Liens vers les guides
- Lien de retour vers `../Readme.md`

## Bonnes pratiques

- Une PR = un sujet.
- Mettez la branche à jour avec `main` avant la fusion.
- Préférez la fusion via PR à un push direct.
- Documentez les décisions importantes dans le guide concerné.
- Gardez les exemples de commandes testables.

## Pièges courants

- PR trop large, difficile à relire.
- Force-push sur une branche partagée sans prévenir.
- Fusionner avec des conflits résolus trop vite.
- Laisser des branches mortes et des PR obsolètes.
- Copier un jeton d'accès personnel dans un fichier versionné.

[← Retour à l'index Git](./README.md)
