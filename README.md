# DocMate - Doctor Appointment Booking Platform

DocMate is a modern, professional doctor appointment booking platform built with React and Vite. The platform allows patients to easily browse doctors by specialty, view detailed doctor profiles, and book appointments seamlessly.

## 🌟 Features

- **Browse Doctors**: View all available doctors with professional profiles
- **Filter by Specialty**: Find doctors by their medical specialty
- **Detailed Doctor Profiles**: View comprehensive information about each doctor including experience, qualifications, and fees
- **Appointment Booking**: Book appointments with available time slots
- **User Authentication**: Secure login and registration system
- **Profile Management**: Users can manage their personal information
- **My Appointments**: Track and manage all booked appointments
- **Responsive Design**: Fully responsive UI that works on all devices
- **Professional UI**: Clean, modern healthcare platform design

## 🛠️ Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: React Router DOM v6
- **State Management**: React Context API
- **Storage**: localStorage for data persistence

## 📁 Folder Structure

```
docmate/
├── public/
├── src/
│   ├── assets/
│   │   └── doctors/           # Doctor images
│   ├── components/
│   │   ├── CTA.jsx
│   │   ├── DoctorCard.jsx
│   │   ├── DoctorImageFallback.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProtectedRoute.jsx
│   │   └── SpecialityMenu.jsx
│   ├── context/
│   │   └── AppContext.jsx     # Global state management
│   ├── data/
│   │   └── doctors.js         # Doctor data
│   ├── pages/
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── DoctorDetails.jsx
│   │   ├── Doctors.jsx
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── MyAppointments.jsx
│   │   └── MyProfile.jsx
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd docmate
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to:
```
http://localhost:5173
```

### Build for Production

To create a production build:
```bash
npm run build
```

To preview the production build:
```bash
npm run preview
```

## 🎨 Design Features

- **Color Scheme**:
  - Primary: #5B6CFF (Blue)
  - Secondary: #14B8A6 (Teal)
  - Text Primary: #0F172A
  - Text Muted: #64748B
  - Card Border: #DBEAFE
  - Image Background: #EFF6FF

- **UI Components**:
  - Rounded cards with soft shadows
  - Smooth hover transitions
  - Professional medical placeholders for missing images
  - Responsive grid layouts
  - Clean navigation with active link indicators

## 📱 Pages

### Home
- Hero section with call-to-action
- Browse by specialty section
- Top doctors showcase
- CTA banner for user registration

### All Doctors
- Sidebar filter by specialty
- Grid view of all doctors
- Click to view doctor details

### Doctor Details
- Complete doctor profile
- Date and time slot selection
- Book appointment functionality

### My Profile
- View and edit personal information
- Secure profile management

### My Appointments
- View all booked appointments
- Cancel appointments
- Appointment history

### About & Contact
- Company information
- Contact details
- Career opportunities

## 🔐 Authentication

- Simple login/register system
- User data stored in localStorage
- Protected routes for authenticated users
- Persistent login sessions

## 🖼️ Image Handling

The project uses a professional fallback system for doctor images:
- Place doctor images in `src/assets/doctors/`
- Expected filenames: `doctor1.png` to `doctor12.png`, `hero-doctor.png`
- Automatic fallback to professional placeholder if images are missing
- No broken image icons displayed

## 🎯 Future Improvements

- **Backend Integration**: Node.js/Express with MongoDB
- **JWT Authentication**: Secure token-based authentication
- **Image Management**: Cloudinary integration for doctor images
- **Admin Panel**: Manage doctors, appointments, and users
- **Payment Integration**: Online payment for appointments
- **Email Notifications**: Appointment confirmations and reminders
- **Reviews & Ratings**: Patient feedback system
- **Search Functionality**: Advanced doctor search
- **Prescription Management**: Digital prescriptions
- **Lighthouse Optimization**: Performance improvements

## 📄 License

Copyright 2026 © DocMate - All Rights Reserved.

## 📧 Contact

- **Email**: support@docmate.com
- **Phone**: +91-98765-43210

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

Built with ❤️ for better healthcare access
