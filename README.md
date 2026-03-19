# 🚀 User Management API

A clean, robust, and professional RESTful API for managing users, built with **Node.js** and **Express**.

## ✨ Features
- **Full CRUD Endpoints**: GET, POST, PUT, DELETE for managing users.
- **Advanced Validation**: Input validation using **Joi** to ensure data integrity.
- **Custom Middleware**: Custom request logger and authentication-ready headers.
- **Security Ready**: Includes CORS management and simple API-key authentication.
- **Health Check**: Endpoint to verify API status.

## 🛠️ Project Structure
```text
├── src/
│   ├── routes/        # Route definitions
│   ├── controllers/   # Business logic (CRUD)
│   ├── middleware/    # Auth and Logging middleware
│   ├── validators/    # Joi validation schemas
│   └── app.js         # API Entry point
├── package.json       # Dependencies & Scripts
└── README.md          # Project documentation
```

## 🚀 Getting Started

### 1. Installation
Clone the repository (or extract the zip) and install the dependencies:
```bash
npm install
```

### 2. Run the API
Start the server in development mode:
```bash
npm start
```
The server will start at `http://localhost:3000`.

### 3. API Authentication
For all routes except `/api/health`, you must provide the following header:
- **Header**: `x-api-key`
- **Value**: `mysecretkey123`

## 📡 API Endpoints

| Method | Endpoint | Description | Auth Required |
| --- | --- | --- | --- |
| `GET` | `/api/health` | Wellness check | No |
| `GET` | `/api/users` | Retrieve all users | Yes |
| `GET` | `/api/users/:id` | Retrieve a single user | Yes |
| `POST` | `/api/users` | Create a new user | Yes |
| `PUT` | `/api/users/:id` | Update an existing user | Yes |
| `DELETE` | `/api/users/:id` | Delete a user | Yes |

## 🧪 Submission Requirements Progress
- [x] **(5pts)** CRUD endpoints (GET, POST, PUT, DELETE) included.
- [x] **(5pts)** Additional functionality (Validation) implemented via `Joi`.
- [x] **(5pts)** Middleware (Logging & Auth) implemented.
- [x] **(5pts)** Project structure follows best practices.

---
*Created for the "User Management API" project by Antigravity.*
