const jwt = require('jsonwebtoken');
const Doctor = require('../models/doctorModel');
const User = require('../models/userModel');
const Appointment = require('../models/appointmentModel');

// Admin login
const adminLogin = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Check credentials against .env
    if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
      // Generate JWT token
      const token = jwt.sign(
        { email: email, role: 'admin' },
        process.env.JWT_SECRET,
        { expiresIn: '7d' }
      );

      res.json({
        success: true,
        message: 'Admin login successful',
        token,
        admin: { email }
      });
    } else {
      res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get dashboard stats
const getDashboard = async (req, res) => {
  try {
    const totalDoctors = await Doctor.countDocuments();
    const totalUsers = await User.countDocuments();
    const totalAppointments = await Appointment.countDocuments();
    const completedAppointments = await Appointment.countDocuments({ isCompleted: true });
    const cancelledAppointments = await Appointment.countDocuments({ cancelled: true });

    // Get latest 5 appointments
    const latestAppointments = await Appointment.find()
      .populate('userId', 'name email')
      .populate('doctorId', 'name speciality image')
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      success: true,
      data: {
        totalDoctors,
        totalUsers,
        totalAppointments,
        completedAppointments,
        cancelledAppointments,
        latestAppointments
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get all doctors
const getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find().sort({ createdAt: -1 });
    res.json({ success: true, doctors });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Add new doctor
const addDoctor = async (req, res) => {
  try {
    const {
      name,
      email,
      speciality,
      degree,
      experience,
      about,
      fee,
      address,
      image
    } = req.body;

    // Validation
    if (!name || !email || !speciality || !degree || !experience || !fee) {
      return res.status(400).json({ success: false, message: 'Missing required fields' });
    }

    // Check if doctor email already exists
    const existingDoctor = await Doctor.findOne({ email });
    if (existingDoctor) {
      return res.status(400).json({ success: false, message: 'Doctor with this email already exists' });
    }

    const doctorData = {
      name,
      email,
      speciality,
      degree,
      experience,
      about: about || `Dr. ${name} is a qualified ${speciality}.`,
      fee,
      address: address || { line1: '', line2: '' },
      image: image || '/doctors/default.jpg',
      available: true
    };

    const doctor = await Doctor.create(doctorData);

    res.status(201).json({
      success: true,
      message: 'Doctor added successfully',
      doctor
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update doctor availability
const updateDoctorAvailability = async (req, res) => {
  try {
    const { id } = req.params;
    const { available } = req.body;

    const doctor = await Doctor.findByIdAndUpdate(
      id,
      { available },
      { new: true }
    );

    if (!doctor) {
      return res.status(404).json({ success: false, message: 'Doctor not found' });
    }

    res.json({
      success: true,
      message: 'Doctor availability updated',
      doctor
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get all appointments
const getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find()
      .populate('userId', 'name email phone')
      .populate('doctorId', 'name speciality image fee')
      .sort({ createdAt: -1 });

    res.json({ success: true, appointments });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Cancel appointment (admin)
const cancelAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    const appointment = await Appointment.findByIdAndUpdate(
      id,
      { cancelled: true },
      { new: true }
    ).populate('doctorId', 'name speciality image');

    if (!appointment) {
      return res.status(404).json({ success: false, message: 'Appointment not found' });
    }

    res.json({
      success: true,
      message: 'Appointment cancelled by admin',
      appointment
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Complete appointment (admin)
const completeAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    const appointment = await Appointment.findByIdAndUpdate(
      id,
      { isCompleted: true },
      { new: true }
    ).populate('doctorId', 'name speciality image');

    if (!appointment) {
      return res.status(404).json({ success: false, message: 'Appointment not found' });
    }

    res.json({
      success: true,
      message: 'Appointment marked as completed',
      appointment
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  adminLogin,
  getDashboard,
  getAllDoctors,
  addDoctor,
  updateDoctorAvailability,
  getAllAppointments,
  cancelAppointment,
  completeAppointment
};
