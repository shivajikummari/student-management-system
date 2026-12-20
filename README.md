# Student Management System

A full-stack MERN application for maintaining student records. Staff can add, view, search, filter, edit and delete student information through a responsive dashboard.

## Features

- Dashboard with total, active, inactive and course statistics
- Create, view, edit and delete student records
- Search students by name, email or student ID
- Filter by course and enrollment status
- Server-side validation and consistent API errors
- MongoDB persistence through Mongoose
- Responsive interface with loading, empty and error states

## Technology

- React + Vite
- Node.js + Express
- MongoDB Atlas or local MongoDB
- Mongoose
- Axios
- Plain CSS

## Project structure

```text
student-management-system/
├── backend/
│   ├── config/db.js
│   ├── controllers/studentController.js
│   ├── middleware/errorHandler.js
│   ├── models/Student.js
│   ├── routes/studentRoutes.js
│   ├── .env.example
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── src/components/
│   ├── src/pages/
│   ├── src/services/api.js
│   ├── src/App.jsx
│   ├── src/main.jsx
│   ├── src/styles.css
│   ├── index.html
│   └── package.json
├── docs/CODE0-LOG.md
├── .gitignore
└── README.md
```

## Requirements

- Node.js 18 or later
- npm
- MongoDB Atlas account or a local MongoDB server

## Setup

### 1. Configure MongoDB

Create a MongoDB database and copy its connection string. In `backend`, copy `.env.example` to `.env` and set `MONGODB_URI`. Do not commit `.env` or share database credentials.

### 2. Start the backend

```bash
cd backend
npm install
cp .env.example .env
# Edit .env and add your MongoDB connection string
npm run dev
```

The API runs at `http://localhost:5000`. Health check: `GET http://localhost:5000/api/health`.

### 3. Start the frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## API reference

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/students` | List students; supports `search`, `course`, `status` query parameters |
| GET | `/students/:id` | Get one student |
| POST | `/students` | Create a student |
| PUT | `/students/:id` | Update a student |
| DELETE | `/students/:id` | Delete a student |
| GET | `/students/stats/summary` | Dashboard statistics |

Example student payload:

```json
{
  "studentId": "STU1001",
  "firstName": "Aarav",
  "lastName": "Reddy",
  "email": "aarav@example.com",
  "phone": "9876543210",
  "course": "Computer Science",
  "year": 3,
  "status": "Active"
}
```

## Validation rules

- Student ID and email must be unique.
- First name, last name, email, course and year are required.
- Email must have a valid format.
- Phone is optional; when supplied it must contain 10 digits.
- Year must be between 1 and 6.
- Status must be `Active` or `Inactive`.

## Testing checklist

1. Create a student with valid details.
2. Confirm the student appears in the list and dashboard totals update.
3. Search by name, email and student ID.
4. Filter by course and status.
5. Edit a student and confirm the updated details persist after refresh.
6. Delete a student and confirm it disappears.
7. Try submitting an empty form and a duplicate email/student ID.
8. Stop MongoDB or use an invalid connection string and confirm the backend reports a database error.
9. Try an unknown student ID and confirm the API returns a not-found response.

You can test endpoints with Postman or curl. The project includes a basic health endpoint for checking the backend.

## Screenshots / demo

Add screenshots of your running application here before submission. Suggested files: `docs/dashboard.png`, `docs/student-list.png`, and `docs/student-form.png`. You may also add a short screen-recording link.

## Code0 development experience

The assessment asks candidates to use Code0. Record only activities you actually completed with the extension in `docs/CODE0-LOG.md`. Include the prompt/task, what Code0 suggested, what you checked independently, and the result. Do not claim Code0 performed work unless you used it for that work.

## Known limitations

- This assessment version does not include authentication or role-based access.
- The API is intended for local assessment use; configure HTTPS, authentication, rate limiting and production secrets before public deployment.
- Pagination is not included; a production system with large datasets should add server-side pagination.

## GitHub submission checklist

- [ ] Add your own screenshots and optional demo link.
- [ ] Complete the Code0 activity log with genuine activities.
- [ ] Confirm `.env` is ignored and no credentials are committed.
- [ ] Run through the testing checklist.
- [ ] Push the project to a public GitHub repository.
