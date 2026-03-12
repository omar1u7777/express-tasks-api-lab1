# Express Tasks API

REST API och webbgränssnitt för uppgifter (tasks), byggt med Express och MariaDB.

## Installation

```bash
npm install
```

Skapa `.env` (se `.env.example`) och kör `sql/create-task-table.sql` i MariaDB.

## Kommandon

```bash
npm start       # Starta servern
npm run dev     # Starta med auto-restart
npm test        # Kör tester
```

Server körs på `http://localhost:3000`.

---

## Lab 1 — REST API

| Metod | Route | Beskrivning |
|-------|-------|-------------|
| GET | `/api/v1/tasks` | Hämta alla uppgifter |
| GET | `/api/v1/tasks/:id` | Hämta en uppgift |
| POST | `/api/v1/tasks` | Skapa uppgift |
| PATCH | `/api/v1/tasks/:id` | Uppdatera delvis |
| PUT | `/api/v1/tasks/:id` | Ersätt hela uppgiften |
| DELETE | `/api/v1/tasks/:id` | Radera uppgift |

## Lab 2 — Säkerhet

| Metod | Route | Skydd |
|-------|-------|-------|
| POST | `/api/v1/login` | — Returnerar JWT-token |
| GET | `/api/v1/protected` | API-nyckel (`x-api-key` header) |
| GET | `/api/v1/secret` | JWT (`Authorization: Bearer <token>`) |

## Lab 3 — Webbgränssnitt (EJS)

| Route | Beskrivning |
|-------|-------------|
| `/` | Startsida |
| `/friday` | Fredagssida |
| `/tasks` | Lista uppgifter |
| `/tasks/new` | Skapa uppgift (formulär) |
| `/tasks/:id/edit` | Redigera uppgift |


| Paket | Version | Syfte |
|-------|---------|-------|
| express | ^5.2.1 | Webb-ramverk |
| mysql2 | ^3.18.2 | MariaDB-driver |
| helmet | ^8.1.0 | HTTP-säkerhetsheaders (Lab 2) |
| bcryptjs | ^3.0.3 | Lösenordshashning (Lab 2) |
| jsonwebtoken | ^9.0.3 | JWT-autentisering (Lab 2) |
| ejs | ^5.0.1 | HTML-templatemotorn (Lab 3) |
| express-session | ^1.19.0 | Sessionshantering (Lab 3) |
| connect-flash | ^0.1.1 | Flash-meddelanden (Lab 3) |
| morgan | ^1.10.0 | HTTP-logger |

---

## Installation

```bash
npm install
```

Skapa en `.env`-fil (se `.env.example`):

```env
DB_HOST=localhost
DB_PORT=3307
DB_USER=root
DB_PASSWORD=Passw0rd
DB_SCHEMA=task_manager
PORT=3000
JWT_SECRET=my-jwt-secret
API_KEY=my-secret-api-key
SESSION_SECRET=my-session-secret
```

Skapa databastabellen:

```bash
# Kör i MariaDB:
source sql/create-task-table.sql
```

---

## Starta servern

```bash
npm start        # Produktion
npm run dev      # Utveckling (auto-restart med nodemon)
npm test         # Kör tester med kodtäckning (c8 + mocha)
```

Server startar på `http://localhost:3000`.

---

## Projektstruktur

```
lab1/
├── app.js                        # Startpunkt — ansluter DB och startar server
├── src/
│   ├── express.js                # Express-konfiguration & middleware
│   ├── route/
│   │   ├── index.js              # Registrerar alla rutter
│   │   ├── tasks.js              # Lab 1 — REST API-rutter
│   │   ├── auth.js               # Lab 2 — Auth-rutter
│   │   └── web.js                # Lab 3 — HTML-sidrutter
│   ├── controllers/
│   │   ├── taskController.js     # Lab 1 — CRUD-logik
│   │   ├── authController.js     # Lab 2 — Login/JWT-logik
│   │   └── webController.js      # Lab 3 — EJS-renderingslogik
│   ├── model/
│   │   └── TasksModel.js         # SQL-frågor mot databasen
│   ├── service/
│   │   └── DatabaseService.js    # Singleton databasanslutning
│   └── middleware/
│       ├── errorHandler.js       # Global felhanterare
│       ├── verifyAPIKey.js       # Lab 2 — API-nyckel-middleware
│       └── verifyJWT.js          # Lab 2 — JWT-middleware
├── views/                        # Lab 3 — EJS-mallar
│   ├── index.ejs
│   ├── friday.ejs
│   ├── partials/
│   └── tasks/
├── test/
│   └── integration/
│       └── tasks.test.js
└── sql/
    └── create-task-table.sql
```

---

## Lab 1 — REST API (Tasks)

Grund-API för CRUD-operationer på uppgifter.

### Endpoints

| Metod | Route | Beskrivning | Statuskod |
|-------|-------|-------------|-----------|
| GET | `/api/v1/tasks` | Hämta alla uppgifter | 200 |
| GET | `/api/v1/tasks/:id` | Hämta en uppgift | 200 / 404 |
| POST | `/api/v1/tasks` | Skapa ny uppgift | 201 / 400 |
| PATCH | `/api/v1/tasks/:id` | Uppdatera delvis | 200 / 404 |
| PUT | `/api/v1/tasks/:id` | Ersätt hela uppgiften | 200 / 404 |
| DELETE | `/api/v1/tasks/:id` | Radera uppgift | 204 / 404 |

### Exempel — Skapa uppgift

```http
POST /api/v1/tasks
Content-Type: application/json

{
  "title": "Läsa kapitel 5",
  "completed": false
}
```

Svar (201):
```json
{
  "id": 3,
  "title": "Läsa kapitel 5",
  "completed": false
}
```

---

## Lab 2 — Säkerhet (Helmet · API-nyckel · bcrypt · JWT)

Lägger till säkerhetslager ovanpå Lab 1.

- **Helmet** — sätter säkra HTTP-headers automatiskt
- **API-nyckel** — skyddar valda rutter med nyckel i header eller query
- **bcrypt** — hashar lösenord med 10 salt rounds
- **JWT** — stateless autentisering med Bearer-token

### Endpoints

| Metod | Route | Skydd | Beskrivning |
|-------|-------|-------|-------------|
| POST | `/api/v1/login` | — | Logga in, få JWT-token |
| GET | `/api/v1/protected` | API-nyckel | Skyddad med `x-api-key`-header |
| GET | `/api/v1/secret` | JWT | Skyddad med Bearer-token |

### Exempel — Logga in och få token

```http
POST /api/v1/login
Content-Type: application/json

{
  "username": "doe",
  "password": "doe"
}
```

Svar (200):
```json
{ "token": "eyJhbGciOiJIUzI1NiJ9..." }
```

### Anropa skyddad route med JWT

```http
GET /api/v1/secret
Authorization: Bearer eyJhbGciOiJIUzI1NiJ9...
```

### Anropa skyddad route med API-nyckel

```http
GET /api/v1/protected
x-api-key: my-secret-api-key
```

eller via URL:
```
GET /api/v1/protected?apikey=my-secret-api-key
```

---

## Lab 3 — EJS & Sessioner (Webbgränssnitt)

Lägger till ett HTML-baserat webbgränssnitt med formulär, flash-meddelanden och EJS-mallar.

### Sidor (HTML)

| Metod | Route | Beskrivning |
|-------|-------|-------------|
| GET | `/` | Startsida |
| GET | `/friday` | Fredagssida (stöder `?date=YYYY-MM-DD`) |
| GET | `/tasks` | Lista alla uppgifter |
| GET | `/tasks/new` | Formulär för att skapa uppgift |
| POST | `/tasks` | Spara ny uppgift → redirect |
| GET | `/tasks/:id` | Visa en uppgift |
| GET | `/tasks/:id/edit` | Redigeringsformulär |
| POST | `/tasks/:id/update` | Spara uppdatering → redirect |
| POST | `/tasks/:id/delete` | Radera → redirect |

> HTML-formulär stöder bara GET och POST. Därför används `/update` och `/delete` som suffix istället för PUT/DELETE.

---

## Tester

Integrationstester med **mocha**, **chai** och **supertest**. Kodtäckning med **c8**.

```bash
npm test
```

Testfiler finns i `test/integration/tasks.test.js`.

