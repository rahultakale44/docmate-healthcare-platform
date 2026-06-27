import { useContext, useState, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import DoctorImageFallback from '../components/DoctorImageFallback';

const getStatusBadge = (appointment) => {
  if (appointment.cancelled) {
    return (
      <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-xs font-semibold rounded-full">
        Cancelled
      </span>
    );
  }
  if (appointment.isCompleted) {
    return (
      <span className="inline-block px-3 py-1 bg-green-100 text-green-600 text-xs font-semibold rounded-full">
        Completed
      </span>
    );
  }
  return (
    <span className="inline-block px-3 py-1 bg-yellow-100 text-yellow-600 text-xs font-semibold rounded-full">
      Pending
    </span>
  );
};

const MyAppointments = () => {
  const { appointments, cancelAppointment, loadMyAppointments, loading } = useContext(AppContext);
  const [imageErrors, setImageErrors] = useState({});

  useEffect(() => {
    loadMyAppointments();
  }, []);

  const handleImageError = (appointmentId) => {
    setImageErrors(prev => ({ ...prev, [appointmentId]: true }));
  };

  const handleCancel = async (appointmentId) => {
    if (window.confirm('Are you sure you want to cancel this appointment?')) {
      const result = await cancelAppointment(appointmentId);
      if (result.success) {
        alert('Appointment cancelled successfully');
      } else {
        alert(result.message || 'Failed to cancel appointment');
      }
    }
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-textPrimary mb-8">My Appointments</h1>

        {loading ? (
          <div className="text-center py-12">
            <div className="inline-block w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-4 text-textMuted">Loading appointments...</p>
          </div>
        ) : appointments.length === 0 ? (
          <div className="text-center py-16">
            <div className="bg-imageBg rounded-full w-24 h-24 flex items-center justify-center mx-auto mb-4">
              <svg className="w-12 h-12 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-textPrimary mb-2">No appointments found</h3>
            <p className="text-textMuted">Book your first appointment with our trusted doctors.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {appointments.map((appointment) => (
              <div
                key={appointment._id}
                className="bg-white border border-cardBorder rounded-2xl p-6 flex flex-col lg:flex-row gap-6 items-start hover:shadow-lg transition"
              >
                <div className="w-32 h-32 bg-imageBg rounded-xl flex-shrink-0 overflow-hidden">
                  {imageErrors[appointment._id] ? (
                    <DoctorImageFallback />
                  ) : (
                    <img
                      src={appointment.doctorData?.image}
                      alt={appointment.doctorData?.name}
                      className="w-full h-full object-contain"
                      onError={() => handleImageError(appointment._id)}
                    />
                  )}
                </div>

                <div className="flex-1">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-xl font-semibold text-textPrimary mb-1">
                        {appointment.doctorData?.name}
                      </h3>
                      <p className="text-textMuted">{appointment.doctorData?.speciality}</p>
                    </div>
                    {getStatusBadge(appointment)}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm mb-4">
                    <div>
                      <span className="text-textPrimary font-medium">Date: </span>
                      <span className="text-textMuted">{appointment.slotDate}</span>
                    </div>
                    <div>
                      <span className="text-textPrimary font-medium">Time: </span>
                      <span className="text-textMuted">{appointment.slotTime}</span>
                    </div>
                    <div>
                      <span className="text-textPrimary font-medium">Fee: </span>
                      <span className="text-textMuted">${appointment.amount}</span>
                    </div>
                    <div>
                      <span className="text-textPrimary font-medium">Mode: </span>
                      <span className="text-textMuted">{appointment.appointmentMode || 'Clinic Visit'}</span>
                    </div>
                    <div>
                      <span className="text-textPrimary font-medium">Payment: </span>
                      <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${
                        appointment.paymentStatus === 'Paid'
                          ? 'bg-green-100 text-green-600'
                          : appointment.paymentStatus === 'Failed'
                          ? 'bg-red-100 text-red-600'
                          : 'bg-yellow-100 text-yellow-600'
                      }`}>
                        {appointment.paymentStatus || 'Pending'}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {appointment.appointmentMode === 'Video Consultation' &&
                      appointment.meetingLink &&
                      !appointment.cancelled &&
                      !appointment.isCompleted && (
                      <a
                        href={appointment.meetingLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-primary text-white text-sm font-medium rounded-lg hover:bg-blue-600 transition"
                      >
                        Join Video Call
                      </a>
                    )}
                    {appointment.whatsappLink && (
                      <a
                        href={appointment.whatsappLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-green-50 text-green-600 text-sm font-medium rounded-lg hover:bg-green-100 transition"
                      >
                        WhatsApp Doctor
                      </a>
                    )}
                    {(appointment.paymentStatus === 'Pending' || !appointment.paymentStatus) &&
                      !appointment.cancelled && (
                      <button
                        disabled
                        title="Next phase: Razorpay test payment integration."
                        className="px-4 py-2 bg-gray-100 text-gray-400 text-sm font-medium rounded-lg cursor-not-allowed"
                      >
                        Pay Online Coming Soon
                      </button>
                    )}
                  </div>
                </div>

                {!appointment.cancelled && !appointment.isCompleted && (
                  <button
                    onClick={() => handleCancel(appointment._id)}
                    disabled={loading}
                    className="bg-red-50 text-red-600 px-6 py-2 rounded-lg font-medium hover:bg-red-100 transition disabled:opacity-50 flex-shrink-0"
                  >
                    Cancel Appointment
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyAppointments;
