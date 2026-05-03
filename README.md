<<<<<<< HEAD
# Multi-client Service Platform

Workspace split into:

- `frontend/` for client application
- `backend/` for Node.js + Express + MongoDB API
=======
# Frontend - Multi-client Service Platform

Week 1 frontend for testing backend authentication APIs using React + Vite.

## Tech Stack

- React (Vite)
- React Router DOM
- Axios

## Folder Structure

```text
src/
	components/
		AuthLayout.jsx
		ProtectedRoute.jsx
	pages/
		HomePage.jsx
		LoginPage.jsx
		RegisterPage.jsx
	services/
		api.js
		authService.js
	App.jsx
	index.css
	main.jsx
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Create environment file:

```bash
cp .env.example .env
```

If you are on PowerShell:

```powershell
Copy-Item .env.example .env
```

3. Start the app:

```bash
npm run dev
```

## Backend API Requirement

The backend should be running on `http://localhost:5000`.

Configured endpoints:

- `POST /api/auth/register`
- `POST /api/auth/login`

## Auth Flow

- Register page validates required fields, email format, and password length.
- On successful register, success message is shown and user is redirected to login.
- Login page validates form and calls backend login API.
- On successful login, JWT token is stored in `localStorage` and user is redirected to home.
- Home page is protected using route guard and shows a logged-in message.

## Validation

- Required field validation
- Basic email format validation
- Password minimum length (6)

## Scripts

- `npm run dev` - Run dev server
- `npm run build` - Build production bundle
- `npm run lint` - Lint code
>>>>>>> 9b6117f337dfe90c096e72a9b82f86983719a70e
