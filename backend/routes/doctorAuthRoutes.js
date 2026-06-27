const express = require('express');
const {
  loginDoctor,
  getDoctorProfile,
  updateDoctorProfile,
  getDoctorAppointments,
  completeAppointment,
  cancelAppointmentByDoctor,
  toggleDoctorAvailability,
  getDoctorDashboard
} = require('../controllers/doctorAuthController');
const doctorAuth = require('../middleware/doctorAuthMiddleware');

const router = express.Router();

// Public route
router.post('/login', loginDoctor);

// Protected doctor routes
router.get('/profile', doctorAuth, getDoctorProfile);
router.put('/profile', doctorAuth, updateDoctorProfile);
router.get('/appointments', doctorAuth, getDoctorAppointments);
router.patch('/appointments/:id/complete', doctorAuth, completeAppointment);
router.patch('/appointments/:id/cancel', doctorAuth, cancelAppointmentByDoctor);
router.patch('/availability', doctorAuth, toggleDoctorAvailability);
router.get('/dashboard', doctorAuth, getDoctorDashboard);

module.exports = router;
