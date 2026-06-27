import { useState, useEffect } from 'react';
import adminApi from '../../api/adminApi';
import AdminSidebar from '../../components/admin/AdminSidebar';
import AdminNavbar from '../../components/admin/AdminNavbar';
import DoctorImageFallback from '../../components/DoctorImageFallback';

const ManageAppointments = () => {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [imageErrors, setImageErrors] = useState({});

  useEffect(() => {
    fetchAppointments();
  }, []);

  const fetchAppointments = async () => {
    try {
      setLoading(true);
      const response = await adminApi.get('/api/admin/appointments');
      if (response.data.success) {
        setAppointments(response.data.appointments);
      }
    } catch (error) {
      console.error('Error fetching appointments:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleImageError = (appointmentId) => {
    setImageErrors(prev => ({ ...prev, [appointmentId]: true }));
  };

  const handleCancel = async (appointmentId) => {
    if (!window.confirm('Are you sure you want to cancel this appointment?')) {
      return;
    }

    try {
      const response = await adminApi.patch(`/api/admin/appointments/${appointmentId}/cancel`);
      if (response.data.success) {
        // Update local state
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
      const response = await adminApi.patch(`/api/admin/appointments/${appointmentId}/complete`);
      if (response.data.success) {
        // Update local state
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
        <AdminSidebar />
        <div className="flex-1 ml-64">
          <AdminNavbar />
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
      <AdminSidebar />
      
      <div className="flex-1 ml-64 overflow-auto">
        <AdminNavbar />
        
        <div className="pt-16 p-8">
          <h2 className="text-2xl font-bold text-textPrimary mb-6">Manage Appointments</h2>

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
                      <th className="text-left py-4 px-6 text-sm font-semibold text-textPrimary">Doctor</th>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-textPrimary">Date & Time</th>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-textPrimary">Fee</th>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-textPrimary">Mode</th>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-textPrimary">Meeting Link</th>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-textPrimary">Payment</th>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-textPrimary">Status</th>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-textPrimary">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {appointments.map((appointment) => (
                      <tr key={appointment._id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-4 px-6">
                          <div>
                            <p className="text-sm font-medium text-textPrimary">
                              {appointment.userId?.name || 'N/A'}
                            </p>
                            <p className="text-xs text-textMuted">
                              {appointment.userId?.email || ''}
                            </p>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-imageBg rounded-full flex-shrink-0 overflow-hidden">
                              {imageErrors[appointment._id] ? (
                                <div className="w-full h-full flex items-center justify-center">
                                  <svg className="w-6 h-6 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                  </svg>
                                </div>
                              ) : (
                                <img
                                  src={appointment.doctorId?.image}
                                  alt={appointment.doctorId?.name}
                                  className="w-full h-full object-contain"
                                  onError={() => handleImageError(appointment._id)}
                                />
                              )}
                            </div>
                            <div>
                              <p className="text-sm font-medium text-textPrimary">
                                {appointment.doctorId?.name || 'N/A'}
                              </p>
                              <p className="text-xs text-textMuted">
                                {appointment.doctorId?.speciality || ''}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-4 px-6">
                          <p className="text-sm text-textPrimary">{appointment.slotDate}</p>
                          <p className="text-xs text-textMuted">{appointment.slotTime}</p>
                        </td>
                        <td className="py-4 px-6">
                          <p className="text-sm font-medium text-textPrimary">
                            ${appointment.amount}
                          </p>
                        </td>
                        <td className="py-4 px-6">
                          <p className="text-sm text-textPrimary">
                            {appointment.appointmentMode || 'Clinic Visit'}
                          </p>
                        </td>
                        <td className="py-4 px-6">
                          {appointment.meetingLink ? (
                            <span className="inline-block px-3 py-1 bg-green-100 text-green-600 text-xs font-semibold rounded-full">
                              Available
                            </span>
                          ) : (
                            <span className="inline-block px-3 py-1 bg-gray-100 text-gray-500 text-xs font-semibold rounded-full">
                              Not available
                            </span>
                          )}
                        </td>
                        <td className="py-4 px-6">
                          <span className={`inline-block px-3 py-1 text-xs font-semibold rounded-full ${
                            appointment.paymentStatus === 'Paid'
                              ? 'bg-green-100 text-green-600'
                              : appointment.paymentStatus === 'Failed'
                              ? 'bg-red-100 text-red-600'
                              : 'bg-yellow-100 text-yellow-600'
                          }`}>
                            {appointment.paymentStatus || 'Pending'}
                          </span>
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
                          <div className="flex space-x-2">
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
                            {(appointment.cancelled || appointment.isCompleted) && (
                              <span className="text-xs text-textMuted">No actions</span>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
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

export default ManageAppointments;
