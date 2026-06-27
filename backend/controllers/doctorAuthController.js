const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const Doctor = require('../models/doctorModel');
const Appointment = require('../models/appointmentModel');

// Login doctor
const loginDoctor = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Find doctor by email
    const doctor = await Doctor.findOne({ email });
    if (!doctor) {
      return res.status(404).json({ success: false, message: 'Doctor not found' });
    }

    // Check if doctor has password set
    if (!doctor.password) {
      return res.status(400).json({ success: false, message: 'Password not set for this doctor' });
    }

    // Compare password
    const isMatch = await bcrypt.compare(password, doctor.password);
    if (!isMatch) {
      return res.status(401).json({ success: false, message: 'Invalid credentials' });
    }

    // Generate JWT token
    const token = jwt.sign(
      { doctorId: doctor._id },
      process.env.JWT_SECRET,
      { expiresIn: '7d' }
    );

    // Return doctor data without password
    const doctorData = {
      _id: doctor._id,
      name: doctor.name,
      email: doctor.email,
      speciality: doctor.speciality,
      degree: doctor.degree,
      experience: doctor.experience,
      image: doctor.image,
      available: doctor.available
    };

    res.json({
      success: true,
      message: 'Login successful',
      token,
      doctor: doctorData
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get doctor profile
const getDoctorProfile = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.doctorId).select('-password');
    
    if (!doctor) {
      return res.status(404).json({ success: false, message: 'Doctor not found' });
    }

    res.json({ success: true, doctor });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Update doctor profile
const updateDoctorProfile = async (req, res) => {
  try {
    const { about, fee, available, experience, whatsappNumber } = req.body;

    const updateData = {};
    if (about !== undefined) updateData.about = about;
    if (fee !== undefined) updateData.fee = Number(fee);
    if (available !== undefined) updateData.available = available;
    if (experience !== undefined) updateData.experience = experience;
    if (whatsappNumber !== undefined) updateData.whatsappNumber = whatsappNumber;

    const doctor = await Doctor.findByIdAndUpdate(
      req.doctorId,
      updateData,
      { new: true }
    ).select('-password');

    if (!doctor) {
      return res.status(404).json({ success: false, message: 'Doctor not found' });
    }

    res.json({
      success: true,
      message: 'Profile updated successfully',
      doctor
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get doctor appointments
const getDoctorAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ doctorId: req.doctorId })
      .populate('userId', 'name email phone')
      .sort({ createdAt: -1 });

    res.json({ success: true, appointments });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Complete appointment
const completeAppointment = async (req, res) => {
  try {
    const { id } = req.params;

    const appointment = await Appointment.findById(id);
    
    if (!appointment) {
      return res.status(404).json({ success: false, message: 'Appointment not found' });
    }

    // Check if appointment belongs to logged-in doctor
    if (appointment.doctorId.toString() !== req.doctorId) {
      return res.status(403).json({ success: false, message: 'Unauthorized access' });
    }

    // Check if already completed or cancelled
    if (appointment.isCompleted) {
      return res.status(400).json({ success: false, message: 'Appointment already completed' });
    }

    if (appointment.cancelled) {
      return res.status(400).json({ success: false, message: 'Cannot complete a cancelled appointment' });
    }

    // Mark as completed
    appointment.isCompleted = true;
    await appointment.save();

    // Update doctor earnings
    const doctor = await Doctor.findById(req.doctorId);
    doctor.earnings = (doctor.earnings || 0) + appointment.amount;
    await doctor.save();

    res.json({
      success: true,
      message: 'Appointment marked as completed',
      appointment
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Cancel appointment by doctor
const cancelAppointmentByDoctor = async (req, res) => {
  try {
    const { id } = req.params;

    const appointment = await Appointment.findById(id);
    
    if (!appointment) {
      return res.status(404).json({ success: false, message: 'Appointment not found' });
    }

    // Check if appointment belongs to logged-in doctor
    if (appointment.doctorId.toString() !== req.doctorId) {
      return res.status(403).json({ success: false, message: 'Unauthorized access' });
    }

    // Check if already cancelled or completed
    if (appointment.cancelled) {
      return res.status(400).json({ success: false, message: 'Appointment already cancelled' });
    }

    if (appointment.isCompleted) {
      return res.status(400).json({ success: false, message: 'Cannot cancel a completed appointment' });
    }

    // Mark as cancelled
    appointment.cancelled = true;
    await appointment.save();

    // Remove booked slot from doctor (optional - depends on slots_booked structure)
    // This implementation assumes slots_booked is managed elsewhere

    res.json({
      success: true,
      message: 'Appointment cancelled successfully',
      appointment
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Toggle doctor availability
const toggleDoctorAvailability = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.doctorId);
    
    if (!doctor) {
      return res.status(404).json({ success: false, message: 'Doctor not found' });
    }

    // Toggle availability
    doctor.available = !doctor.available;
    await doctor.save();

    res.json({
      success: true,
      message: `Availability set to ${doctor.available ? 'available' : 'unavailable'}`,
      available: doctor.available
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// Get doctor dashboard stats
const getDoctorDashboard = async (req, res) => {
  try {
    const totalAppointments = await Appointment.countDocuments({ doctorId: req.doctorId });
    const completedAppointments = await Appointment.countDocuments({ 
      doctorId: req.doctorId, 
      isCompleted: true 
    });
    const cancelledAppointments = await Appointment.countDocuments({ 
      doctorId: req.doctorId, 
      cancelled: true 
    });
    const pendingAppointments = await Appointment.countDocuments({ 
      doctorId: req.doctorId, 
      isCompleted: false,
      cancelled: false
    });

    // Get doctor earnings
    const doctor = await Doctor.findById(req.doctorId);
    const totalEarnings = doctor.earnings || 0;

    // Get latest 5 appointments
    const latestAppointments = await Appointment.find({ doctorId: req.doctorId })
      .populate('userId', 'name email phone')
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      success: true,
      data: {
        totalAppointments,
        completedAppointments,
        cancelledAppointments,
        pendingAppointments,
        totalEarnings,
        latestAppointments
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

module.exports = {
  loginDoctor,
  getDoctorProfile,
  updateDoctorProfile,
  getDoctorAppointments,
  completeAppointment,
  cancelAppointmentByDoctor,
  toggleDoctorAvailability,
  getDoctorDashboard
};
