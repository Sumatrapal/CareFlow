# CareFlow

CareFlow is a full-stack healthcare management platform for patients, doctors, and administrators.

## Main features

- Patient registration, login, profile access, doctor discovery, and appointment management
- Doctor login and appointment confirmation, rejection, completion, and cancellation
- Admin account management, system statistics, users, doctors, and appointment monitoring
- JWT authentication and role-based authorization
- MongoDB-backed users and appointments
- Scheduling overlap checks inside MongoDB transactions
- Responsive cream-and-burgundy React interface

## Technology

- Frontend: React, Vite, React Router, Axios, Tailwind CSS, Recharts, Lucide React
- Backend: Node.js, Express
- Database: MongoDB Atlas, Mongoose
- Authentication: JWT and bcrypt

## Project structure

```text
client/
  src/pages/
  src/layouts/
  src/components/
  src/api/
server/
  controllers/
  middleware/
  models/
  routes/
  scripts/
render.yaml
```

## Local setup

Requirements: Node.js 20+, npm, and MongoDB Atlas access.

```powershell
cd server
npm install
copy .env.example .env
npm start
```

In another terminal:

```powershell
cd client
npm install
copy .env.example .env
npm run dev
```

Open `http://localhost:5173`.

## Environment variables

Server:

- `PORT`: API port (default `5000`)
- `MONGODB_URI`: MongoDB Atlas connection string
- `JWT_SECRET`: long random signing secret
- `CLIENT_URL`: comma-separated frontend origins

Client:

- `VITE_API_URL`: public API base URL ending in `/api`

Never commit `.env` files or credentials.

## Authentication and roles

Public registration always creates a patient account. Doctor and administrator accounts must be created through an administrator or the protected setup script.

Create an administrator locally:

```powershell
cd server
node scripts/createAdmin.js
```

## API overview

- `POST /api/auth/register`: public patient registration
- `POST /api/auth/login`: login for any account role
- `GET/PATCH /api/protected/me`: patient profile
- `GET /api/doctors`: searchable/paginated doctors
- `GET /api/doctors/:id`: doctor profile
- `PATCH /api/doctors/profile`: doctor profile update
- `POST /api/appointments`: patient booking
- `GET /api/appointments/my`: patient appointments
- `GET /api/appointments/doctor`: doctor appointments
- `GET /api/appointments/:id`: appointment details
- `PATCH /api/appointments/:id/status`: appointment status transition
- `POST /api/doctors`: admin-created doctor account
- `GET /api/admin/stats`: administrator statistics
- `GET /api/admin/users`: administrator users
- `GET /api/admin/appointments`: administrator appointments

All protected routes require `Authorization: Bearer <JWT>`.

## Production

The repository includes `render.yaml` for Render and `client/vercel.json` for Vercel SPA routing.

Set `MONGODB_URI`, `JWT_SECRET`, and `CLIENT_URL` on the backend provider. Set `VITE_API_URL` on the frontend provider.

## Validation status

- Frontend production build: passing
- Frontend ESLint: passing
- Backend JavaScript syntax: passing
- MongoDB Atlas runtime connection: passing after configuring Node to use the Windows DNS resolver
- Database integration suite: passing for patient/doctor/admin login, doctor 403 behavior, doctor discovery, booking, concurrent overlap protection, status transitions, cancellation, and admin APIs
- Local frontend health: passing
- Live deployment: pending provider account authorization

Frontend deployment:

- Vercel production: https://client-seven-eta-it3jwbp7bh.vercel.app

Backend deployment:

- Render target: configure `server` as a Node Web Service; use `npm start`
- Legacy Vercel backend: https://careflow-api-bice.vercel.app (kept until Render verification)

GitHub is the source for both Vercel projects. Production environment variables are stored in Vercel, not in the repository.

## Known limitations

- External deployment requires provider account authorization and credentials.
- Password reset is not implemented.
- Medical records remain outside the current operational scope.
