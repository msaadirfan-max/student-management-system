# Student Management System (MERN)

A full-stack **Student Management System** built with **MongoDB, Express, React, and Node.js**. It supports complete **CRUD operations** (Create, Read, Update, Delete) on student records, with a React frontend (Bootstrap 5, React Router v6, Formik + Yup) talking to an Express/Mongoose REST API backed by MongoDB.

## Members
- Mustafa Fawwaz (BSSE23036)
- Hafiz Muhammad Saad Irfan (BSSE23082)
- Suhaib Kashif (BSSE23108)

## Features
- View all students with detailed cards
- Add new students with form validation
- Edit existing student information
- Delete student records with confirmation feedback
- Real-time Bootstrap-styled alerts
- Responsive UI with Bootstrap 5
- Client-side routing with React Router v6
- REST API with Express and MongoDB persistence (replaces localStorage)

## Tech Stack
- **Frontend:** React 18 (Hooks), React Router DOM v6, Formik, Yup, Bootstrap 5
- **Backend:** Node.js, Express 5, Mongoose 8
- **Database:** MongoDB

## Folder Structure

```
student-management-system/
├── client/                        # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── common/
│   │   │   │   ├── Alert.js
│   │   │   │   └── Button.js
│   │   │   └── students/
│   │   │       ├── StudentCard.js
│   │   │       └── StudentForm.js
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── StudentList.js
│   │   │   ├── AddStudent.js
│   │   │   └── NotFound.js
│   │   ├── routes/
│   │   │   └── AppRoutes.js
│   │   ├── services/
│   │   │   └── studentService.js  # calls the Express API
│   │   ├── styles/
│   │   │   └── App.css
│   │   ├── App.js
│   │   ├── index.js
│   │   ├── index.css
│   │   └── setupTests.js
│   └── package.json
│
├── server/                        # Express + MongoDB backend
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── studentController.js
│   ├── models/
│   │   └── Student.js
│   ├── routes/
│   │   └── studentRoutes.js
│   ├── app.js
│   ├── .env.example
│   └── package.json
│
├── .gitignore
└── README.md
```

## Setup & Run

### 1. Backend
```bash
cd server
npm install
cp .env.example .env   # then set DB_URL to your MongoDB connection string
npm run dev             # starts on http://localhost:5000
```

### 2. Frontend
```bash
cd client
npm install
npm start                # starts on http://localhost:3000
```

The client's `package.json` includes a `proxy` pointing at `http://localhost:5000`, so requests to `/api/students` from the React dev server are automatically forwarded to the Express API — no extra configuration needed.

## API Reference

| Method | Endpoint               | Description              |
|--------|-------------------------|--------------------------|
| GET    | /api/students           | Get all students         |
| GET    | /api/students/:id       | Get a single student     |
| POST   | /api/students           | Create a new student     |
| PUT    | /api/students/:id       | Update a student         |
| DELETE | /api/students/:id       | Delete a student         |

Student fields: `name`, `rollNumber`, `class`, `email`, `phone`.

## Fixes Applied During Review

- Backend files (`db.js`, `Student.js`, `studentController.js`, `studentRoutes.js`) were flat in the upload but `require`d each other from `config/`, `models/`, `controllers/`, `routes/` paths — moved into the matching folders so the requires resolve.
- Removed deprecated `useNewUrlParser`/`useUnifiedTopology` Mongoose connect options (unsupported in Mongoose 8).
- Added `cors` middleware so the React dev server (port 3000) can call the API (port 5000) without being blocked.
- Backend default port changed from 3000 to 5000 to avoid colliding with the CRA dev server.
- `Student` model was missing `email`/`phone`, which the frontend's `StudentForm` already collected — added both fields, and updated `createStudent` to actually save them.
- Added a `GET /api/students/:id` route/controller so editing a single student doesn't require fetching the entire collection.
- Frontend had two conflicting route definitions (`App.js` inline routes vs. `AppRoutes.js`, using different paths) — consolidated into one `AppRoutes.js` as the single source of truth, imported by `App.js`.
- `App.js` passed a function to the `aria-current` attribute, which expects a string — removed it; React Router's `NavLink` already sets `aria-current="page"` on the active link automatically.
- `studentService.js` previously read/wrote `localStorage`; rewritten to call the real REST API via `fetch`, normalizing Mongo's `_id` to `id` so existing components needed no further changes.
- Removed the redundant, unused `storage.js` localStorage helper now that the API is the source of truth.
- `AddStudent.js` and `StudentList.js` updated for async API calls, and `parseInt(id)` was removed since MongoDB IDs are strings, not numbers.
- `index.js` used the React 17 `ReactDOM.render` API in a React 18 project — switched to `createRoot`.
- `styles.css` wasn't imported anywhere — renamed to `index.css` and imported in `index.js`; the duplicate Bootstrap import was kept in only one place (`App.js`).
- `StudentForm.js`'s `defaultProps` on a function component (deprecated in modern React) replaced with default parameter values.
