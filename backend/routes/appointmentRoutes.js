const express = require('express');
const router = express.Router();
const {
  bookAppointment,
  getMyAppointments,
  cancelAppointment
} = require('../controllers/appointmentController');
const authMiddleware = require('../middleware/authMiddleware');

// All appointment routes are protected
router.post('/book', authMiddleware, bookAppointment);
router.get('/my', authMiddleware, getMyAppointments);
router.patch('/cancel/:id', authMiddleware, cancelAppointment);

module.exports = router;
