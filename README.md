# API Port de Plaisance Russell

API REST développée avec **Node.js / Express.js** et **MongoDB** pour gérer les catways, les réservations et les utilisateurs du port de plaisance Russell.

## URL de base

### En local

```text
http://localhost:3000
```

### En production

```text
https://VOTRE-APPLICATION.onrender.com
```

Remplacer cette URL par l'adresse réelle après le déploiement.

---

# Authentification

L'accès aux fonctionnalités privées nécessite une authentification.

## Se connecter

**Endpoint**

```http
POST /login
```

La connexion utilise les identifiants d'un utilisateur enregistré dans la base de données.

Exemple :

```json
{
  "email": "admin@russell.com",
  "password": "password"
}
```

Une fois authentifié, l'utilisateur peut accéder aux fonctionnalités protégées de l'application.

## Se déconnecter

```http
GET /logout
```

Cette route permet de fermer la session de l'utilisateur connecté.

---

# Catways

Un catway est identifié par son numéro `catwayNumber`.

Un catway possède la structure suivante :

```json
{
  "catwayNumber": 1,
  "catwayType": "long",
  "catwayState": "Bon état"
}
```

`catwayType` accepte deux valeurs :

```text
long
short
```

## Lister les catways

```http
GET /catways
```

Retourne l'ensemble des catways.

## Obtenir un catway

```http
GET /catways/:id
```

`:id` représente le numéro du catway.

Exemple :

```http
GET /catways/1
```

## Créer un catway

```http
POST /catways
```

Exemple de body :

```json
{
  "catwayNumber": 15,
  "catwayType": "long",
  "catwayState": "Bon état"
}
```

## Modifier l'état d'un catway

```http
PUT /catways/:id
```

Le numéro et le type du catway ne doivent pas être modifiés.

Exemple :

```http
PUT /catways/15
```

Body :

```json
{
  "catwayState": "Maintenance nécessaire"
}
```

## Supprimer un catway

```http
DELETE /catways/:id
```

Exemple :

```http
DELETE /catways/15
```

---

# Réservations

Une réservation contient notamment :

```json
{
  "catwayNumber": 1,
  "clientName": "John Doe",
  "boatName": "Black Pearl",
  "startDate": "2026-08-20",
  "endDate": "2026-08-25"
}
```

Les réservations sont considérées comme des sous-ressources des catways.

## Lister les réservations d'un catway

```http
GET /catways/:id/reservations
```

Exemple :

```http
GET /catways/1/reservations
```

## Obtenir une réservation

```http
GET /catway/:id/reservations/:idReservation
```

Exemple :

```http
GET /catway/1/reservations/123
```

## Créer une réservation

```http
POST /catways/:id/reservations
```

Exemple :

```http
POST /catways/1/reservations
```

Body :

```json
{
  "catwayNumber": 1,
  "clientName": "John Doe",
  "boatName": "Black Pearl",
  "startDate": "2026-08-20",
  "endDate": "2026-08-25"
}
```

## Modifier une réservation

```http
PUT /catways/:id/reservations
```

## Supprimer une réservation

```http
DELETE /catway/:id/reservations/:idReservation
```

Exemple :

```http
DELETE /catway/1/reservations/123
```

---

# Utilisateurs

Un utilisateur possède :

```json
{
  "username": "admin",
  "email": "admin@russell.com",
  "password": "password"
}
```

## Lister les utilisateurs

```http
GET /users/
```

## Obtenir un utilisateur

```http
GET /users/:email
```

Exemple :

```http
GET /users/admin@russell.com
```

## Créer un utilisateur

```http
POST /users/
```

Body :

```json
{
  "username": "admin",
  "email": "admin@russell.com",
  "password": "password"
}
```

## Modifier un utilisateur

```http
PUT /users/:email
```

## Supprimer un utilisateur

```http
DELETE /users/:email
```

---

# Récapitulatif

| Méthode | Endpoint                                  | Description               |
| ------- | ----------------------------------------- | ------------------------- |
| POST    | `/login`                                  | Connexion                 |
| GET     | `/logout`                                 | Déconnexion               |
| GET     | `/catways`                                | Lister les catways        |
| GET     | `/catways/:id`                            | Obtenir un catway         |
| POST    | `/catways`                                | Créer un catway           |
| PUT     | `/catways/:id`                            | Modifier un catway        |
| DELETE  | `/catways/:id`                            | Supprimer un catway       |
| GET     | `/catways/:id/reservations`               | Lister les réservations   |
| GET     | `/catway/:id/reservations/:idReservation` | Obtenir une réservation   |
| POST    | `/catways/:id/reservations`               | Créer une réservation     |
| PUT     | `/catways/:id/reservations`               | Modifier une réservation  |
| DELETE  | `/catway/:id/reservations/:idReservation` | Supprimer une réservation |
| GET     | `/users/`                                 | Lister les utilisateurs   |
| GET     | `/users/:email`                           | Obtenir un utilisateur    |
| POST    | `/users/`                                 | Créer un utilisateur      |
| PUT     | `/users/:email`                           | Modifier un utilisateur   |
| DELETE  | `/users/:email`                           | Supprimer un utilisateur  |

# Tester l'API

Pour tester une route publique ou une route après authentification, utiliser l'URL de base suivie de l'endpoint.

Exemple local :

```text
http://localhost:3000/catways
```

Exemple après déploiement :

```text
https://VOTRE-APPLICATION.onrender.com/catways
```

Pour les routes nécessitant une authentification, commencer par :

```http
POST /login
```

avec un compte utilisateur valide, puis effectuer les appels aux routes protégées avec la session authentifiée.
