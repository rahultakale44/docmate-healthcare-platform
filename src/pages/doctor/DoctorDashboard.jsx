import { useState, useEffect } from 'react';
import doctorApi from '../../api/doctorApi';
import DoctorSidebar from '../../components/doctor/DoctorSidebar';
import DoctorNavbar from '../../components/doctor/DoctorNavbar';

const DoctorDashboard = () => {
  const [stats, setStats] = useState({
    totalAppointments: 0,
    completedAppointments: 0,
    pendingAppointments: 0,
    cancelledAppointments: 0,
    totalEarnings: 0,
    latestAppointments: []
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await doctorApi.get('/api/doctor/dashboard');
      if (response.data.success) {
        setStats(response.data.data);
      }
    } catch (error) {
      console.error('Error fetching dashboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const StatCard = ({ title, value, icon, color }) => (
    <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-textMuted text-sm mb-1">{title}</p>
          <h3 className="text-3xl font-bold text-textPrimary">{value}</h3>
        </div>
        <div className={`w-14 h-14 rounded-full ${color} flex items-center justify-center`}>
          {icon}
        </div>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="flex h-screen">
        <DoctorSidebar />
        <div className="flex-1 ml-64">
          <DoctorNavbar />
          <div className="pt-16 p-8 flex items-center justify-center">
            <div className="text-center">
              <div className="inline-block w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
              <p className="mt-4 text-textMuted">Loading dashboard...</p>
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            <StatCard
              title="Total Appointments"
              value={stats.totalAppointments}
              color="bg-purple-50"
              icon={
                <svg className="w-7 h-7 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              }
            />

            <StatCard
              title="Pending"
              value={stats.pendingAppointments}
              color="bg-yellow-50"
              icon={
                <svg className="w-7 h-7 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
            />

            <StatCard
              title="Completed"
              value={stats.completedAppointments}
              color="bg-teal-50"
              icon={
                <svg className="w-7 h-7 text-teal-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
            />

            <StatCard
              title="Cancelled"
              value={stats.cancelledAppointments}
              color="bg-red-50"
              icon={
                <svg className="w-7 h-7 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
            />

            <StatCard
              title="Total Earnings"
              value={`$${stats.totalEarnings}`}
              color="bg-green-50"
              icon={
                <svg className="w-7 h-7 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              }
            />
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-xl font-bold text-textPrimary mb-4">Latest Appointments</h2>

            {stats.latestAppointments.length === 0 ? (
              <p className="text-textMuted text-center py-8">No appointments yet</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-200">
                      <th className="text-left py-3 px-4 text-sm font-semibold text-textPrimary">Patient</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-textPrimary">Date</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-textPrimary">Time</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-textPrimary">Fee</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-textPrimary">Mode</th>
                      <th className="text-left py-3 px-4 text-sm font-semibold text-textPrimary">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.latestAppointments.map((appointment) => (
                      <tr key={appointment._id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-3 px-4 text-sm text-textPrimary">
                          {appointment.userId?.name || 'N/A'}
                        </td>
                        <td className="py-3 px-4 text-sm text-textMuted">
                          {appointment.slotDate}
                        </td>
                        <td className="py-3 px-4 text-sm text-textMuted">
                          {appointment.slotTime}
                        </td>
                        <td className="py-3 px-4 text-sm text-textPrimary">
                          ${appointment.amount}
                        </td>
                        <td className="py-3 px-4 text-sm text-textMuted">
                          {appointment.appointmentMode || 'Clinic Visit'}
                        </td>
                        <td className="py-3 px-4">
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
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
