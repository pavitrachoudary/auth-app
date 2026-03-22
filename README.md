# 🚀 Mongo Auth Todo App

A full-stack backend project built using Node.js, Express, and MongoDB that supports user authentication and todo management with best practices like validation and password hashing.

---

## 🧠 Project Overview

This project demonstrates how to build a secure backend application where users can:

* Sign up with email, password, and name
* Log in securely using hashed passwords
* Create todos
* View their todos
* Mark todos as completed

---

## 🔥 Features Implemented

### ✅ Authentication

* User Signup
* User Login
* Password hashing using bcrypt
* Duplicate user prevention

---

### ✅ Validation

* Input validation using Zod
* Email format validation
* Password length validation
* Proper error responses

---

### ✅ Todo Management

* Create todo
* Get all todos for a user
* Mark todo as done
* Each todo linked to a specific user

---

### ✅ Database (MongoDB)

* Used MongoDB for persistent storage
* Created schemas using Mongoose
* Used ObjectId to link users and todos
* Automatic database & collection creation

---

### ✅ Error Handling

* Used try-catch blocks to prevent server crashes
* Sent proper error responses

---

## 🛠️ Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose
* bcrypt (for password hashing)
* Zod (for validation)

---

## 📂 Project Structure

mongo-auth-app/
│
├── index.js       → Main server and routes
├── db.js          → Database schemas and models
├── package.json
└── .gitignore

---

## ⚙️ How to Run Locally

1. Clone the repository:

   git clone (https://github.com/pavitrachoudary/mongo-auth-git)

2. Go to project folder:

   cd mongo-auth-app

3. Install dependencies:

   npm install

4. Start MongoDB:

   mongod

5. Run server:

   node index.js

6. Open Postman and test APIs

---

## 📡 API Endpoints

### 🔹 Signup

POST /signup

### 🔹 Login

POST /login

### 🔹 Create Todo

POST /todo

### 🔹 Get Todos

GET /todos?userId=...

### 🔹 Mark Todo as Done

PUT /todo/:id

---

## 🧪 Testing

* APIs tested using Postman
* Data verified using MongoDB Compass

---

## ⚠️ Limitations

* Authentication uses userId instead of token
* No JWT implementation yet
* Basic security (can be improved further)

---

## 🚀 Future Improvements

* Add JWT Authentication
* Add Auth Middleware
* Remove userId from client input
* Add frontend UI
* Add due date for todos

---

## 👨‍💻 Author

Pavitra Choudhary

---
