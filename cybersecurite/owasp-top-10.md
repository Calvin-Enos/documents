# OWASP Top 10

L'OWASP Top 10 recense les risques les plus critiques pour les applications web. Ce guide décrit chaque famille de risque, son impact et les protections à mettre en place. Il ne fournit pas de procédures d'exploitation.

Les intitulés suivent la logique de l'OWASP Top 10 (édition 2021), encore largement utilisée comme grille de lecture.

## Vue d'ensemble

| Code | Risque | Idée centrale |
| --- | --- | --- |
| A01 | Contrôle d'accès défaillant | Un utilisateur atteint des données ou actions hors de ses droits |
| A02 | Défaillances cryptographiques | Données sensibles mal protégées |
| A03 | Injection | Une entrée non fiable est interprétée comme une commande |
| A04 | Conception non sécurisée | Le risque n'a pas été traité dès la conception |
| A05 | Mauvaise configuration | Valeurs par défaut, services inutiles, messages trop verbeux |
| A06 | Composants vulnérables | Dépendances obsolètes ou non suivies |
| A07 | Identification et authentification | Sessions, mots de passe ou MFA insuffisants |
| A08 | Intégrité logicielle et des données | Mises à jour ou pipelines non vérifiés |
| A09 | Journalisation et supervision | Incidents invisibles ou trop tardifs |
| A10 | SSRF | Le serveur est amené à appeler une ressource non prévue |

## A01 — Contrôle d'accès défaillant

**Impact :** fuite de données, modification ou suppression non autorisée.

**Protections :**

- Vérifier les droits **côté serveur** pour chaque requête.
- Refuser par défaut.
- Ne pas se fier à un identifiant caché dans l'interface.
- Tester les rôles : anonyme, utilisateur, administrateur.

## A02 — Défaillances cryptographiques

**Impact :** lecture de mots de passe, jetons, données personnelles ou financières.

**Protections :**

- HTTPS partout.
- Hachage de mots de passe avec un algorithme adapté (Argon2, bcrypt, scrypt).
- Pas de secret dans le code ou les journaux.
- Chiffrement des sauvegardes sensibles.

```bash
# Vérifier qu'un site répond en HTTPS
curl -I https://example.com
```

## A03 — Injection

**Impact :** lecture ou altération de données, parfois prise de contrôle.

**Protections :**

- Requêtes SQL préparées, jamais de concaténation d'entrée utilisateur.
- Validation et encodage selon le contexte (HTML, SQL, shell).
- Comptes de base de données au moindre privilège.

Exemple SQL sûr :

```sql
-- Côté application : utiliser un paramètre lié, pas une chaîne construite
SELECT id, titre FROM articles WHERE id = $1;
```

## A04 — Conception non sécurisée

**Impact :** failles structurelles difficiles à corriger après coup.

**Protections :**

- Modéliser les menaces dès la conception.
- Définir les cas d'abus (que peut faire un utilisateur malveillant ?).
- Prévoir quotas, limites et séparation des rôles.

## A05 — Mauvaise configuration de sécurité

**Impact :** interface d'admin exposée, listing de répertoires, messages d'erreur trop riches.

**Protections :**

- Désactiver les comptes et pages par défaut.
- Durcir les en-têtes HTTP.
- Séparer les environnements.
- Revoir la configuration à chaque déploiement.

## A06 — Composants vulnérables et obsolètes

**Impact :** une dépendance connue comme vulnérable devient un point d'entrée.

**Protections :**

```bash
# Exemples d'inventaire, selon l'écosystème
npm audit
pip list --outdated
```

- Inventorier les dépendances.
- Mettre à jour de façon contrôlée.
- Supprimer les bibliothèques inutilisées.

## A07 — Identification et authentification

**Impact :** usurpation de compte.

**Protections :**

- MFA pour les comptes sensibles.
- Limitation des tentatives de connexion.
- Sessions invalidées à la déconnexion.
- Politique de mots de passe raisonnable, sans règles absurdes qui poussent à la réutilisation.

## A08 — Manque d'intégrité

**Impact :** code ou données altérés via une mise à jour ou un pipeline compromis.

**Protections :**

- Signer ou vérifier les artefacts.
- Protéger la CI/CD.
- Ne pas désérialiser des données non fiables sans contrôle.

## A09 — Journalisation et supervision insuffisantes

**Impact :** intrusion détectée trop tard, enquête impossible.

**Protections :**

- Journaliser connexions, échecs d'accès et actions d'administration.
- Alerter sur les motifs anormaux.
- Protéger les journaux contre l'altération.

## A10 — SSRF

**Impact :** le serveur accède à des ressources internes non destinées à l'utilisateur.

**Protections :**

- Liste d'autorisation des destinations sortantes.
- Bloquer les adresses internes depuis les fonctions de récupération d'URL.
- Segmenter le réseau.

## Checklist développeur

- [ ] Contrôle d'accès serveur sur chaque endpoint
- [ ] HTTPS et cookies sécurisés
- [ ] Requêtes paramétrées
- [ ] Dépendances inventoriées
- [ ] Secrets hors du dépôt
- [ ] Journaux utiles et alertes
- [ ] Messages d'erreur sobres en production

## Bonnes pratiques

- Intégrez ces contrôles dans la revue de code.
- Testez les autorisations, pas seulement le parcours heureux.
- Corrigez d'abord ce qui est exposé à Internet.
- Formez l'équipe avec des exemples internes, pas seulement théoriques.

## Pièges courants

- Cacher un bouton et croire que l'action est protégée.
- Journaliser le corps complet d'une requête contenant un mot de passe.
- Mettre à jour le framework et oublier une bibliothèque transitive.
- Désactiver TLS « seulement en préproduction » accessible depuis Internet.

[← Retour à l'index Cybersécurité](./README.md)
