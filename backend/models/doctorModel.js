const mongoose = require('mongoose');

const doctorSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    unique: true,
    sparse: true
  },
  password: {
    type: String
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
  address: {
    line1: { type: String, default: '' },
    line2: { type: String, default: '' }
  },
  image: {
    type: String,
    required: true
  },
  available: {
    type: Boolean,
    default: true
  },
  earnings: {
    type: Number,
    default: 0
  },
  slots_booked: {
    type: Object,
    default: {}
  },
  whatsappNumber: {
    type: String,
    default: ''
  }
}, { timestamps: true });

module.exports = mongoose.model('Doctor', doctorSchema);
