import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import adminApi from '../../api/adminApi';
import AdminSidebar from '../../components/admin/AdminSidebar';
import AdminNavbar from '../../components/admin/AdminNavbar';
import DoctorImageFallback from '../../components/DoctorImageFallback';

const ManageDoctors = () => {
  const navigate = useNavigate();
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [imageErrors, setImageErrors] = useState({});

  useEffect(() => {
    fetchDoctors();
  }, []);

  const fetchDoctors = async () => {
    try {
      setLoading(true);
      const response = await adminApi.get('/api/admin/doctors');
      if (response.data.success) {
        setDoctors(response.data.doctors);
      }
    } catch (error) {
      console.error('Error fetching doctors:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleImageError = (doctorId) => {
    setImageErrors(prev => ({ ...prev, [doctorId]: true }));
  };

  const toggleAvailability = async (doctorId, currentStatus) => {
    try {
      const response = await adminApi.patch(`/api/admin/doctors/${doctorId}/availability`, {
        available: !currentStatus
      });

      if (response.data.success) {
        // Update local state
        setDoctors(doctors.map(doc => 
          doc._id === doctorId ? { ...doc, available: !currentStatus } : doc
        ));
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to update availability');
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
              <p className="mt-4 text-textMuted">Loading doctors...</p>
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
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-textPrimary">Manage Doctors</h2>
            <button
              onClick={() => navigate('/admin/add-doctor')}
              className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 transition flex items-center space-x-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              <span>Add New Doctor</span>
            </button>
          </div>

          {doctors.length === 0 ? (
            <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
              <p className="text-textMuted">No doctors found. Add your first doctor!</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {doctors.map((doctor) => (
                <div
                  key={doctor._id}
                  className="bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg transition"
                >
                  {/* Doctor Image */}
                  <div className="h-48 bg-imageBg flex items-center justify-center">
                    {imageErrors[doctor._id] ? (
                      <DoctorImageFallback />
                    ) : (
                      <img
                        src={doctor.image}
                        alt={doctor.name}
                        className="h-full w-full object-contain"
                        onError={() => handleImageError(doctor._id)}
                      />
                    )}
                  </div>

                  {/* Doctor Info */}
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-textPrimary mb-1">
                      {doctor.name}
                    </h3>
                    <p className="text-sm text-textMuted mb-1">{doctor.speciality}</p>
                    <p className="text-xs text-textMuted mb-1">{doctor.email}</p>
                    <p className="text-xs text-textMuted mb-3">{doctor.degree}</p>
                    
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-sm text-textPrimary font-medium">
                        Experience: {doctor.experience}
                      </span>
                      <span className="text-sm font-bold text-primary">
                        ${doctor.fee}
                      </span>
                    </div>

                    {/* Availability Toggle */}
                    <div className="flex items-center justify-between pt-4 border-t border-gray-200">
                      <span className="text-sm font-medium text-textPrimary">
                        Availability
                      </span>
                      <button
                        onClick={() => toggleAvailability(doctor._id, doctor.available)}
                        className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
                          doctor.available ? 'bg-green-500' : 'bg-gray-300'
                        }`}
                      >
                        <span
                          className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                            doctor.available ? 'translate-x-6' : 'translate-x-1'
                          }`}
                        />
                      </button>
                    </div>

                    {doctor.available ? (
                      <span className="inline-block mt-2 px-3 py-1 bg-green-100 text-green-600 text-xs font-semibold rounded-full">
                        Available
                      </span>
                    ) : (
                      <span className="inline-block mt-2 px-3 py-1 bg-red-100 text-red-600 text-xs font-semibold rounded-full">
                        Unavailable
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ManageDoctors;
