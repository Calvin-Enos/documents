# JavaScript et TypeScript

JavaScript s'exécute dans le navigateur et sur le serveur (Node.js). TypeScript ajoute un système de types au-dessus de JavaScript, utile dès qu'un projet grandit.

## Exécuter du JavaScript

```bash
node --version
npm --version
node -e "console.log('bonjour')"
```

Fichier `bonjour.js` :

```javascript
const nom = "Ada";
console.log(`Bonjour, ${nom}`);
```

```bash
node bonjour.js
```

## Variables, types et fonctions

```javascript
const titre = "Documentation";
let compteur = 0;
compteur += 1;

function saluer(nom) {
  return `Bonjour, ${nom}`;
}

const saluerCourt = (nom) => `Salut, ${nom}`;
```

Préférez `const` par défaut, et `let` seulement si la variable doit changer. Évitez `var`.

| Valeur | Type |
| --- | --- |
| `"texte"` | `string` |
| `42` | `number` |
| `true` | `boolean` |
| `null` | `object` (particularité historique) |
| `undefined` | `undefined` |
| `[1, 2]` | `object` (tableau) |
| `{ a: 1 }` | `object` |

## Tableaux et objets

```javascript
const guides = ["linux", "git", "docker"];
const majuscules = guides.map((g) => g.toUpperCase());
const courts = guides.filter((g) => g.length <= 3);

const domaine = { nom: "linux", guides: 4 };
console.log(domaine.nom);
console.log(Object.keys(domaine));
```

## Asynchrone

```javascript
async function charger(url) {
  const reponse = await fetch(url);
  if (!reponse.ok) {
    throw new Error(`HTTP ${reponse.status}`);
  }
  return reponse.json();
}

charger("https://api.example.com/articles")
  .then((data) => console.log(data))
  .catch((err) => console.error(err));
```

## Modules

```javascript
// maths.js
export function addition(a, b) {
  return a + b;
}

// app.js
import { addition } from "./maths.js";
console.log(addition(2, 3));
```

Dans `package.json` :

```json
{
  "name": "demo-js",
  "type": "module",
  "scripts": {
    "start": "node app.js"
  }
}
```

## TypeScript : pourquoi et comment

```bash
npm install --save-dev typescript
npx tsc --init
npx tsc
```

```typescript
type Guide = {
  titre: string;
  domaine: string;
  publie: boolean;
};

function afficher(guide: Guide): string {
  return `${guide.domaine} — ${guide.titre}`;
}

const exemple: Guide = {
  titre: "Commandes essentielles",
  domaine: "linux",
  publie: true,
};

console.log(afficher(exemple));
```

| Concept | Intérêt |
| --- | --- |
| `type` / `interface` | Décrire la forme des données |
| Annotations | Détecter des erreurs avant l'exécution |
| `strict` | Refuser beaucoup d'implicites dangereux |
| Compilation `tsc` | Produire du JavaScript exécutable |

## npm au quotidien

```bash
npm init -y
npm install express
npm install --save-dev typescript
npm run start
npm outdated
```

## Bonnes pratiques

- Activez le mode strict TypeScript (`"strict": true`).
- Gérez les promesses : `await` ou `.catch()`.
- Validez les données reçues d'une API, même en TypeScript.
- Gardez `package-lock.json` versionné pour des installs reproductibles.
- N'utilisez pas `==` : préférez `===`.

## Pièges courants

- `this` change selon la façon d'appeler une fonction classique.
- Une `async` function retourne toujours une promesse.
- Oublier de vérifier `reponse.ok` après `fetch`.
- Mélanger CommonJS (`require`) et ESM (`import`) sans configuration claire.
- Croire que TypeScript vérifie les types à l'exécution : la validation runtime reste nécessaire.

## Voir aussi

- [Applications web, bibliothèques UI et composants](../outils/applications-web-et-extensions.md)

[← Retour à l'index Développement](./README.md)
