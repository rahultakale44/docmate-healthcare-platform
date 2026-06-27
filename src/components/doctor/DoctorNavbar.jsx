import { useNavigate } from 'react-router-dom';

const DoctorNavbar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      localStorage.removeItem('doctorToken');
      localStorage.removeItem('doctorUser');
      navigate('/doctor/login');
    }
  };

  const doctorData = JSON.parse(localStorage.getItem('doctorUser') || '{}');
  const doctorName = doctorData.name || 'Doctor';

  return (
    <nav className="fixed left-64 right-0 top-0 h-16 bg-white border-b border-gray-200 z-30">
      <div className="flex items-center justify-between h-full px-8">
        <h1 className="text-xl font-bold text-textPrimary">Doctor Dashboard</h1>
        
        <div className="flex items-center space-x-4">
          <div className="text-right">
            <p className="text-sm font-medium text-textPrimary">{doctorName}</p>
            <p className="text-xs text-textMuted">Doctor</p>
          </div>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition font-medium"
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default DoctorNavbar;
