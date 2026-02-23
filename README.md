# Scalable Web App – Task Management System

## Project Overview
This is a full-stack task management application built using React, Node.js, Express, and MongoDB.  
Users can register, login, and manage their tasks securely using JWT authentication.

## Features
- User Registration & Login
- JWT-based Authentication
- Protected Routes
- Create, Read, Delete Tasks
- Token-based API Authorization
- RESTful API Structure


## Tech Stack
### Frontend
- React (v19)
- Axios
- React Router DOM

### Backend
- Node.js
- Express.js
- MongoDB (Mongoose)
- JWT (JSON Web Token)
- bcryptjs

---

## How To Run The Project

### 1️⃣ Clone the repository

```
git clone <your-repo-link>
```

---

### 2️⃣ Start Backend

```
cd server
npm install
npm run dev
```

Server runs at:
```
http://localhost:5000
```

---

### 3️⃣ Start Frontend

Open new terminal:

```
cd client
npm install
npm start
```

Frontend runs at:
```
http://localhost:3000
```

---
Add .env file with:
   MONGO_URL=
   JWT_SECRET=

---
## Authentication Flow

- User registers or logs in
- Server generates JWT token
- Token stored in localStorage
- Axios interceptor attaches token automatically
- Protected APIs verify token using middleware

---

## Project Structure

```
scalable-web-app/
   client/
   server/
```
## Scalability Plan
- Separate frontend & backend deployment
- Use environment variables for config
- Use centralized error handling
- Implement refresh tokens
- Use cloud services like AWS/Vercel
  
