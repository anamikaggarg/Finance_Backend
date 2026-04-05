#  Finance Dashboard Backend

##  Overview

This project is a backend system for a Finance Dashboard that manages users, financial records, and provides summary analytics with role-based access control.

---

##  Tech Stack

* Node.js
* Express.js
* MongoDB (Mongoose)
* JWT Authentication

---

##  Project Structure

```
src/
│── server.js
config/
│── db.js
models/
│── User.js
│── Record.js
routes/
│── userRoutes.js
│── recordRoutes.js
│── dashboardRoutes.js
middleware/
│── auth.js
│── role.js
.env
```

---

##  Setup Instructions

### 1. Clone the repository

```
git clone <your-repo-link>
cd finance-backend
```

### 2. Install dependencies

```
npm install
```

### 3. Create `.env` file

```
PORT=1234
MONGO_URI=mongodb://127.0.0.1:27017/financeDB
JWT_SECRET=secret123
```

### 4. Run the server

```
npm start
```

---

##  Authentication

JWT-based authentication is used.
After login, include token in headers:

```
Authorization: <token>
```

## API Endpoints

### 🔹 User APIs

#### Register User

POST `/api/users/register`

```
{
  "name": "Anamika",
  "email": "anamika@gmail.com",
  "password": "123456",
  "role": "admin"
}
```

#### Login User

POST `/api/users/login`

---

### 🔹 Record APIs

#### Create Record (Admin only)

POST `/api/records`

#### Get Records (Analyst/Admin)

GET `/api/records`

#### Update Record (Admin)

PUT `/api/records/:id`

#### Delete Record (Admin)

DELETE `/api/records/:id`

---

### 🔹 Dashboard APIs

#### Get Summary

GET `/api/dashboard/summary`

Response:

```
{
  "totalIncome": number,
  "totalExpense": number,
  "balance": number
}
```

---

## 🛡 Access Control

Role-based access control is implemented using middleware:

* `auth.js` → verifies JWT
* `role.js` → restricts actions based on roles

---

##  Error Handling

* Proper status codes used (400, 401, 403)
* Validation for invalid inputs
* Token verification errors handled

---

##  Features

* User authentication (JWT)
* Role-based access control
* Financial records CRUD
* Dashboard summary analytics
* Secure API design

---

##  Testing

All APIs are tested using Postman.

---

##  Assumptions

* Authentication is JWT-based
* Local MongoDB is used
* No frontend included

---

##  Conclusion

This backend demonstrates clean architecture, proper role-based access, and efficient handling of financial data for a dashboard system.

---
