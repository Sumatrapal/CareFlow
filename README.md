# CareFlow

CareFlow is a full-stack healthcare management platform for patients, doctors, and administrators.

**Live Demo:** https://careflow-one-gamma.vercel.app/  
**GitHub Repository:** https://github.com/Sumatrapal/CareFlow

## Main Features

- Patient registration, login, profile access, doctor discovery, and appointment management
- Doctor login and appointment confirmation, rejection, completion, and cancellation
- Admin account management, system statistics, users, doctors, and appointment monitoring
- JWT authentication and role-based authorization
- MongoDB-backed users and appointments
- Appointment scheduling and overlap checks
- Responsive cream-and-burgundy React interface

## Technology

- **Frontend:** React, Vite, React Router, Axios, Tailwind CSS, Recharts, Lucide React
- **Backend:** Node.js, Express
- **Database:** MongoDB Atlas, Mongoose
- **Authentication:** JWT and bcrypt

## Project Structure

```text
client/
  src/
    pages/
    layouts/
    components/
    api/

server/
  controllers/
  middleware/
  models/
  routes/
  scripts/

vercel.json
```

## Local Setup

Requirements: Node.js 20+, npm, and MongoDB Atlas access.

### 1. Start the backend

```powershell
cd server
npm install
copy .env.example .env
npm start
```

Configure the server environment variables in `server/.env`.

### 2. Start the frontend

Open another terminal:

```powershell
cd client
npm install
copy .env.example .env
npm run dev
```

Open `http://localhost:5173`.

## Environment Variables

### Server

- `PORT`: API port (default `5000`)
- `MONGODB_URI`: MongoDB Atlas connection string
- `JWT_SECRET`: Long, random signing secret
- `CLIENT_URL`: Comma-separated frontend origins

### Client

- `VITE_API_URL`: Optional local API base URL ending in `/api`. Production builds use the same-origin `/api` path.

Never commit `.env` files or credentials.

## Authentication and Roles

Public registration creates patient accounts.

Doctor and administrator accounts must be created through an administrator or the protected setup script.

Create an administrator locally:

```powershell
cd server
node scripts/createAdmin.js
```

## API Overview

- `POST /api/auth/register`: Public patient registration
- `POST /api/auth/login`: Login for any account role
- `GET/PATCH /api/protected/me`: Patient profile
- `GET /api/doctors`: Searchable and paginated doctors
- `GET /api/doctors/:id`: Doctor profile
- `PATCH /api/doctors/profile`: Doctor profile update
- `POST /api/appointments`: Patient appointment booking
- `GET /api/appointments/my`: Patient appointments
- `GET /api/appointments/doctor`: Doctor appointments
- `GET /api/appointments/:id`: Appointment details
- `PATCH /api/appointments/:id/status`: Appointment status transition
- `POST /api/doctors`: Admin-created doctor account
- `GET /api/admin/stats`: Administrator statistics
- `GET /api/admin/users`: Administrator users
- `GET /api/admin/appointments`: Administrator appointments

All protected routes require:

```http
Authorization: Bearer <JWT>
```

## Production Deployment

CareFlow is deployed using **Vercel Services**, with the frontend and backend configured in a single Vercel project.

**Live Application:** https://careflow-one-gamma.vercel.app/

The repository includes a root-level `vercel.json` for the Services configuration. The repository root should be used for this deployment.

Configure the following as server-side environment variables in Vercel:

- `MONGODB_URI`
- `JWT_SECRET`
- `CLIENT_URL`

The `CLIENT_URL` value must match the production application origin:

```text
https://careflow-one-gamma.vercel.app
```

The frontend communicates with the backend through the same-origin `/api` path. A production `VITE_API_URL` is not required.

## Validation Status

- Frontend production build: passing
- Frontend ESLint: passing
- Backend JavaScript syntax checks: passing
- Frontend route availability: checked through Vite preview
- MongoDB Atlas runtime connection: verified in a prior session
- Database integration tests: passed in a prior session; not rerun for the latest local changes
- MongoDB connection cache and retry behavior: tested with mocked Mongoose connection tests
- Health endpoint: tested with a mocked failing database connector
- Production frontend bundle: checked for same-origin `/api` configuration
- Vercel Services configuration: local JSON and route-mapping checks passed
- Live Vercel deployment: https://careflow-one-gamma.vercel.app/

## Known Limitations

- Production API functionality depends on correct Vercel environment configuration and MongoDB Atlas network access.
- Password reset is not implemented.
- Medical records remain outside the current operational scope.
- CareFlow is a demonstration project and should not be used to store real patient information.

## Author

**Sumatra Pal**

- GitHub: https://github.com/Sumatrapal
- Portfolio: https://portfolio-rho-six-8nh7yhde78.vercel.app/

---

CareFlow — Building a connected healthcare management experience.
