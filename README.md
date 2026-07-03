# Appointment Booking System (Frontend)

This is the frontend of a full-stack Appointment Booking System built with React.  
It provides a complete user and admin experience for booking, managing, and tracking appointments.

The system is designed to simulate a real-world service booking platform like salon booking, clinic appointments, or consultancy scheduling.

---

## 🔗 Project Overview

The application has two main parts:

### 👤 User Side
Users can:
- Register and login
- Browse available services
- View service details
- Book appointments
- View their appointment history
- Cancel appointments
- Download appointment slip (PDF)
- Manage profile information

### 🛠️ Admin Side
Admins can:
- Login to admin dashboard
- Manage categories (CRUD)
- Manage services (CRUD)
- View all appointments
- Approve, reject, or complete appointments
- Delete appointments

---

## ⚙️ How the Application Works

### 1. Authentication Flow
- Users and admins log in using JWT authentication.
- After login, a token is stored in `localStorage`.
- Protected routes ensure only authenticated users can access certain pages.
- Role-based routing redirects users to either User Dashboard or Admin Dashboard.

---

### 2. User Flow
1. User registers or logs in
2. Views available services by category
3. Selects a service
4. Books an appointment with date and time
5. Views all booked appointments in "My Appointments"
6. Can cancel or download appointment slip

---

### 3. Admin Flow
1. Admin logs in
2. Views dashboard with system statistics
3. Manages categories and services (create, update, delete)
4. Views all user appointments
5. Approves, rejects, or completes appointments

---

## 🧰 Tech Stack

- React.js (Vite)
- React Router DOM
- Axios (API calls)
- Tailwind CSS (Styling)
- React Hook Form (Form handling)
- React Toastify (Notifications)
- JWT Authentication (stored in localStorage)

---

## 📁 Project Structure
