const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const Doctor = require('../models/doctorModel');

// Load env variables
dotenv.config();

// Connect to MongoDB
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected');
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

// Sample doctors data
const doctors = [
  {
    name: "Dr. Richard James",
    email: "doctor1@docmate.com",
    speciality: "General Physician",
    degree: "MBBS, MD",
    experience: "8 Years",
    about: "Dr. Richard James is an experienced general physician focused on preventive care, early diagnosis, and patient-friendly treatment plans.",
    fee: 50,
    image: "/doctors/doctor1.jpg",
    available: true,
    whatsappNumber: "+919876543210"
  },
  {
    name: "Dr. Emily Larson",
    email: "doctor2@docmate.com",
    speciality: "Gynecologist",
    degree: "MBBS, MS",
    experience: "10 Years",
    about: "Dr. Emily Larson specializes in women's health with a compassionate approach to gynecological care and wellness.",
    fee: 60,
    image: "/doctors/doctor2.jpg",
    available: true,
    whatsappNumber: "+919876543211"
  },
  {
    name: "Dr. Sarah Patel",
    email: "doctor3@docmate.com",
    speciality: "Dermatologist",
    degree: "MBBS, MD (Dermatology)",
    experience: "7 Years",
    about: "Dr. Sarah Patel is a skilled dermatologist offering treatments for skin, hair, and cosmetic concerns with evidence-based care.",
    fee: 55,
    image: "/doctors/doctor3.jpg",
    available: true,
    whatsappNumber: "+919876543212"
  },
  {
    name: "Dr. Andrew Williams",
    email: "doctor4@docmate.com",
    speciality: "Gastroenterologist",
    degree: "MBBS, DM (Gastroenterology)",
    experience: "12 Years",
    about: "Dr. Andrew Williams provides expert care in digestive health, focusing on diagnosis and treatment of GI disorders.",
    fee: 70,
    image: "/doctors/doctor4.jpg",
    available: true
  },
  {
    name: "Dr. Amelia Hill",
    email: "doctor5@docmate.com",
    speciality: "Gastroenterologist",
    degree: "MBBS, DM",
    experience: "9 Years",
    about: "Dr. Amelia Hill is dedicated to improving digestive wellness through personalized treatment and patient education.",
    fee: 65,
    image: "/doctors/doctor5.jpg",
    available: true
  },
  {
    name: "Dr. Ryan Martinez",
    email: "doctor6@docmate.com",
    speciality: "Gynecologist",
    degree: "MBBS, MS (OB/GYN)",
    experience: "11 Years",
    about: "Dr. Ryan Martinez offers comprehensive obstetric and gynecological services with a patient-centered approach.",
    fee: 60,
    image: "/doctors/doctor6.jpg",
    available: true
  },
  {
    name: "Dr. Priya Sharma",
    email: "doctor7@docmate.com",
    speciality: "Pediatrician",
    degree: "MBBS, MD (Pediatrics)",
    experience: "6 Years",
    about: "Dr. Priya Sharma is a caring pediatrician committed to children's health, growth, and development.",
    fee: 45,
    image: "/doctors/doctor7.jpg",
    available: true
  },
  {
    name: "Dr. Arjun Mehta",
    email: "doctor8@docmate.com",
    speciality: "Neurologist",
    degree: "MBBS, DM (Neurology)",
    experience: "15 Years",
    about: "Dr. Arjun Mehta specializes in neurological disorders, offering advanced diagnostics and treatment plans.",
    fee: 80,
    image: "/doctors/doctor8.jpg",
    available: true
  },
  {
    name: "Dr. Kavya Nair",
    email: "doctor9@docmate.com",
    speciality: "Dermatologist",
    degree: "MBBS, MD (Dermatology)",
    experience: "8 Years",
    about: "Dr. Kavya Nair provides comprehensive dermatological care for medical and cosmetic skin concerns.",
    fee: 55,
    image: "/doctors/doctor9.jpg",
    available: true
  },
  {
    name: "Dr. Rohan Kapoor",
    email: "doctor10@docmate.com",
    speciality: "General Physician",
    degree: "MBBS, MD",
    experience: "5 Years",
    about: "Dr. Rohan Kapoor delivers quality primary care with a focus on holistic wellness and preventive medicine.",
    fee: 40,
    image: "/doctors/doctor10.jpg",
    available: true
  },
  {
    name: "Dr. Meera Iyer",
    email: "doctor11@docmate.com",
    speciality: "Pediatrician",
    degree: "MBBS, MD (Pediatrics)",
    experience: "9 Years",
    about: "Dr. Meera Iyer is passionate about providing compassionate and comprehensive pediatric healthcare.",
    fee: 45,
    image: "/doctors/doctor11.jpg",
    available: true
  },
  {
    name: "Dr. Kabir Joshi",
    email: "doctor12@docmate.com",
    speciality: "Neurologist",
    degree: "MBBS, DM (Neurology)",
    experience: "13 Years",
    about: "Dr. Kabir Joshi offers expert neurological care for conditions affecting the brain, spine, and nervous system.",
    fee: 75,
    image: "/doctors/doctor12.jpg",
    available: true
  }
];

// Seed function
const seedDoctors = async () => {
  try {
    await connectDB();

    // Delete existing doctors
    await Doctor.deleteMany({});
    console.log('Existing doctors deleted');

    // Hash password for all doctors
    const hashedPassword = await bcrypt.hash('doctor123', 10);

    // Add password to all doctors
    const doctorsWithPassword = doctors.map((doctor, index) => ({
      ...doctor,
      password: hashedPassword,
      whatsappNumber: doctor.whatsappNumber || `+9198765432${String(index).padStart(2, '0')}`
    }));

    // Insert new doctors
    await Doctor.insertMany(doctorsWithPassword);
    console.log('12 doctors inserted successfully');
    console.log('Default password for all doctors: doctor123');

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

// Run seed
seedDoctors();
