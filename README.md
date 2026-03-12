# 🔐 Secure Authentication API

![Node.js](https://img.shields.io/badge/Node.js-Backend-green)
![Express](https://img.shields.io/badge/Express.js-Framework-black)
![MongoDB](https://img.shields.io/badge/MongoDB-Database-green)
![JWT](https://img.shields.io/badge/Auth-JWT-blue)

A **secure backend authentication system** built using **Node.js, Express.js, MongoDB, JWT, and bcrypt**.
This project demonstrates how modern backend applications implement **authentication, authorization, and protected APIs**.

---

# 📌 Project Overview

This project provides a **complete authentication system** for backend applications.
It includes **secure password hashing, JWT-based authentication, protected routes, and role-based access control**.

The goal of this project is to demonstrate **best practices used in real-world backend systems**.

---

# 🚀 Features

* User Registration
* Secure Password Hashing using **bcrypt**
* User Login using **JWT Authentication**
* Protected Routes using **Authentication Middleware**
* Role-Based Access Control (**Admin / User**)
* Get User Profile API
* Update User Profile API
* Logout Endpoint
* Global Error Handling Middleware

---

# 🛠️ Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT (jsonwebtoken)
* bcrypt
* REST API

---

# 📁 Project Structure

```
secure-authentication-api
│
├── config
│   └── db.js
│
├── controllers
│   └── authController.js
│
├── middleware
│   ├── authMiddleware.js
│   └── roleMiddleware.js
│
├── models
│   └── User.js
│
├── routes
│   └── authRoutes.js
│
├── req.http
├── app.js
├── package.json
├── .gitignore
└── README.md
```

---

# ⚙️ Installation

Clone the repository:

```
git clone https://github.com/moulyareddy16-bot/secure-authentication-api.git
```

Navigate to the project directory:

```
cd secure-authentication-api
```

Install dependencies:

```
npm install
```

---

# 🔑 Environment Variables

Create a `.env` file in the root directory and add the following variables:

```
MONGO_URI=mongodb://localhost:27017/authDB
JWT_SECRET=your_secret_key
PORT=5000
```

---

# ▶️ Run the Project

Start the server:

```
node app.js
```

Server will run at:

```
http://localhost:5000
```

---

# 📡 API Endpoints

## Authentication Routes

| Method | Endpoint           | Description       |
| ------ | ------------------ | ----------------- |
| POST   | /api/auth/register | Register new user |
| POST   | /api/auth/login    | Login user        |
| POST   | /api/auth/logout   | Logout user       |

---

## User Routes

| Method | Endpoint                  | Description      |
| ------ | ------------------------- | ---------------- |
| GET    | /api/auth/profile         | Get user profile |
| PUT    | /api/auth/profile         | Update profile   |
| PUT    | /api/auth/change-password | Change password  |

---

## Admin Route

| Method | Endpoint        | Description      |
| ------ | --------------- | ---------------- |
| GET    | /api/auth/admin | Admin-only route |

---

# 📥 Example Login Request

**POST /api/auth/login**

Request Body

```
{
  "email": "user@example.com",
  "password": "password123"
}
```

Example Response

```
{
  "message": "Login successful",
  "token": "jwt_token_here"
}
```

---

# 🔐 Authentication

Protected routes require a **JWT token**.

Example request header:

```
Authorization: Bearer <your_token>
```

---

# 🧪 Testing APIs

You can test the APIs using:

* VS Code REST Client (`req.http`)
* Postman
* Thunder Client

---

# 📌 Future Improvements

* Email verification
* Refresh token implementation
* API rate limiting
* Swagger API documentation

---

# 👨‍💻 Author

Developed by **Moulya Reddy**
Backend Developer | BTech Student

---

# 📄 License

This project is licensed under the **MIT License**.
