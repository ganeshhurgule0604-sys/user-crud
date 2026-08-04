# User CRUD API (NestJS)

A simple NestJS REST API with **JWT Authentication** and **Request Logger Middleware**.

---

## Features

* User CRUD APIs
* JWT Login Authentication
* Protected routes using `AuthGuard('jwt')`
* Request logging middleware
* PostgreSQL + TypeORM
* Validation using `class-validator`

---

## Tech Stack

* NestJS
* TypeScript
* PostgreSQL
* TypeORM
* Passport JWT

---

## Installation

```bash
git clone https://github.com/ganeshhurgule0604-sys/user-crud.git
cd user-crud
npm install
```

---

## Run the application

```bash
npm run start:dev
```

Server runs on:

```
http://localhost:3000
```

---

## Authentication

### Login API

**POST** `/auth/login`

Request body:

```json
{
  "email": "test@example.com"
}
```

Response:

```json
{
  "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Use JWT Token

Add the token in the request header:

```
Authorization: Bearer <your_token>
```

Protected routes use:

```ts
@UseGuards(AuthGuard('jwt'))
```

---

## Logger Middleware

This project includes a custom middleware that logs every incoming request.

Example log:

```text
Incoming Request: GET /user
Response: GET /user - 200 - 12ms
```

Middleware file:

```
src/common/middleware/logger.middleware.ts
```

Registered globally in `AppModule`.

---

## API Endpoints

### User APIs

| Method | Endpoint  | Description    |
| ------ | --------- | -------------- |
| POST   | /user     | Create user    |
| GET    | /user     | Get all users  |
| GET    | /user/:id | Get user by id |
| PUT    | /user/:id | Update user    |

### Auth APIs

| Method | Endpoint    | Description |
| ------ | ----------- | ----------- |
| POST   | /auth/login | User login  |

---

## Environment Variables

Create a `.env` file:

```env
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=postgres
DB_NAME=user_crud

JWT_SECRET=welcometojungle
```

---

## Project Structure

```text
src/
├── auth/
├── user/
├── common/
│   └── middleware/
│       └── logger.middleware.ts
├── app.module.ts
└── main.ts
```

---

## Author

**Ganesh Hurgule**

GitHub: https://github.com/ganeshhurgule0604-sys
