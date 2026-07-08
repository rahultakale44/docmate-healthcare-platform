# DocMate - Doctor Appointment Booking Platform

DocMate is a full-stack doctor appointment booking platform built using the MERN stack. It allows users to browse doctors, filter by speciality, book appointments, manage profiles, view appointment history, and access video consultation actions. The project also includes separate Doctor and Admin dashboard flows, making it closer to a real-world healthcare appointment system.

## Live Deployment

## Live - **https://docmatelive.vercel.app/**

## Project Overview

DocMate is designed as a professional healthcare appointment platform with clean UI, responsive layouts, doctor booking flow, authentication, dashboards, MongoDB database integration, and deployed backend APIs.

The project focuses on building a real-world MERN stack application suitable for internship, placement, and portfolio demonstration.

## Tech Stack

### Frontend

* React.js
* Vite
* Tailwind CSS
* React Router DOM
* Context API
* Axios
* LocalStorage for token/session handling

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication
* bcryptjs
* dotenv
* CORS
* Nodemon

### Deployment

* Backend: Render
* Database: MongoDB Atlas
* Frontend: Vercel

## Key Features

## User Side Features

### Home Page

* Professional healthcare landing page
* Hero section with gradient background
* Speciality browsing section
* Top doctors showcase
* Call-to-action section
* Responsive design for mobile, tablet, and desktop

### Doctor Listing Page

* Displays all available doctors
* Filter doctors by speciality
* Professional doctor cards
* Doctor image support with fallback handling
* Clickable cards for doctor details

### Doctor Details Page

* Detailed doctor profile
* Doctor name, speciality, degree, experience, fee, and description
* Date selection for appointment
* Time slot selection
* Appointment booking flow
* Redirects unauthenticated users to login

### Authentication

* User registration
* User login
* JWT token-based authentication
* Protected routes
* Token stored in localStorage
* Logout functionality

### User Profile

* View user profile
* Edit profile details
* Manage personal information
* Protected route access

### My Appointments

* View booked appointments
* Appointment date and time
* Doctor details
* Appointment fee
* Appointment status
* Cancel appointment option
* Video consultation button
* WhatsApp doctor contact button
* Payment button placeholder for future integration

## Doctor Dashboard Features

DocMate includes a dedicated doctor panel where doctors can manage their own dashboard.

### Doctor Login

Seeded doctors can log in using their assigned email and default password.

Example:

```bash
Email: doctor1@docmate.com
Password: doctor123
```

### Doctor Dashboard

* View total appointments
* View pending appointments
* View completed appointments
* View cancelled appointments
* View total earnings
* Latest appointments overview

### Doctor Appointments

* View appointments assigned to the logged-in doctor
* Complete appointment
* Cancel appointment
* Track appointment status

### Doctor Profile

* View doctor profile
* Update doctor details
* Update availability status
* Manage consultation information

## Admin Panel Features

DocMate includes a separate admin flow to manage the overall platform.

### Admin Login

Admin credentials are stored in environment variables.

Example:

```bash
ADMIN_EMAIL=admin@docmate.com
ADMIN_PASSWORD=admin123
```

### Admin Dashboard

* View platform overview
* Manage doctors
* View appointments
* View users/patients
* Monitor appointment activity

### Admin Purpose

Admin panel gives centralized control over the platform. Unlike doctor dashboard, which shows only one doctor’s data, admin can view/manage platform-level data.

## Appointment System

The appointment booking system supports:

* Doctor selection
* Date selection
* Time slot selection
* Appointment creation
* Appointment cancellation
* Appointment status tracking
* Doctor-specific appointment visibility
* User-specific appointment history

Appointment data is stored in MongoDB Atlas.

## Teleconsultation Features

DocMate includes basic teleconsultation-ready features:

### Video Consultation

* Appointment mode can be video consultation
* Join Video Call button added
* Google Meet style flow prepared for future real meeting link integration

### WhatsApp Doctor Contact

* Doctors have WhatsApp numbers stored in database
* User can click WhatsApp Doctor button
* Opens WhatsApp chat with a pre-filled consultation message

This makes the project more advanced than a basic appointment booking system.

## Payment Integration Status

Payment system is planned but not fully integrated yet.

Current status:

* Payment field added in appointment flow
* Payment status shown as pending
* Pay Online button placeholder added
* Razorpay integration can be added in the next phase

Future payment features:

* Razorpay order creation
* Online payment verification
* Payment success/failure status
* Appointment confirmation after payment
* Admin payment tracking
* Doctor earnings based on completed appointments

## Database

MongoDB Atlas is used as the cloud database.

Database name:

```bash
docmate
```

Collections:

```bash
users
doctors
appointments
```

### Doctors Seed Data

The database contains 12 seeded doctors:

1. Dr. Richard James - General Physician
2. Dr. Emily Larson - Gynecologist
3. Dr. Sarah Patel - Dermatologist
4. Dr. Andrew Williams - Gastroenterologist
5. Dr. Amelia Hill - Gastroenterologist
6. Dr. Ryan Martinez - Gynecologist
7. Dr. Priya Sharma - Pediatrician
8. Dr. Arjun Mehta - Neurologist
9. Dr. Kavya Nair - Dermatologist
10. Dr. Rohan Kapoor - General Physician
11. Dr. Meera Iyer - Pediatrician
12. Dr. Kabir Joshi - Neurologist

Each doctor contains:

* Name
* Email
* Password
* Speciality
* Degree
* Experience
* About
* Fee
* Image
* Availability
* WhatsApp number
* Earnings
* Address

## API Endpoints

Base URL:

```bash
https://docmate-healthcare-platform.onrender.com
```

## User Routes

```bash
POST /api/user/register
POST /api/user/login
GET  /api/user/profile
PUT  /api/user/profile
```

## Doctor Routes

```bash
GET  /api/doctors
GET  /api/doctors/:id
GET  /api/doctors/speciality/:speciality
```

## Appointment Routes

```bash
POST  /api/appointments/book
GET   /api/appointments/my
PATCH /api/appointments/cancel/:id
```

## Doctor Dashboard Routes

```bash
POST  /api/doctor/login
GET   /api/doctor/dashboard
GET   /api/doctor/appointments
GET   /api/doctor/profile
PUT   /api/doctor/profile
PATCH /api/doctor/availability
```

## Admin Routes

```bash
POST /api/admin/login
GET  /api/admin/dashboard
GET  /api/admin/users
GET  /api/admin/doctors
GET  /api/admin/appointments
```

## Environment Variables

Backend `.env` file:

```env
PORT=5000
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/docmate?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key
ADMIN_EMAIL=admin@docmate.com
ADMIN_PASSWORD=admin123
```

For frontend deployment on Vercel:

```env
VITE_BACKEND_URL=https://docmate-healthcare-platform.onrender.com
```

## Folder Structure

```bash
DocMate/
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   ├── userController.js
│   │   ├── doctorController.js
│   │   ├── appointmentController.js
│   │   └── adminController.js
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── doctorAuthMiddleware.js
│   │   └── adminMiddleware.js
│   │
│   ├── models/
│   │   ├── userModel.js
│   │   ├── doctorModel.js
│   │   └── appointmentModel.js
│   │
│   ├── routes/
│   │   ├── userRoutes.js
│   │   ├── doctorRoutes.js
│   │   ├── doctorAuthRoutes.js
│   │   ├── appointmentRoutes.js
│   │   └── adminRoutes.js
│   │
│   ├── seed/
│   │   └── seedDoctors.js
│   │
│   ├── utils/
│   │   ├── meetingService.js
│   │   └── whatsappService.js
│   │
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── src/
│   ├── api/
│   ├── assets/
│   │   └── doctors/
│   │
│   ├── components/
│   │   ├── admin/
│   │   ├── doctor/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── CTA.jsx
│   │   ├── DoctorCard.jsx
│   │   └── SpecialityMenu.jsx
│   │
│   ├── context/
│   │   └── AppContext.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Doctors.jsx
│   │   ├── DoctorDetails.jsx
│   │   ├── Login.jsx
│   │   ├── MyProfile.jsx
│   │   ├── MyAppointments.jsx
│   │   ├── About.jsx
│   │   └── Contact.jsx
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
│
├── public/
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## How to Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/rahultakale44/docmate-healthcare-platform.git
cd docmate-healthcare-platform
```

### 2. Install frontend dependencies

```bash
npm install
```

### 3. Install backend dependencies

```bash
cd backend
npm install
```

### 4. Create backend `.env`

Inside `backend/.env`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
ADMIN_EMAIL=admin@docmate.com
ADMIN_PASSWORD=admin123
```

### 5. Seed doctors

```bash
npm run seed
```

### 6. Start backend

```bash
npm start
```

Backend will run on:

```bash
http://localhost:5000
```

### 7. Start frontend

Open a new terminal from project root:

```bash
npm run dev
```

Frontend will run on:

```bash
http://localhost:5173
```

## Deployment Guide

## Backend Deployment on Render

Render settings:

```bash
Root Directory: backend
Build Command: npm install
Start Command: npm start
```

Environment variables:

```env
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_jwt_secret
ADMIN_EMAIL=admin@docmate.com
ADMIN_PASSWORD=admin123
```

Important:

* MongoDB Atlas Network Access should allow Render access.
* For demo deployment, `0.0.0.0/0` can be used.
* Start command should be `npm start`, not `npm run seed && npm start`.
* Seed should be run only once.

## Frontend Deployment on Vercel

Vercel settings:

```bash
Framework Preset: Vite
Root Directory: ./
Build Command: npm run build
Output Directory: dist
Install Command: npm install
```

Environment variable:

```env
VITE_BACKEND_URL=https://docmate-healthcare-platform.onrender.com
```

## Design System

### Colors

```css
Primary: #5B6CFF
Secondary: #14B8A6
Text Primary: #0F172A
Text Muted: #64748B
Card Border: #DBEAFE
Image Background: #EFF6FF
```

### UI Style

* Clean white background
* Medical blue and teal branding
* Rounded cards
* Soft shadows
* Professional doctor images
* Responsive layouts
* Minimal and modern navigation
* No cartoon avatars or random images

## Testing Checklist

### Backend

* [x] Backend server starts successfully
* [x] MongoDB Atlas connected
* [x] Doctors API returns data
* [x] User registration works
* [x] User login works
* [x] JWT authentication works
* [x] Appointment booking works
* [x] Appointment cancellation works
* [x] Doctor login works
* [x] Admin login works

### Frontend

* [x] Home page loads
* [x] Doctors page loads
* [x] Doctor images show properly
* [x] Filter by speciality works
* [x] Doctor details page works
* [x] Login/register works
* [x] Protected routes work
* [x] My appointments page works
* [x] Doctor dashboard works
* [x] Admin navigation exists
* [x] Responsive design works

### Deployment

* [x] MongoDB Atlas database created
* [x] Render backend deployed
* [x] Doctors seeded in Atlas
* [x] API returns doctors from live backend
* [ ] Vercel frontend deployed
* [ ] Frontend connected with live backend

## Future Enhancements

* Razorpay payment integration
* Real Google Meet API integration
* WhatsApp Business API notifications
* Email appointment confirmation
* Admin doctor approval system
* Prescription upload/download
* Patient medical history
* Doctor availability calendar
* Appointment reminders
* Ratings and reviews
* Search by doctor name
* Advanced analytics dashboard

## Security Notes

* `.env` file should never be committed to GitHub
* MongoDB credentials should be kept private
* JWT secret should be strong in production
* Doctor password field should not be returned in public API responses
* Admin routes should remain protected
* Payment keys should be stored only in environment variables

## Project Status

Current status:

```bash
Backend: Deployed on Render
Database: MongoDB Atlas connected
Doctors Data: Seeded successfully
Frontend: Ready for Vercel deployment
```

DocMate is a production-style MERN stack healthcare appointment booking platform with user, doctor, and admin flows. It is suitable for portfolio, internship, and placement demonstration.

## Author

Rahul Takale

GitHub:

```bash
https://github.com/rahultakale44
```

Project Repository:

```bash
https://github.com/rahultakale44/docmate-healthcare-platform
```

---

DocMate - Book trusted doctors, anytime.
