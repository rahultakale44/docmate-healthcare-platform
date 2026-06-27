const express = require('express');
const router = express.Router();
const {
  getAllDoctors,
  getDoctorById,
  getDoctorsBySpeciality
} = require('../controllers/doctorController');

// Public routes
router.get('/', getAllDoctors);
router.get('/:id', getDoctorById);
router.get('/speciality/:speciality', getDoctorsBySpeciality);

module.exports = router;
