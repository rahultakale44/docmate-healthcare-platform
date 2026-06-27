const Doctor = require('../models/doctorModel');

// Get All Doctors
const getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.find({});

    res.json({
      success: true,
      doctors
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// Get Doctor by ID
const getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);

    if (!doctor) {
      return res.status(404).json({ 
        success: false, 
        message: 'Doctor not found' 
      });
    }

    res.json({
      success: true,
      doctor
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// Get Doctors by Speciality
const getDoctorsBySpeciality = async (req, res) => {
  try {
    const { speciality } = req.params;

    const doctors = await Doctor.find({ speciality });

    res.json({
      success: true,
      doctors
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

module.exports = {
  getAllDoctors,
  getDoctorById,
  getDoctorsBySpeciality
};
