# Multi-client Service Platform Backend (MERN Foundation)

This project sets up the backend foundation for a multi-client service platform using Node.js, Express, MongoDB (Mongoose), JWT authentication, and role-based users.

## Folder Structure

```text
src/
  config/
    db.js
  controllers/
    authController.js
    userController.js
  middleware/
    authMiddleware.js
  models/
    User.js
  routes/
    authRoutes.js
    userRoutes.js
  utils/
    generateToken.js
  app.js
  server.js
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create a `.env` file from `.env.example` and update values:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/multi_client_db
JWT_SECRET=change_this_secret
JWT_EXPIRES_IN=7d
CLIENT_ORIGIN=http://localhost:3000
```

3. Start development server:

```bash
npm run dev
```

## Seeding example users

To create example users (admin, merchant, and a regular user) run:

```bash
npm run seed
```

The script will print created credentials, for example:

- admin@example.com  /  Admin123!  (admin)
- merchant@example.com  /  Merchant123!  (merchant)
- user@example.com  /  User123!  (user)

To remove these seeded users run:

```bash
npm run seed:destroy
```

## APIs

### Auth

- `POST /api/auth/register`
- `POST /api/auth/login`

### Protected

- `GET /api/users/me` (requires Bearer token)

### Health

- `GET /api/health`

## Postman Testing

### Register

- Method: `POST`
- URL: `http://localhost:5000/api/auth/register`
- Body (JSON):

```json
{
  "name": "Test User",
  "email": "test@example.com",
  "password": "password123",
  "role": "user"
}
```

### Login

- Method: `POST`
- URL: `http://localhost:5000/api/auth/login`
- Body (JSON):

```json
{
  "email": "test@example.com",
  "password": "password123"
}
```

### Protected Route

- Method: `GET`
- URL: `http://localhost:5000/api/users/me`
- Header:
  - `Authorization: Bearer <token>`

## Notes

- Passwords are hashed with `bcryptjs` before being stored.
- JWT is generated on register/login.
- `protect` middleware validates JWT and attaches user to request.
