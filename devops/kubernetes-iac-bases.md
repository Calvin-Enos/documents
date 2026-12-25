# Kubernetes et infrastructure as code

Kubernetes orchestre des conteneurs sur un cluster. L'infrastructure as code (IaC) décrit serveurs, réseaux et services dans des fichiers versionnés. Les deux visent la reproductibilité.

## Kubernetes : objets de base

| Objet | Rôle |
| --- | --- |
| Pod | Plus petite unité déployable, un ou plusieurs conteneurs |
| Deployment | Maintient un nombre de réplicas et gère les mises à jour |
| Service | Point d'accès stable vers des pods |
| Ingress | Entrée HTTP/HTTPS vers des services |
| ConfigMap | Configuration non secrète |
| Secret | Données sensibles (à protéger et chiffrer au repos) |
| Namespace | Isolation logique dans le cluster |

## Commandes kubectl

```bash
kubectl cluster-info
kubectl get nodes
kubectl get pods -A
kubectl get deployments
kubectl describe pod nom-du-pod
kubectl logs -f deploy/mon-app
kubectl apply -f deployment.yaml
kubectl delete -f deployment.yaml
```

## Deployment et Service

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: mon-app
spec:
  replicas: 2
  selector:
    matchLabels:
      app: mon-app
  template:
    metadata:
      labels:
        app: mon-app
    spec:
      containers:
        - name: app
          image: registry.example.com/mon-app:1.4.2
          ports:
            - containerPort: 8000
          readinessProbe:
            httpGet:
              path: /health
              port: 8000
---
apiVersion: v1
kind: Service
metadata:
  name: mon-app
spec:
  selector:
    app: mon-app
  ports:
    - port: 80
      targetPort: 8000
```

```bash
kubectl apply -f app.yaml
kubectl rollout status deploy/mon-app
kubectl rollout undo deploy/mon-app
```

## Santé et ressources

Déclarez au minimum :

- `readinessProbe` pour ne pas envoyer de trafic trop tôt ;
- `livenessProbe` pour redémarrer un processus bloqué ;
- `resources.requests` et `resources.limits` pour le scheduling et la protection du nœud.

## Infrastructure as code

| Outil | Usage typique |
| --- | --- |
| Terraform / OpenTofu | Créer réseaux, VM, bases, DNS |
| Ansible | Configurer des machines existantes |
| Helm | Empaqueter des applications Kubernetes |
| Manifests YAML | Décrire l'état désiré Kubernetes |

Principe commun : l'état désiré est dans Git, pas seulement dans la console du fournisseur.

## Terraform : squelette

```hcl
terraform {
  required_version = ">= 1.6.0"
}

provider "aws" {
  region = "eu-west-3"
}

resource "aws_s3_bucket" "docs" {
  bucket = "exemple-docs-calvin"
}
```

```bash
terraform init
terraform fmt
terraform validate
terraform plan
terraform apply
```

Le fichier d'état (`terraform.tfstate`) peut contenir des secrets. Stockez-le dans un backend distant protégé, jamais dans un dépôt public.

## Bonnes pratiques

- Versionnez manifests et modules IaC.
- Relisez le `plan` avant tout `apply`.
- Séparez les états par environnement.
- Épinglez les versions d'images et de providers.
- Limitez les droits du compte qui applique l'IaC.

## Pièges courants

- Modifier une ressource à la main puis s'étonner de la dérive.
- Utiliser `latest` dans un Deployment.
- Oublier les probes : Kubernetes envoie du trafic trop tôt.
- Committer un `tfstate` ou un kubeconfig.
- Donner `cluster-admin` à un pipeline qui n'en a pas besoin.

Kubernetes et l'IaC demandent un cluster ou un compte cloud pour être pratiqués. En local, `kind` ou `minikube` permettent d'apprendre sans toucher à la production.

[← Retour à l'index DevOps](./README.md)
