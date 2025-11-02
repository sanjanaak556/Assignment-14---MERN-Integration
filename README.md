# DigiSolutions CRM - Backend

The backend of **DigiSolutions CRM** is a secure and scalable **Node.js + Express** API connected to **MongoDB**.  
It supports **role-based access** for Admins, Employees, and Customers, and provides endpoints for **user authentication**, **customer management**, and **case tracking** for digital gadget complaints.

---

## 💡 Project Overview

This backend serves as the **core API** for the DigiSolutions CRM web application.  
It is responsible for:
- Managing user accounts (Admin, Employee, Customer)
- Authenticating users with JWT
- Performing CRUD operations on customers and digital gadget complaint cases
- Enforcing role-based authorization
- Handling data persistence through MongoDB

---

## ✨ Key Features

### 🔐 Authentication & Authorization
- Secure **JWT-based login** and registration system
- Passwords are hashed using **bcrypt.js**
- Middleware verifies tokens before granting access
- Different access levels for:
  - **Admin** → Full control (Users, Customers, Cases)
  - **Employee** → Manage customers and assigned cases
  - **Customer** → Submit and view their own cases

### 👥 Customer Management
- Admin and employees can **create, read, update, and delete** customer profiles
- Customers cannot modify or view other users’ details
- Duplicate email or username detection before creation

### 💼 Case (Complaint) Management
- Customers can file **digital gadget complaints**
- Employees or admins can update the **status** of those cases (e.g., Pending, Resolved)
- Admins can view or delete any case

### 🧰 Error Handling
- Centralized error responses with proper HTTP status codes (400, 403, 404, 500)
- Clear messages for validation errors, access denials, and server issues

---

## 🔧 Technologies Used
- **Node.js** – Backend runtime
- **Express.js** – API framework
- **MongoDB & Mongoose** – Database and ODM
- **JWT (jsonwebtoken)** – Authentication tokens
- **bcryptjs** – Password hashing
- **dotenv** – Environment variable management
- **CORS** – Cross-origin request handling

---

