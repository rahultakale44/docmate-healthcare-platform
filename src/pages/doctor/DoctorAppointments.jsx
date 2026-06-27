import { useState, useEffect } from 'react';
import doctorApi from '../../api/doctorApi';
import DoctorSidebar from '../../components/doctor/DoctorSidebar';
import DoctorNavbar from '../../components/doctor/DoctorNavbar';

const getPatientWhatsAppLink = (appointment) => {
  const phone = appointment.userId?.phone || appointment.userData?.phone;
  if (!phone || phone === '0000000000') return '';
  const clean = phone.replace(/\D/g, '');
  const message = encodeURIComponent(
    `Hello, this is regarding your DocMate appointment on ${appointment.slotDate} at ${appointment.slotTime}.`
  );
  return `https://wa.me/${clean}?text=${message}`;
};

const DoctorAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const response = await doctorApi.get('/api/doctor/appointments');
      if (response.data.success) {
        setAppointments(response.data.appointments);
      }
    } catch (error) {
      console.error('Error fetching appointments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCancel = async (appointmentId) => {
    if (!window.confirm('Are you sure you want to cancel this appointment?')) {
      return;
    }

    try {
      const response = await doctorApi.patch(`/api/doctor/appointments/${appointmentId}/cancel`);
      if (response.data.success) {
        setAppointments(appointments.map(apt =>
          apt._id === appointmentId ? { ...apt, cancelled: true } : apt
        ));
        alert('Appointment cancelled successfully');
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to cancel appointment');
    }
  };

  const handleComplete = async (appointmentId) => {
    if (!window.confirm('Mark this appointment as completed?')) {
      return;
    }

    try {
      const response = await doctorApi.patch(`/api/doctor/appointments/${appointmentId}/complete`);
      if (response.data.success) {
        setAppointments(appointments.map(apt =>
          apt._id === appointmentId ? { ...apt, isCompleted: true } : apt
        ));
        alert('Appointment marked as completed');
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to complete appointment');
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen">
        <DoctorSidebar />
        <div className="flex-1 ml-64">
          <DoctorNavbar />
          <div className="pt-16 p-8 flex items-center justify-center">
            <div className="text-center">
              <div className="inline-block w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
              <p className="mt-4 text-textMuted">Loading appointments...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-screen bg-gray-50">
      <DoctorSidebar />

      <div className="flex-1 ml-64 overflow-auto">
        <DoctorNavbar />

        <div className="pt-16 p-8">
          <h2 className="text-2xl font-bold text-textPrimary mb-6">My Appointments</h2>

          {appointments.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
              <p className="text-textMuted">No appointments found.</p>
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-textPrimary">Patient</th>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-textPrimary">Date & Time</th>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-textPrimary">Mode</th>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-textPrimary">Fee</th>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-textPrimary">Status</th>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-textPrimary">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {appointments.map((appointment) => {
                      const patientWhatsApp = getPatientWhatsAppLink(appointment);

                      return (
                        <tr key={appointment._id} className="border-b border-gray-100 hover:bg-gray-50">
                          <td className="py-4 px-6">
                            <div>
                              <p className="text-sm font-medium text-textPrimary">
                                {appointment.userId?.name || appointment.userData?.name || 'N/A'}
                              </p>
                              <p className="text-xs text-textMuted">
                                {appointment.userId?.email || appointment.userData?.email || ''}
                              </p>
                              {(appointment.userId?.phone || appointment.userData?.phone) && (
                                <p className="text-xs text-textMuted">
                                  {appointment.userId?.phone || appointment.userData?.phone}
                                </p>
                              )}
                            </div>
                          </td>
                          <td className="py-4 px-6">
                            <p className="text-sm text-textPrimary">{appointment.slotDate}</p>
                            <p className="text-xs text-textMuted">{appointment.slotTime}</p>
                          </td>
                          <td className="py-4 px-6">
                            <p className="text-sm text-textPrimary">
                              {appointment.appointmentMode || 'Clinic Visit'}
                            </p>
                          </td>
                          <td className="py-4 px-6">
                            <p className="text-sm font-medium text-textPrimary">
                              ${appointment.amount}
                            </p>
                          </td>
                          <td className="py-4 px-6">
                            {appointment.cancelled ? (
                              <span className="inline-block px-3 py-1 bg-red-100 text-red-600 text-xs font-semibold rounded-full">
                                Cancelled
                              </span>
                            ) : appointment.isCompleted ? (
                              <span className="inline-block px-3 py-1 bg-green-100 text-green-600 text-xs font-semibold rounded-full">
                                Completed
                              </span>
                            ) : (
                              <span className="inline-block px-3 py-1 bg-yellow-100 text-yellow-600 text-xs font-semibold rounded-full">
                                Pending
                              </span>
                            )}
                          </td>
                          <td className="py-4 px-6">
                            <div className="flex flex-wrap gap-2">
                              {appointment.meetingLink &&
                                !appointment.cancelled &&
                                !appointment.isCompleted && (
                                <a
                                  href={appointment.meetingLink}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="px-3 py-1 bg-primary text-white text-xs font-medium rounded hover:bg-blue-600 transition"
                                >
                                  Join Video Call
                                </a>
                              )}
                              {patientWhatsApp && (
                                <a
                                  href={patientWhatsApp}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="px-3 py-1 bg-green-50 text-green-600 text-xs font-medium rounded hover:bg-green-100 transition"
                                >
                                  WhatsApp Patient
                                </a>
                              )}
                              {!appointment.cancelled && !appointment.isCompleted && (
                                <>
                                  <button
                                    onClick={() => handleComplete(appointment._id)}
                                    className="px-3 py-1 bg-green-50 text-green-600 text-xs font-medium rounded hover:bg-green-100 transition"
                                  >
                                    Complete
                                  </button>
                                  <button
                                    onClick={() => handleCancel(appointment._id)}
                                    className="px-3 py-1 bg-red-50 text-red-600 text-xs font-medium rounded hover:bg-red-100 transition"
                                  >
                                    Cancel
                                  </button>
                                </>
                              )}
                              {(appointment.cancelled || appointment.isCompleted) &&
                                !appointment.meetingLink &&
                                !patientWhatsApp && (
                                <span className="text-xs text-textMuted">No actions</span>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorAppointments;
