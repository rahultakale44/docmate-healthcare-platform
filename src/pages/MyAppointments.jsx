import { useContext, useState, useEffect } from 'react';
import { AppContext } from '../context/AppContext';
import DoctorImageFallback from '../components/DoctorImageFallback';

const MyAppointments = () => {
  const { appointments, cancelAppointment, loadMyAppointments, loading } = useContext(AppContext);
  const [imageErrors, setImageErrors] = useState({});

  // Load appointments on mount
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
                className="bg-white border border-cardBorder rounded-2xl p-6 flex flex-col sm:flex-row gap-6 items-start sm:items-center hover:shadow-lg transition"
              >
                {/* Doctor Image */}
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

                {/* Appointment Details */}
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-textPrimary mb-1">
                    {appointment.doctorData?.name}
                  </h3>
                  <p className="text-textMuted mb-3">{appointment.doctorData?.speciality}</p>
                  
                  <div className="space-y-1 text-sm">
                    <div className="flex items-center space-x-2">
                      <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                      </svg>
                      <span className="text-textPrimary font-medium">Date:</span>
                      <span className="text-textMuted">{appointment.slotDate}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-textPrimary font-medium">Time:</span>
                      <span className="text-textMuted">{appointment.slotTime}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <svg className="w-4 h-4 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                      <span className="text-textPrimary font-medium">Fee:</span>
                      <span className="text-textMuted">${appointment.amount}</span>
                    </div>
                    {appointment.cancelled && (
                      <div className="mt-2">
                        <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-xs font-semibold rounded-full">
                          Cancelled
                        </span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Cancel Button */}
                {!appointment.cancelled && (
                  <button
                    onClick={() => handleCancel(appointment._id)}
                    disabled={loading}
                    className="bg-red-50 text-red-600 px-6 py-2 rounded-lg font-medium hover:bg-red-100 transition disabled:opacity-50"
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
