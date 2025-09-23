# Issue Tracker App

A simple **Issue Tracking Application** built with **FastAPI (backend)**, **React (frontend)**, and **PostgreSQL (via Docker)**.
Supports **user authentication**, **CRUD operations on issues**, and **assignee management**.

---

## Features

* User registration & authentication with hashed passwords.
* JWT-based **access (15 min)** and **refresh (7 days)** tokens.
* CRUD operations for issues (Create, Read, Update, Delete).
* Assign issues to users (dropdown select from `/user/all`).
* Middleware to protect routes using JWT verification.
* Async DB operations with SQLAlchemy (Async).
* Fully dark-themed frontend with React + TailwindCSS.

---

# Backend

## Tech Stack

* **Backend:** FastAPI
* **Database:** PostgreSQL (Dockerized)
* **ORM:** SQLAlchemy (Async)
* **Password Hashing:** passlib (bcrypt)
* **Token Handling:** JWT

---

## Database Schema

### Users Table

| Column      | Type     | Notes            |
| ----------- | -------- | ---------------- |
| id          | Integer  | Primary Key      |
| username    | String   | Required         |
| email       | String   | Unique, Required |
| password    | String   | Hashed           |
| created\_at | DateTime | Auto timestamp   |

### Issues Table

| Column      | Type     | Notes                             |
| ----------- | -------- | --------------------------------- |
| id          | Integer  | Primary Key                       |
| title       | String   | Required                          |
| description | Text     | Optional                          |
| status      | Enum     | open / in-progress / closed       |
| priority    | Enum     | low / medium / high               |
| assignee    | Integer  | Foreign key → Users.id (nullable) |
| created\_at | DateTime | Auto timestamp                    |
| updated\_at | DateTime | Auto updated on change            |

---

## Installation

1. Clone the repository:

```bash
git clone git@github.com:shivendra-dev54/issue-tracker.git
cd issue-tracker/server
```

2. Create a virtual environment:

```bash
python -m venv venv_issues
source venv_issues/bin/activate   # Linux/macOS
venv_issues\Scripts\activate      # Windows
```

3. Install dependencies:

```bash
pip install -r requirements.txt
```

4. Create a `.env` file in `src/config`:

```env
DB_CONNECTION_STRING=postgresql+asyncpg://notes_user:notes_pass@localhost:5432/notes_db
SECRET_KEY=i_draw_the_blind_they_dont_understand_i_am_all_about_my_so_take_aim_and_fire_away_im_on_my_way
```

5. Create database:

```bash
docker compose up -d
```

6. Create database tables:

```bash
python -m src.db.create_tables
```

---

## Running the Server

```bash
uvicorn src.main:app --reload
```

* **API Docs:** [http://localhost:8000/docs](http://localhost:8000/docs)

---

## API Endpoints

### Server

| Endpoint                      | Method | Description           |
| ----------------------------- | ------ | --------------------- |
| `/api/v0/server/health_check` | GET    | Health check endpoint |

### User

| Endpoint               | Method | Description                  | Body                        |
| ---------------------- | ------ | ---------------------------- | --------------------------- |
| `/api/v0/user/sign_up` | POST   | Register a new user          | {username, email, password} |
| `/api/v0/user/sign_in` | POST   | Sign in and get tokens       | {email, password}           |
| `/api/v0/user/refresh` | PUT    | Refresh access token         | {}                          |
| `/api/v0/user/logout`  | POST   | Logout and invalidate tokens | {}                          |
| `/api/v0/user/all`     | GET    | Get all users                | {}                          |

### Issues

| Endpoint             | Method | Description        | Body                                                  |
| -------------------- | ------ | ------------------ | ----------------------------------------------------- |
| `/api/v0/issues`     | POST   | Create a new issue | {title, description, status, priority, assignee}      |
| `/api/v0/issues`     | GET    | Get all issues     | {}                                                    |
| `/api/v0/issues/:id` | GET    | Get issue by ID    | {}                                                    |
| `/api/v0/issues/:id` | PUT    | Update issue by ID | {title?, description?, status?, priority?, assignee?} |
| `/api/v0/issues/:id` | DELETE | Delete issue by ID | {}                                                    |

---

# Frontend

A **React + Vite** frontend for the Issue Tracker App.
Provides authentication, issue management UI, and integration with the FastAPI backend.

---

## Tech Stack

* **Frontend Framework:** React (Vite + Bun)
* **State Management:** Zustand
* **Styling:** TailwindCSS (dark theme)
* **Routing:** React Router
* **API Handling:** Custom request handler with auto-refresh support

---

## Pages

1. **Homepage (`App.tsx`)**

   * Landing page with navigation to Sign In / Sign Up.

2. **SignUpPage (`pages/SignUpPage.tsx`)**

   * Register a new user.
   * Redirects to Sign In on success.

3. **SignInPage (`pages/SignInPage.tsx`)**

   * Login form (email + password).
   * Stores user in Zustand store.

4. **IssuesPage (`pages/IssuesPage.tsx`)**

   * Displays all issues.
   * Create new issue (title, description, status, priority, assignee dropdown).
   * Navigate to IssueDetailPage for editing.

5. **IssueDetailPage (`pages/IssueDetailPage.tsx`)**

   * Shows single issue details.
   * Allows updating issue (title, description, status, priority, assignee).

---

## Setup

1. Navigate to the client directory:

```bash
cd client
```

2. Install dependencies:

```bash
bun install
```

3. Create a `.env` file:

```env
VITE_API_URL=http://localhost:8000/api/v0
```

4. Run development server:

```bash
bun run dev
```

---

## Notes

* Passwords are hashed with **bcrypt**.
* Protected routes require **Authorization: Bearer <token>**.
* Tokens are auto-refreshed by the request handler.
* Assignees are selectable from `/api/v0/user/all`.
* Fully **dark-themed UI** with TailwindCSS.
