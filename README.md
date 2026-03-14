# LMS MERN Project

This repository contains a **Learning Management System (LMS)** built with a **MERN stack** (MongoDB, Express, React, Node.js).

## 🚀 Features
- Role-based authentication (Student, Instructor, Admin)
- JWT auth + password hashing (bcrypt)
- Course creation, editing, deletion
- Lesson upload (per course)
- Enrollment system for students
- Student dashboard, Instructor dashboard, Admin dashboard
- RESTful APIs and React frontend

---

## 📁 Project Structure

- `backend/` - Express API server
  - `models/` - Mongoose models
  - `controllers/` - Business logic
  - `routes/` - API endpoints
  - `middleware/` - Auth and role checks
  - `config/` - DB connection
  - `server.js` - App entry point

- `frontend/` - React app (Create React App)
  - `src/components/` - Shared components
  - `src/pages/` - Page views (Home, Courses, Dashboard, etc.)
  - `src/services/` - API request logic (Axios)
  - `src/context/` - Auth state management

---

## ✅ Setup (Local)

### 1) Backend

1. Copy `.env.example` to `.env` inside `backend/`.
2. Update the values (MongoDB URI, JWT secret, port):
   ```env
   MONGODB_URI=mongodb://127.0.0.1:27017/lms
   JWT_SECRET=your_secret_here
   PORT=5000
   ```
3. Install dependencies:
   ```bash
   cd backend
   npm install
   ```
4. (Optional) Create an admin user (recommended for testing admin features):
   ```bash
   npm run seed-admin
   ```
   - By default this uses `admin@example.com` / `Admin@123`.
   - You can override with environment variables `ADMIN_EMAIL` and `ADMIN_PASSWORD`.
5. Start the server:
   ```bash
   npm run dev
   ```

### 2) Frontend

1. Copy `.env.example` to `.env` inside `frontend/`.
2. Install dependencies:
   ```bash
   cd frontend
   npm install
   ```
3. Start the React dev server:
   ```bash
   npm start
   ```

---

## 🧩 API Endpoints

### Authentication
- `POST /api/auth/register` (body: `{ name, email, password, role }`)
- `POST /api/auth/login` (body: `{ email, password }`)

### Courses
- `GET /api/courses`
- `GET /api/courses/:id`
- `POST /api/courses` (instructor/admin)
- `PUT /api/courses/:id` (instructor/admin, owns course)
- `DELETE /api/courses/:id` (instructor/admin, owns course)
- `POST /api/courses/:id/lessons` (instructor/admin, owns course)

### Users (Admin)
- `GET /api/users`
- `DELETE /api/users/:id`

### Enrollment (Students)
- `POST /api/enroll` (body: `{ courseId }`)
- `GET /api/enroll/my-courses`

---

## 📝 Notes / Next Steps
- Admin role must be created via the database (e.g., change a user role to `admin`).
- Add pagination, search, and file uploads for lessons.
- Add frontend validation and better error handling.

---

## 📸 Screenshots
You can capture and add screenshots of major modules (login, dashboards, course listings) here for submission.
