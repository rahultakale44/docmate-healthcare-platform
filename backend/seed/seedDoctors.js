const mongoose = require('mongoose');
const dotenv = require('dotenv');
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
    speciality: "General Physician",
    degree: "MBBS, MD",
    experience: "8 Years",
    about: "Dr. Richard James is an experienced general physician focused on preventive care, early diagnosis, and patient-friendly treatment plans.",
    fee: 50,
    image: "/doctors/doctor1.png",
    available: true
  },
  {
    name: "Dr. Emily Larson",
    speciality: "Gynecologist",
    degree: "MBBS, MS",
    experience: "10 Years",
    about: "Dr. Emily Larson specializes in women's health with a compassionate approach to gynecological care and wellness.",
    fee: 60,
    image: "/doctors/doctor2.png",
    available: true
  },
  {
    name: "Dr. Sarah Patel",
    speciality: "Dermatologist",
    degree: "MBBS, MD (Dermatology)",
    experience: "7 Years",
    about: "Dr. Sarah Patel is a skilled dermatologist offering treatments for skin, hair, and cosmetic concerns with evidence-based care.",
    fee: 55,
    image: "/doctors/doctor3.png",
    available: true
  },
  {
    name: "Dr. Andrew Williams",
    speciality: "Gastroenterologist",
    degree: "MBBS, DM (Gastroenterology)",
    experience: "12 Years",
    about: "Dr. Andrew Williams provides expert care in digestive health, focusing on diagnosis and treatment of GI disorders.",
    fee: 70,
    image: "/doctors/doctor4.png",
    available: true
  },
  {
    name: "Dr. Amelia Hill",
    speciality: "Gastroenterologist",
    degree: "MBBS, DM",
    experience: "9 Years",
    about: "Dr. Amelia Hill is dedicated to improving digestive wellness through personalized treatment and patient education.",
    fee: 65,
    image: "/doctors/doctor5.png",
    available: true
  },
  {
    name: "Dr. Ryan Martinez",
    speciality: "Gynecologist",
    degree: "MBBS, MS (OB/GYN)",
    experience: "11 Years",
    about: "Dr. Ryan Martinez offers comprehensive obstetric and gynecological services with a patient-centered approach.",
    fee: 60,
    image: "/doctors/doctor6.png",
    available: true
  },
  {
    name: "Dr. Priya Sharma",
    speciality: "Pediatrician",
    degree: "MBBS, MD (Pediatrics)",
    experience: "6 Years",
    about: "Dr. Priya Sharma is a caring pediatrician committed to children's health, growth, and development.",
    fee: 45,
    image: "/doctors/doctor7.png",
    available: true
  },
  {
    name: "Dr. Arjun Mehta",
    speciality: "Neurologist",
    degree: "MBBS, DM (Neurology)",
    experience: "15 Years",
    about: "Dr. Arjun Mehta specializes in neurological disorders, offering advanced diagnostics and treatment plans.",
    fee: 80,
    image: "/doctors/doctor8.png",
    available: true
  },
  {
    name: "Dr. Kavya Nair",
    speciality: "Dermatologist",
    degree: "MBBS, MD (Dermatology)",
    experience: "8 Years",
    about: "Dr. Kavya Nair provides comprehensive dermatological care for medical and cosmetic skin concerns.",
    fee: 55,
    image: "/doctors/doctor9.png",
    available: true
  },
  {
    name: "Dr. Rohan Kapoor",
    speciality: "General Physician",
    degree: "MBBS, MD",
    experience: "5 Years",
    about: "Dr. Rohan Kapoor delivers quality primary care with a focus on holistic wellness and preventive medicine.",
    fee: 40,
    image: "/doctors/doctor10.png",
    available: true
  },
  {
    name: "Dr. Meera Iyer",
    speciality: "Pediatrician",
    degree: "MBBS, MD (Pediatrics)",
    experience: "9 Years",
    about: "Dr. Meera Iyer is passionate about providing compassionate and comprehensive pediatric healthcare.",
    fee: 45,
    image: "/doctors/doctor11.png",
    available: true
  },
  {
    name: "Dr. Kabir Joshi",
    speciality: "Neurologist",
    degree: "MBBS, DM (Neurology)",
    experience: "13 Years",
    about: "Dr. Kabir Joshi offers expert neurological care for conditions affecting the brain, spine, and nervous system.",
    fee: 75,
    image: "/doctors/doctor12.png",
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

    // Insert new doctors
    await Doctor.insertMany(doctors);
    console.log('12 doctors inserted successfully');

    console.log('Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

// Run seed
seedDoctors();
