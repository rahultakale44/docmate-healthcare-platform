const Appointment = require('../models/appointmentModel');
const Doctor = require('../models/doctorModel');
const User = require('../models/userModel');
const { generateMeetingLink } = require('../utils/meetingService');
const { generateWhatsAppLink } = require('../utils/whatsappService');

// Book Appointment
const bookAppointment = async (req, res) => {
  try {
    const { doctorId, slotDate, slotTime, appointmentMode = 'Clinic Visit' } = req.body;

    // Validate fields
    if (!doctorId || !slotDate || !slotTime) {
      return res.status(400).json({ 
        success: false, 
        message: 'Please provide all required fields' 
      });
    }

    const validModes = ['Clinic Visit', 'Video Consultation'];
    if (!validModes.includes(appointmentMode)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid appointment mode'
      });
    }

    // Find doctor
    const doctor = await Doctor.findById(doctorId);
    if (!doctor) {
      return res.status(404).json({ 
        success: false, 
        message: 'Doctor not found' 
      });
    }

    // Check if doctor is available
    if (!doctor.available) {
      return res.status(400).json({ 
        success: false, 
        message: 'Doctor is not available' 
      });
    }

    // Check if slot is already booked
    const slots_booked = doctor.slots_booked || {};
    if (slots_booked[slotDate]) {
      if (slots_booked[slotDate].includes(slotTime)) {
        return res.status(400).json({ 
          success: false, 
          message: 'This slot is already booked' 
        });
      }
    }

    // Get user data
    const user = await User.findById(req.userId).select('-password');
    if (!user) {
      return res.status(404).json({ 
        success: false, 
        message: 'User not found' 
      });
    }

    // Create appointment
    const appointment = await Appointment.create({
      userId: req.userId,
      doctorId,
      slotDate,
      slotTime,
      appointmentMode,
      userData: {
        name: user.name,
        email: user.email,
        phone: user.phone,
        address: user.address
      },
      doctorData: {
        name: doctor.name,
        speciality: doctor.speciality,
        degree: doctor.degree,
        experience: doctor.experience,
        fee: doctor.fee,
        image: doctor.image
      },
      amount: doctor.fee,
      date: Date.now(),
      paymentStatus: 'Pending'
    });

    // Generate meeting link for video consultation
    if (appointmentMode === 'Video Consultation') {
      appointment.meetingLink = generateMeetingLink(appointment._id);
    }

    // Generate WhatsApp link for contacting doctor
    if (doctor.whatsappNumber) {
      const message = appointmentMode === 'Video Consultation'
        ? `Hello Doctor, I have booked a DocMate video consultation on ${slotDate} at ${slotTime}.`
        : `Hello Doctor, I have booked a DocMate appointment on ${slotDate} at ${slotTime}.`;
      appointment.whatsappLink = generateWhatsAppLink(doctor.whatsappNumber, message);
    }

    await appointment.save();

    // Update doctor slots_booked
    if (!slots_booked[slotDate]) {
      slots_booked[slotDate] = [];
    }
    slots_booked[slotDate].push(slotTime);
    doctor.slots_booked = slots_booked;
    await doctor.save();

    res.status(201).json({
      success: true,
      message: 'Appointment booked successfully',
      appointment
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// Get My Appointments
const getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ userId: req.userId })
      .sort({ createdAt: -1 });

    res.json({
      success: true,
      appointments
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

// Cancel Appointment
const cancelAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({ 
        success: false, 
        message: 'Appointment not found' 
      });
    }

    // Check if appointment belongs to user
    if (appointment.userId.toString() !== req.userId) {
      return res.status(401).json({ 
        success: false, 
        message: 'Not authorized to cancel this appointment' 
      });
    }

    // Check if already cancelled
    if (appointment.cancelled) {
      return res.status(400).json({ 
        success: false, 
        message: 'Appointment is already cancelled' 
      });
    }

    // Mark appointment as cancelled
    appointment.cancelled = true;
    await appointment.save();

    // Remove slot from doctor's slots_booked
    const doctor = await Doctor.findById(appointment.doctorId);
    if (doctor) {
      const slots_booked = doctor.slots_booked || {};
      if (slots_booked[appointment.slotDate]) {
        slots_booked[appointment.slotDate] = slots_booked[appointment.slotDate].filter(
          time => time !== appointment.slotTime
        );
        doctor.slots_booked = slots_booked;
        await doctor.save();
      }
    }

    res.json({
      success: true,
      message: 'Appointment cancelled successfully'
    });
  } catch (error) {
    res.status(500).json({ 
      success: false, 
      message: error.message 
    });
  }
};

module.exports = {
  bookAppointment,
  getMyAppointments,
  cancelAppointment
};
