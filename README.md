# BlogSpace — Minimal Editorial MERN Blog Application

A complete, full-stack MERN (MongoDB, Express, React, Node.js) blog application built from scratch. Featuring an editorial-inspired user interface, server-state management powered by TanStack Query, RESTful APIs, robust schema validation, and automated backend test coverage with Vitest and Supertest.

---

## Table of Contents
- [Project Overview](#project-overview)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Environment Variables](#environment-variables)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [API Documentation](#api-documentation)
- [Testing](#testing)

---

## Project Overview

**BlogSpace** is an editorial journal application designed for writers and readers. It offers clean blog CRUD operations, live search by title, category filtering, reading-time estimates, responsive typography, and confirmation modals for destructive actions.

The backend is built with Express and Mongoose, providing centralized error handling, request validation, and an automatic embedded in-memory database fallback in development mode if a local MongoDB server is not running.

---

## Key Features

### 1. Home Page & Feed
- **Hero Section**: Curated editorial greeting highlighting ideas and craft.
- **Search Bar**: Debounced real-time title search with clear action.
- **Category Filter**: Category pills (`All`, `Technology`, `Design`, `Engineering`, `Programming`, `Lifestyle`, `Tutorials`, `Career`, `Science`).
- **Story Cards**: Displays title, excerpt, category badge, author name, publication date, and dynamic read-time estimate.
- **Empty & Error States**: Contextual empty state prompts when no stories match or none exist.

### 2. Story Details Page
- **Full Article View**: Editorial article typography with lead paragraph and formatted multi-paragraph body.
- **Metadata**: Author avatar, name, publication date, update timestamp, category badge, and read-time.
- **Actions**: Direct navigation to edit story or trigger deletion.
- **Back Navigation**: Seamless return to feed.

### 3. Create Story Page
- **Comprehensive Form**: Title, author, category (with suggested autocomplete), short description, and full content.
- **Client & Server Validation**: Real-time validation with inline error messages and character counters.
- **Instant Redirection**: Redirects to the newly published story upon creation with TanStack Query cache invalidation.

### 4. Edit Story Page
- **Prepopulated Form**: Fetches existing story data and populates inputs.
- **Live Updating**: Updates story via `PUT /api/blogs/:id` and redirects to the refreshed story view.

### 5. Delete Confirmation Modal
- **Confirmation Dialog**: Prevents accidental deletion by requiring confirmation in a modal dialog before executing `DELETE /api/blogs/:id`.

---

## Technology Stack

### Frontend
- **React.js** (v18.3)
- **Vite** (v6)
- **React Router DOM** (v6.28)
- **TanStack Query** (`@tanstack/react-query` v5)
- **Axios** (v1.7)
- **CSS3**: Custom design system with CSS custom properties, responsive grid, and fluid typography.

### Backend
- **Node.js** (v20+)
- **Express.js** (v4.21)
- **MongoDB** & **Mongoose** (v8.9)
- **dotenv** (v16.4)
- **CORS** (v2.8)

### Testing & Quality
- **Vitest**: Test runner
- **Supertest**: HTTP assertion library for REST APIs
- **mongodb-memory-server**: In-memory database testing environment

---

## Project Structure

```
blog/
├── .gitignore
├── package.json               # Root convenience scripts
├── README.md                  # Documentation
│
├── backend/
│   ├── config/
│   │   └── db.js              # Mongoose connection & in-memory dev fallback
│   ├── controllers/
│   │   └── blogController.js  # CRUD controller functions
│   ├── middleware/
│   │   ├── errorHandler.js    # Centralized error handler
│   │   ├── validateBlog.js    # Request body validation
│   │   └── validateObjectId.js# MongoDB ObjectId parameter validation
│   ├── models/
│   │   └── Blog.js            # Mongoose Blog schema & index
│   ├── routes/
│   │   ├── blogRoutes.js      # /api/blogs routing
│   │   └── healthRoutes.js    # /api/health routing
│   ├── tests/
│   │   ├── blogApi.test.js    # 17 CRUD API integration tests
│   │   ├── healthApi.test.js  # 2 Health endpoint tests
│   │   └── setup.js           # In-memory Mongo test harness
│   ├── .env.example
│   ├── .env
│   ├── app.js                 # Express application configuration
│   ├── package.json
│   ├── server.js              # Server entry point (binds to 0.0.0.0:PORT)
│   └── vitest.config.js       # Vitest runner configuration
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── api/
    │   │   ├── axiosClient.js # Configured Axios instance with interceptors
    │   │   └── blogService.js # API service methods
    │   ├── components/
    │   │   ├── BlogCard.jsx
    │   │   ├── BlogForm.jsx
    │   │   ├── CategoryFilter.jsx
    │   │   ├── ConfirmationDialog.jsx
    │   │   ├── ErrorMessage.jsx
    │   │   ├── Loading.jsx
    │   │   ├── Navbar.jsx
    │   │   └── SearchBar.jsx
    │   ├── pages/
    │   │   ├── BlogDetails.jsx
    │   │   ├── CreateBlog.jsx
    │   │   ├── EditBlog.jsx
    │   │   ├── Home.jsx
    │   │   └── NotFound.jsx
    │   ├── App.css            # Component-specific styles
    │   ├── App.jsx            # Router and TanStack Query provider
    │   ├── index.css          # Design system & CSS variables
    │   └── main.jsx           # React DOM root
    ├── .env.example
    ├── .env
    ├── index.html             # HTML shell with Google Fonts
    ├── package.json
    └── vite.config.js         # Vite configuration with /api proxy
```

---

## Prerequisites

- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher
- **MongoDB**: Optional for local testing (an embedded in-memory MongoDB will automatically start if no local MongoDB instance is detected).

---

## Environment Variables

### Backend (`backend/.env`)

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/blogspace
NODE_ENV=development
FRONTEND_URL=http://localhost:5173
```

### Frontend (`frontend/.env`)

```env
# Leave blank in development to leverage the Vite dev server proxy to localhost:5000
VITE_API_URL=
```

---

## Installation

### 1. Install Dependencies

You can install all dependencies from the root directory:
```bash
npm run install:all
```

Or install them individually:
```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

---

## Running the Application

### Starting the Backend

From the project root:
```bash
npm run dev:backend
```
Or from the `backend/` directory:
```bash
cd backend
npm run dev
```

The Express API server starts on **http://0.0.0.0:5000**.

### Starting the Frontend

From the project root in a separate terminal:
```bash
npm run dev:frontend
```
Or from the `frontend/` directory:
```bash
cd frontend
npm run dev
```

The Vite dev server starts on **http://localhost:5173**. Requests to `/api/*` are automatically proxied to the backend on port 5000.

---

## API Documentation

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Description | Query / Body Params | Status Codes |
|---|---|---|---|---|
| `GET` | `/health` | Server health check | None | `200` |
| `GET` | `/blogs` | Retrieve all blog posts | `?search=<title>&category=<name>` | `200` |
| `GET` | `/blogs/:id` | Retrieve single blog post | `:id` (valid MongoDB ObjectId) | `200`, `400`, `404` |
| `POST` | `/blogs` | Create a new blog post | JSON body: `{ title, author, category, description, content }` | `201`, `400` |
| `PUT` | `/blogs/:id` | Update an existing blog | `:id`, JSON body: `{ title, author, category, description, content }` | `200`, `400`, `404` |
| `DELETE` | `/blogs/:id` | Delete a blog post | `:id` (valid MongoDB ObjectId) | `200`, `400`, `404` |

### Sample JSON Request Body (POST/PUT)
```json
{
  "title": "Architecting Resilient Web Services",
  "author": "Dr. Elena Vance",
  "category": "Engineering",
  "description": "An architectural breakdown of building self-healing web systems.",
  "content": "Building reliable distributed applications begins with understanding failure modes. When components fail, graceful degradation preserves core user experience."
}
```

---

## Docker Deployment

The application includes production-grade containerization with multi-stage builds, Nginx reverse proxying, and isolated networking.

### Services Architecture
1. **`blogspace-mongodb`**: Official `mongo:7.0` container connected to named volume `blogspace_mongo_data`. Port 27017 is kept internal to the Docker network for security.
2. **`blogspace-backend`**: Lightweight `node:20-alpine` production container running as unprivileged user `node`, communicating with MongoDB using service name `mongodb`.
3. **`blogspace-frontend`**: Multi-stage build (`node:20-alpine` -> `nginx:1.27-alpine`). Nginx serves the compiled React SPA on port 80 (mapped to host port `3001`) and reverse-proxies `/api/` requests internally to `http://backend:5001/api/`.

### Docker Commands

#### 1. Build and Start All Containers
```bash
docker compose up --build -d
```
Access the application at **http://localhost:3001** and backend health check at **http://localhost:5001/api/health**.

#### 2. Check Container Health & Status
```bash
docker compose ps
```

#### 3. View Real-time Container Logs
```bash
# All services
docker compose logs -f

# Specific service
docker compose logs -f backend
docker compose logs -f frontend
docker compose logs -f mongodb
```

#### 4. Stop All Containers
```bash
docker compose stop
```

#### 5. Stop and Remove Containers & Networks (Preserving Data Volume)
```bash
docker compose down
```

#### 6. Stop and Wipe Data Volume (Fresh Reset)
```bash
docker compose down -v
```

#### 7. Rebuild a Single Service
```bash
docker compose up -d --build backend
docker compose up -d --build frontend
```

#### 8. Inspect Running Containers
```bash
docker inspect --format='{{json .State.Health}}' blogspace-backend
docker inspect --format='{{json .State.Health}}' blogspace-frontend
docker inspect --format='{{json .State.Health}}' blogspace-mongodb
```

---

## Continuous Integration (GitHub Actions)

Continuous Integration is implemented via two dedicated GitHub Actions workflows:

1. **Frontend CI (`.github/workflows/frontend-ci.yml`)**:
   - Triggers on `push` and `pull_request` targeting `main` or `master` branches when frontend files change.
   - Sets up Node.js 20 with npm dependency caching (`cache-dependency-path: frontend/package-lock.json`).
   - Runs `npm ci` for clean reproducible installs.
   - Executes ESLint (`npm run lint`).
   - Executes unit/component tests with Vitest & React Testing Library (`npm test`).
   - Executes production build (`npm run build`) and verifies build output integrity.

2. **Backend CI (`.github/workflows/backend-ci.yml`)**:
   - Triggers on `push` and `pull_request` targeting `main` or `master` branches when backend files change.
   - Spins up an isolated MongoDB 7.0 service container with built-in health probes (`options: --health-cmd ...`).
   - Sets up Node.js 20 with npm dependency caching.
   - Runs `npm ci`.
   - Executes backend ESLint (`npm run lint`).
   - Executes all 19 integration tests with Vitest, Supertest, and an isolated MongoDB database (`npm test`).

### How to Verify CI Execution on GitHub Actions
1. Push your changes to GitHub or open a Pull Request against `main`/`master`:
   ```bash
   git add .
   git commit -m "feat: implement frontend and backend CI workflows"
   git push origin main
   ```
2. Navigate to your GitHub repository and click on the **Actions** tab.
3. You will see two active workflows: **Frontend CI** and **Backend CI**.
4. Click on either workflow run to view the step-by-step console logs (Lint, Test, Build).
5. A green checkmark (`✔`) indicates all assertions, linting rules, and build checks passed successfully.
6. In Pull Requests, GitHub will display status checks at the bottom; branch protection rules can enforce that both checks must pass before merging.

---

## Testing

Backend test suite uses **Vitest**, **Supertest**, and an isolated in-memory database instance to execute comprehensive integration tests without requiring an external database setup.

To run tests:
```bash
cd backend
npm test
```

### Test Coverage Summary:
- **Health API (2 tests)**: Verifies `/api/health` status, uptime response, and undefined route 404 handler.
- **Blog API (17 tests)**:
  - Create blog with valid payload (status `201`)
  - Validation failures for missing required fields (status `400`)
  - Validation failures for whitespace-only strings (status `400`)
  - Retrieve all blog posts sorted newest first (status `200`)
  - Search filtering by title (case-insensitive regex)
  - Category filtering
  - Empty search results handling
  - Retrieve single blog by ID (status `200`)
  - Non-existent ID handling (status `404`)
  - Invalid MongoDB ID parameter format handling (status `400`)
  - Update blog with valid payload (status `200`)
  - Update validation failure handling (status `400`)
  - Update non-existent blog handling (status `404`)
  - Update invalid ID format handling (status `400`)
  - Delete blog and confirmation message (status `200`)
  - Delete non-existent blog handling (status `404`)
  - Delete invalid ID format handling (status `400`)

---

## Building for Production

To create an optimized production build of the frontend:
```bash
cd frontend
npm run build
```
Build assets will be generated in `frontend/dist/`.
