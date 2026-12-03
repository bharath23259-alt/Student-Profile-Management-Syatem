
# Student Profile Management System

Backend API for student registration, JWT authentication, and student profile CRUD operations built with Node.js, Express, and MongoDB (Mongoose).

## Project Structure

- `App.js` — Express server setup, JSON body parsing, route mounting, and port `4001` listener
- `AuthMiddleware.js` — JWT `generateToken` and `verifyToken` middleware
- `Register.js` — Student registration endpoint (`POST /register`) with `bcryptjs` password hashing
- `Login.js` — Student login endpoint (`POST /login`) returning a JWT token
- `GetDetails.js` — Protected student profile CRUD routes (`GET`, `PUT`, `DELETE` under `/details`)
- `models/StudentModel.js` — Mongoose schema for student records
- `.env` — Environment variables (`PORT`, `MONGO_URI`, `JWT_SECRET`)

## Environment Variables

Create a `.env` file in the project root:

```env
PORT=4001
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key
```

## Installation & Run

```bash
npm install
node App.js
```

Server runs on `http://localhost:4001`.

## API Endpoints

- `GET /` — Home route check
- `POST /register` — Register a new student and receive a JWT token
- `POST /login` — Log in with email and password and receive a JWT token
- `GET /details` — Get logged-in student profile (requires `Authorization: Bearer <token>`)
- `PUT /details` — Update logged-in student profile (requires `Authorization: Bearer <token>`)
- `DELETE /details` — Delete logged-in student profile (requires `Authorization: Bearer <token>`)