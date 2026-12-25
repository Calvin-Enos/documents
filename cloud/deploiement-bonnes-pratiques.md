# Déploiement cloud : bonnes pratiques

Un déploiement cloud fiable est reproductible, observable et réversible. Ce guide rassemble les pratiques utiles, quel que soit le fournisseur.

## Environnements

| Environnement | Rôle |
| --- | --- |
| Développement | Itération rapide |
| Préproduction | Validation proche de la production |
| Production | Service réel, changements contrôlés |

Gardez les mêmes artefacts d'un environnement à l'autre. Seule la configuration change.

```bash
# Exemple de configuration par environnement, hors dépôt
export APP_ENV=production
export LOG_LEVEL=info
export DATABASE_URL="postgres://app@db.internal:5432/app"
```

## Artefacts immuables

Construisez une image ou un paquet une fois, puis déployez **le même** artefact :

```dockerfile
FROM python:3.12-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
USER nobody
CMD ["python", "app.py"]
```

```bash
docker build -t registry.example.com/app:1.4.2 .
docker push registry.example.com/app:1.4.2
```

Évitez de modifier un serveur à la main après déploiement : la prochaine mise à jour écrasera le changement, ou pire, créera une dérive invisible.

## Santé et démarrage

Exposez un point de santé simple :

```text
GET /health  →  200 {"status":"ok"}
```

| Sonde | Question |
| --- | --- |
| Liveness | Le processus doit-il être redémarré ? |
| Readiness | Peut-il recevoir du trafic ? |
| Startup | A-t-il fini de démarrer ? |

## Stratégies de mise en production

| Stratégie | Principe | Intérêt |
| --- | --- | --- |
| Rolling | Remplacer les instances par lots | Simple, peu de surcoût |
| Blue/green | Deux environnements, bascule du trafic | Retour arrière rapide |
| Canary | Envoyer d'abord peu de trafic à la nouvelle version | Détection précoce |

## Configuration et secrets

- Variables d'environnement ou service de configuration.
- Secrets dans un coffre, injectés au runtime.
- Aucun secret dans l'image, le dépôt ou les journaux.

## Observabilité minimale

```bash
# Après déploiement, vérifier le service
curl -fsS https://app.example.com/health
curl -I https://app.example.com/
```

Surveillez :

- taux d'erreur HTTP ;
- latence ;
- saturation CPU / mémoire ;
- files d'attente ;
- journaux d'application.

## Rollback

Préparez le retour arrière **avant** le déploiement :

1. Version précédente encore disponible.
2. Migration de base compatible, ou plan de restauration.
3. Critères clairs d'échec (erreurs, latence, santé).
4. Personne responsable de la décision.

## Coûts

- Éteignez les environnements non utilisés.
- Dimensionnez selon la mesure, pas selon l'intuition.
- Surveillez stockage, snapshots et trafic sortant.
- Étiquetez chaque ressource.

## Checklist avant production

- [ ] Image versionnée et scannée
- [ ] Secrets hors du code
- [ ] HTTPS actif
- [ ] Sauvegardes configurées
- [ ] Santé et logs disponibles
- [ ] Rollback testé
- [ ] Alertes minimales en place
- [ ] Accès IAM limités

## Bonnes pratiques

- Automatisez le déploiement via CI/CD.
- Déployez souvent de petits changements.
- Rendez l'infrastructure déclarative quand c'est possible.
- Testez la restauration, pas seulement la sauvegarde.
- Documentez la procédure d'urgence.

## Pièges courants

- Déployer le vendredi soir sans supervision.
- Changer le schéma de base et le code de façon incompatible.
- Utiliser `latest` comme seule référence de version.
- Découvrir l'absence de sauvegarde le jour de l'incident.
- Ouvrir temporairement un accès large et l'oublier.

[← Retour à l'index Cloud](./README.md)
