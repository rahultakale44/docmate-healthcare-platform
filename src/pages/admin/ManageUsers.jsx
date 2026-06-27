import { useState, useEffect } from 'react';
import adminApi from '../../api/adminApi';
import AdminSidebar from '../../components/admin/AdminSidebar';
import AdminNavbar from '../../components/admin/AdminNavbar';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await adminApi.get('/api/admin/users');
      if (response.data.success) {
        setUsers(response.data.users);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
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
              <p className="mt-4 text-textMuted">Loading patients...</p>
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
          <h2 className="text-2xl font-bold text-textPrimary mb-6">Manage Patients</h2>

          {users.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
              <p className="text-textMuted">No patients registered yet.</p>
            </div>
          ) : (
            <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-textPrimary">Name</th>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-textPrimary">Email</th>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-textPrimary">Phone</th>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-textPrimary">Gender</th>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-textPrimary">DOB</th>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-textPrimary">Joined</th>
                      <th className="text-left py-4 px-6 text-sm font-semibold text-textPrimary">Appointments</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.map((user) => (
                      <tr key={user._id} className="border-b border-gray-100 hover:bg-gray-50">
                        <td className="py-4 px-6 text-sm font-medium text-textPrimary">{user.name}</td>
                        <td className="py-4 px-6 text-sm text-textMuted">{user.email}</td>
                        <td className="py-4 px-6 text-sm text-textMuted">{user.phone || 'N/A'}</td>
                        <td className="py-4 px-6 text-sm text-textMuted">{user.gender || 'N/A'}</td>
                        <td className="py-4 px-6 text-sm text-textMuted">{user.dob || 'N/A'}</td>
                        <td className="py-4 px-6 text-sm text-textMuted">{formatDate(user.createdAt)}</td>
                        <td className="py-4 px-6 text-sm text-textPrimary font-medium">{user.totalAppointments || 0}</td>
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

export default ManageUsers;
