const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String,
    required: true
  },
  phone: {
    type: String,
    default: '0000000000'
  },
  address: {
    type: String,
    default: ''
  },
  gender: {
    type: String,
    default: 'Not Selected'
  },
  dob: {
    type: String,
    default: 'Not Selected'
  },
  image: {
    type: String,
    default: ''
  }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
