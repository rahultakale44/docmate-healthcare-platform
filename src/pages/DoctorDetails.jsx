import { useState, useContext, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import DoctorImageFallback from '../components/DoctorImageFallback';

const DoctorDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, doctors, loadDoctors, bookAppointment: bookAppointmentAPI, loading } = useContext(AppContext);
  
  const [doctor, setDoctor] = useState(null);
  const [imageError, setImageError] = useState(false);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);
  const [appointmentMode, setAppointmentMode] = useState('Clinic Visit');
  const [bookingDays, setBookingDays] = useState([]);

  // Load doctors if not already loaded
  useEffect(() => {
    if (doctors.length === 0) {
      loadDoctors();
    }
  }, []);

  // Find doctor from context
  useEffect(() => {
    if (doctors.length > 0) {
      const foundDoctor = doctors.find(doc => doc._id === id);
      setDoctor(foundDoctor);
    }
  }, [id, doctors]);

  // Generate next 7 days
  useEffect(() => {
    const days = [];
    const today = new Date();
    for (let i = 0; i < 7; i++) {
      const date = new Date(today);
      date.setDate(today.getDate() + i);
      days.push(date);
    }
    setBookingDays(days);
    setSelectedDate(days[0]);
  }, []);

  // Time slots
  const timeSlots = [
    '09:00 AM', '09:30 AM', '10:00 AM', '10:30 AM',
    '11:00 AM', '11:30 AM', '02:00 PM', '02:30 PM',
    '03:00 PM', '03:30 PM', '04:00 PM', '04:30 PM',
  ];

  const formatDate = (date) => {
    const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
    return {
      day: days[date.getDay()],
      date: date.getDate(),
    };
  };

  const handleBooking = async () => {
    if (!user) {
      navigate('/login');
      return;
    }

    if (!selectedDate || !selectedTime) {
      alert('Please select both date and time');
      return;
    }

    // Format date as MM/DD/YYYY
    const formattedDate = selectedDate.toLocaleDateString('en-US');

    const result = await bookAppointmentAPI(doctor._id, formattedDate, selectedTime, appointmentMode);
    
    if (result.success) {
      alert('Appointment booked successfully!');
      navigate('/my-appointments');
    } else {
      alert(result.message || 'Failed to book appointment');
    }
  };

  if (loading && !doctor) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
          <p className="mt-4 text-textMuted">Loading doctor details...</p>
        </div>
      </div>
    );
  }

  if (!doctor) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-textMuted">Doctor not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Doctor Info Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {/* Doctor Image */}
          <div className="md:col-span-1">
            <div className="bg-imageBg rounded-2xl overflow-hidden h-96">
              {imageError ? (
                <DoctorImageFallback />
              ) : (
                <img
                  src={doctor.image}
                  alt={doctor.name}
                  className="w-full h-full object-contain"
                  onError={() => setImageError(true)}
                />
              )}
            </div>
          </div>

          {/* Doctor Details */}
          <div className="md:col-span-2">
            <div className="bg-white border border-cardBorder rounded-2xl p-8">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-3xl font-bold text-textPrimary mb-2">
                    {doctor.name}
                  </h1>
                  <div className="flex items-center space-x-2 mb-3">
                    <span className="text-textMuted">{doctor.degree}</span>
                    <span className="px-3 py-1 bg-blue-100 text-primary text-xs font-semibold rounded-full">
                      Verified
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex items-center space-x-2">
                  <span className="font-semibold text-textPrimary">Speciality:</span>
                  <span className="text-textMuted">{doctor.speciality}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="font-semibold text-textPrimary">Experience:</span>
                  <span className="text-textMuted">{doctor.experience}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="font-semibold text-textPrimary">Appointment Fee:</span>
                  <span className="text-textMuted">${doctor.fee}</span>
                </div>
              </div>

              <div className="border-t border-gray-200 pt-6">
                <h3 className="font-semibold text-textPrimary mb-2">About</h3>
                <p className="text-textMuted leading-relaxed">
                  {doctor.about}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Booking Slots Section */}
        <div className="bg-white border border-cardBorder rounded-2xl p-8">
          <h2 className="text-2xl font-bold text-textPrimary mb-6">Booking Slots</h2>

          {/* Appointment Mode */}
          <div className="mb-8">
            <h3 className="font-semibold text-textPrimary mb-4">Appointment Mode</h3>
            <div className="flex flex-wrap gap-3">
              {['Clinic Visit', 'Video Consultation'].map((mode) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setAppointmentMode(mode)}
                  className={`px-5 py-2 rounded-lg border-2 transition font-medium ${
                    appointmentMode === mode
                      ? 'border-primary bg-primary text-white'
                      : 'border-cardBorder hover:border-primary text-textPrimary'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
            {appointmentMode === 'Video Consultation' && (
              <p className="text-sm text-textMuted mt-3">
                Connect with your doctor through an online video consultation. A meeting link will be shared after booking.
              </p>
            )}
          </div>

          {/* Date Selection */}
          <div className="mb-8">
            <h3 className="font-semibold text-textPrimary mb-4">Select Date</h3>
            <div className="flex flex-wrap gap-3">
              {bookingDays.map((day, index) => {
                const formatted = formatDate(day);
                const isSelected = selectedDate && day.toDateString() === selectedDate.toDateString();
                return (
                  <button
                    key={index}
                    onClick={() => setSelectedDate(day)}
                    className={`flex flex-col items-center justify-center w-16 h-20 rounded-xl border-2 transition ${
                      isSelected
                        ? 'border-primary bg-primary text-white'
                        : 'border-cardBorder hover:border-primary'
                    }`}
                  >
                    <span className="text-xs font-medium mb-1">{formatted.day}</span>
                    <span className="text-lg font-bold">{formatted.date}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Time Selection */}
          <div className="mb-8">
            <h3 className="font-semibold text-textPrimary mb-4">Select Time</h3>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
              {timeSlots.map((time, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedTime(time)}
                  className={`px-4 py-2 rounded-lg border-2 transition font-medium ${
                    selectedTime === time
                      ? 'border-primary bg-primary text-white'
                      : 'border-cardBorder hover:border-primary text-textPrimary'
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>

          {/* Book Button */}
          <button
            onClick={handleBooking}
            disabled={loading}
            className="w-full md:w-auto bg-primary text-white px-12 py-3 rounded-full font-semibold hover:bg-blue-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? 'Booking...' : 'Book an Appointment'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DoctorDetails;
