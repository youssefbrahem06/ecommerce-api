# API E-commerce

Backend d'une plateforme e-commerce : gestion des produits et des utilisateurs.
Projet du module Développement Web (Backend), ING3, 2026-2027.

**Équipe :** Brahem Youssef, Toukebri Ayoub
**Technologies :** NestJS, MongoDB, Mongoose, Swagger, Postman

## Installation

Prérequis : Node.js 22 ou plus récent, et une base MongoDB (installée sur le PC ou créée sur MongoDB Atlas).

```bash
git clone <adresse-du-depot>
cd ecommerce-api
npm install --legacy-peer-deps
```

Copier `.env.example` sous le nom `.env`, puis adapter les valeurs :

| Variable | Rôle | Exemple |
| --- | --- | --- |
| `PORT` | Port de l'API | `3000` |
| `MONGODB_URI` | Adresse de la base | `mongodb://127.0.0.1:27017/ecommerce` |

Le fichier `.env` n'est pas envoyé sur GitHub.

## Lancement

```bash
npm run start:dev
```

- API : http://localhost:3000
- Documentation Swagger : http://localhost:3000/api

## Liste des API

| Méthode | Route | Rôle | Succès | Erreurs |
| --- | --- | --- | --- | --- |
| POST | `/users` | Créer un utilisateur | 201 | 400, 409 |
| GET | `/users/:id` | Consulter un utilisateur | 200 | 400, 404 |
| POST | `/products` | Créer un produit | 201 | 400 |
| GET | `/products` | Lister les produits | 200 | |
| GET | `/products/:id` | Consulter un produit | 200 | 400, 404 |
| PATCH | `/products/:id` | Modifier un produit | 200 | 400, 404 |
| DELETE | `/products/:id` | Supprimer un produit | 204 | 400, 404 |

- **400** : données ou identifiant invalides
- **404** : ressource introuvable
- **409** : email déjà utilisé

Exemple de corps pour `POST /users` :

```json
{ "name": "Amina Ben Salah", "email": "amina@example.com" }
```

Exemple de corps pour `POST /products` :

```json
{
  "name": "Clavier mécanique",
  "description": "Clavier AZERTY rétroéclairé",
  "price": 149.9,
  "stock": 25,
  "category": "Informatique"
}
```

## Base de données

| Collection | Champs |
| --- | --- |
| `users` | `name`, `email` (unique) |
| `products` | `name`, `description`, `price` (≥ 0), `stock` (entier ≥ 0), `category` |

Tous ces champs sont obligatoires. `createdAt` et `updatedAt` sont ajoutés automatiquement.

## Organisation du code

```text
src/
├── main.ts              démarrage, validation, Swagger
├── app.module.ts        configuration et connexion à MongoDB
├── users/               module utilisateurs
└── products/            module produits
    ├── dto/             format et règles des corps de requête
    ├── schemas/         schéma Mongoose
    ├── *.controller.ts  routes
    └── *.service.ts     logique métier
```

## Tests Postman

1. Lancer l'API.
2. Dans Postman, importer `postman/ecommerce-api.postman_collection.json`.
3. Lancer toute la collection dans l'ordre (**Run**). Elle contient 17 requêtes et couvre toutes les routes, y compris les cas d'erreur.
