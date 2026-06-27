import { useState, useEffect } from 'react';
import doctorApi from '../../api/doctorApi';
import DoctorSidebar from '../../components/doctor/DoctorSidebar';
import DoctorNavbar from '../../components/doctor/DoctorNavbar';
import DoctorImageFallback from '../../components/DoctorImageFallback';

const DoctorProfile = () => {
  const [doctor, setDoctor] = useState(null);
  const [formData, setFormData] = useState({
    about: '',
    fee: '',
    experience: '',
    whatsappNumber: ''
  });
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    fetchProfile();
  }, []);

  const fetchProfile = async () => {
    try {
      setLoading(true);
      const response = await doctorApi.get('/api/doctor/profile');
      if (response.data.success) {
        const doc = response.data.doctor;
        setDoctor(doc);
        setFormData({
          about: doc.about || '',
          fee: doc.fee || '',
          experience: doc.experience || '',
          whatsappNumber: doc.whatsappNumber || ''
        });
      }
    } catch (err) {
      console.error('Error fetching profile:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setMessage('');
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    try {
      setSaving(true);
      const response = await doctorApi.put('/api/doctor/profile', {
        about: formData.about,
        fee: Number(formData.fee),
        experience: formData.experience,
        whatsappNumber: formData.whatsappNumber
      });

      if (response.data.success) {
        setDoctor(response.data.doctor);
        localStorage.setItem('doctorUser', JSON.stringify(response.data.doctor));
        setMessage('Profile updated successfully');
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleAvailability = async () => {
    try {
      const response = await doctorApi.patch('/api/doctor/availability');
      if (response.data.success) {
        setDoctor(prev => ({ ...prev, available: response.data.available }));
        const storedUser = JSON.parse(localStorage.getItem('doctorUser') || '{}');
        localStorage.setItem('doctorUser', JSON.stringify({
          ...storedUser,
          available: response.data.available
        }));
        setMessage(response.data.message);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update availability');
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
              <p className="mt-4 text-textMuted">Loading profile...</p>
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
          <h2 className="text-2xl font-bold text-textPrimary mb-6">My Profile</h2>

          {message && (
            <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-600 text-sm">{message}</p>
            </div>
          )}

          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl border border-gray-200 p-6">
              <div className="flex flex-col items-center text-center">
                <div className="w-32 h-32 bg-imageBg rounded-full overflow-hidden mb-4">
                  {imageError ? (
                    <DoctorImageFallback className="w-full h-full" />
                  ) : (
                    <img
                      src={doctor?.image}
                      alt={doctor?.name}
                      className="w-full h-full object-contain"
                      onError={() => setImageError(true)}
                    />
                  )}
                </div>
                <h3 className="text-xl font-bold text-textPrimary">{doctor?.name}</h3>
                <p className="text-sm text-textMuted mt-1">{doctor?.speciality}</p>
                <p className="text-sm text-textMuted">{doctor?.degree}</p>
                <p className="text-sm text-textMuted mt-1">{doctor?.email}</p>

                <div className="mt-6 w-full">
                  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                    <span className="text-sm font-medium text-textPrimary">Availability</span>
                    <button
                      onClick={handleToggleAvailability}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition ${
                        doctor?.available ? 'bg-green-500' : 'bg-gray-300'
                      }`}
                    >
                      <span
                        className={`inline-block h-4 w-4 transform rounded-full bg-white transition ${
                          doctor?.available ? 'translate-x-6' : 'translate-x-1'
                        }`}
                      />
                    </button>
                  </div>
                  <p className="text-xs text-textMuted mt-2">
                    {doctor?.available ? 'Currently accepting appointments' : 'Not accepting appointments'}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2 bg-white rounded-xl border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-textPrimary mb-4">Edit Profile</h3>

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-textPrimary mb-2">Name</label>
                    <input
                      type="text"
                      value={doctor?.name || ''}
                      readOnly
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg bg-gray-50 text-textMuted cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-textPrimary mb-2">Email</label>
                    <input
                      type="email"
                      value={doctor?.email || ''}
                      readOnly
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg bg-gray-50 text-textMuted cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-textPrimary mb-2">Speciality</label>
                    <input
                      type="text"
                      value={doctor?.speciality || ''}
                      readOnly
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg bg-gray-50 text-textMuted cursor-not-allowed"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-textPrimary mb-2">Degree</label>
                    <input
                      type="text"
                      value={doctor?.degree || ''}
                      readOnly
                      className="w-full px-4 py-3 border border-gray-200 rounded-lg bg-gray-50 text-textMuted cursor-not-allowed"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-textPrimary mb-2">
                    Experience
                  </label>
                  <input
                    type="text"
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="e.g. 8 Years"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-textPrimary mb-2">
                    Consultation Fee ($)
                  </label>
                  <input
                    type="number"
                    name="fee"
                    value={formData.fee}
                    onChange={handleChange}
                    min="0"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="50"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-textPrimary mb-2">
                    WhatsApp Number
                  </label>
                  <input
                    type="text"
                    name="whatsappNumber"
                    value={formData.whatsappNumber}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                    placeholder="+919876543210"
                  />
                  <p className="text-xs text-textMuted mt-1">
                    Patients can contact you via WhatsApp for appointments.
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-textPrimary mb-2">
                    About
                  </label>
                  <textarea
                    name="about"
                    value={formData.about}
                    onChange={handleChange}
                    rows={5}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
                    placeholder="Write about yourself..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-3 bg-primary text-white rounded-lg font-semibold hover:bg-blue-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {saving ? 'Saving...' : 'Save Changes'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;
