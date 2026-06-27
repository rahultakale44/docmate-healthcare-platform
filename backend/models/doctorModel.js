const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  speciality: {
    type: String,
    required: true
  },
  degree: {
    type: String,
    required: true
  },
  experience: {
    type: String,
    required: true
  },
  about: {
    type: String,
    required: true
  },
  fee: {
    type: Number,
    required: true
  },
  image: {
    type: String,
    required: true
  },
  available: {
    type: Boolean,
    default: true
  },
  slots_booked: {
    type: Object,
    default: {}
  }
}, { timestamps: true });

module.exports = mongoose.model('Doctor', doctorSchema);
