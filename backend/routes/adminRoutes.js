const express = require('express');
const {
  adminLogin,
  getDashboard,
  getAllDoctors,
  addDoctor,
  updateDoctorAvailability,
  getAllAppointments,
  cancelAppointment,
  completeAppointment,
  getAllUsers
} = require('../controllers/adminController');
const adminAuth = require('../middleware/adminMiddleware');

const router = express.Router();

// Public route
router.post('/login', adminLogin);

// Protected admin routes
router.get('/dashboard', adminAuth, getDashboard);
router.get('/doctors', adminAuth, getAllDoctors);
router.post('/doctors', adminAuth, addDoctor);
router.patch('/doctors/:id/availability', adminAuth, updateDoctorAvailability);
router.get('/appointments', adminAuth, getAllAppointments);
router.get('/users', adminAuth, getAllUsers);
router.patch('/appointments/:id/cancel', adminAuth, cancelAppointment);
router.patch('/appointments/:id/complete', adminAuth, completeAppointment);

module.exports = router;
