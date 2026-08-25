# Port de plaisance Russell — API Express + MongoDB

Projet complet correspondant au brief : API privée Express/MongoDB, authentification, CRUD catways/réservations/utilisateurs, interface EJS simple, dashboard et documentation Swagger.

## 1. Installation

```bash
npm install
```

Copiez `.env.example` vers `.env` puis adaptez la connexion MongoDB :

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/russel
SESSION_SECRET=une-cle-secrete-longue
ADMIN_USERNAME=admin
ADMIN_EMAIL=admin@russell.local
ADMIN_PASSWORD=ChangeMe123!
```

## 2. Import des fichiers JSON dans MongoDB Compass

Dans Compass :

1. Ouvrir la base `russel`.
2. Ouvrir la collection `catways`.
3. `ADD DATA` > `Import JSON or CSV file`.
4. Importer `catways.json`.
5. Faire la même chose dans `reservations` avec `reservations.json`.

Les noms de collections doivent être `catways` et `reservations`.

## 3. Créer le premier utilisateur

```bash
npm run create-admin
```

Les identifiants sont ceux définis dans `.env`.

## 4. Démarrer

```bash
npm start
```

Puis ouvrir :

- Accueil : http://localhost:3000/
- Dashboard : http://localhost:3000/dashboard
- Documentation : http://localhost:3000/api-docs

## 5. Routes REST

### Catways
- `GET /catways`
- `GET /catways/:id`
- `POST /catways`
- `PUT /catways/:id`
- `DELETE /catways/:id`

`id` = `catwayNumber`.

Seul `catwayState` est modifiable avec `PUT`.

### Réservations
- `GET /catways/:id/reservations`
- `GET /catways/:id/reservations/:idReservation`
- `POST /catways/:id/reservations`
- `PUT /catways/:id/reservations/:idReservation`
- `DELETE /catways/:id/reservations/:idReservation`

### Utilisateurs
- `GET /users`
- `GET /users/:email`
- `POST /users`
- `PUT /users/:email`
- `DELETE /users/:email`

### Authentification
- `POST /login`
- `GET /logout`

## 6. Contrôles implémentés

- email unique et valide ;
- mot de passe minimum 8 caractères ;
- mot de passe hashé avec bcrypt ;
- `catwayNumber` unique ;
- `catwayType` limité à `long` / `short` ;
- `catwayNumber` et `catwayType` non modifiables ;
- date de fin >= date de début ;
- contrôle simple de chevauchement lors de la création d'une réservation ;
- routes privées protégées par session ;
- le mot de passe n'est jamais retourné par l'API.

## 7. GitHub

```bash
git init
git add .
git commit -m "Initial Russell port API"
git branch -M main
git remote add origin https://github.com/VOTRE-COMPTE/russell-port-api.git
git push -u origin main
```

## 8. Déploiement

Vous pouvez déployer ce projet sur Render, Railway ou un VPS.

Pour MongoDB en production, utilisez MongoDB Atlas puis remplacez `MONGODB_URI` dans les variables d'environnement.
