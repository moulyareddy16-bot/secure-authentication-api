# 🔐 Secure Authentication API

A **secure backend authentication system** built using **Node.js, Express.js, MongoDB, JWT, and bcrypt**.
This project demonstrates how modern backend applications implement **authentication, authorization, and protected APIs**.

---

# 🚀 Features

* User Registration
* Secure Password Hashing using **bcrypt**
* User Login using **JWT Authentication**
* Protected Routes using **Authentication Middleware**
* Role-Based Access Control (**Admin / User**)
* Get User Profile API
* Update User Profile API
* Change Password API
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
git clone https://github.com/YOUR_USERNAME/secure-authentication-api.git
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
