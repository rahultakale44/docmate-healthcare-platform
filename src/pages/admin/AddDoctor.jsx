import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import adminApi from '../../api/adminApi';
import AdminSidebar from '../../components/admin/AdminSidebar';
import AdminNavbar from '../../components/admin/AdminNavbar';

const AddDoctor = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    speciality: '',
    degree: '',
    experience: '',
    about: '',
    fee: '',
    addressLine1: '',
    addressLine2: '',
    image: ''
  });

  const specialities = [
    'General Physician',
    'Gynecologist',
    'Dermatologist',
    'Pediatrician',
    'Neurologist',
    'Gastroenterologist'
  ];

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // Validation
    if (!formData.name || !formData.email || !formData.speciality || !formData.degree || !formData.experience || !formData.fee) {
      setError('Please fill all required fields');
      return;
    }

    try {
      setLoading(true);
      
      const doctorData = {
        name: formData.name,
        email: formData.email,
        speciality: formData.speciality,
        degree: formData.degree,
        experience: formData.experience,
        about: formData.about || `Dr. ${formData.name} is a qualified ${formData.speciality}.`,
        fee: Number(formData.fee),
        address: {
          line1: formData.addressLine1,
          line2: formData.addressLine2
        },
        image: formData.image || '/doctors/default.jpg'
      };

      const response = await adminApi.post('/api/admin/doctors', doctorData);

      if (response.data.success) {
        setSuccess('Doctor added successfully!');
        // Reset form
        setFormData({
          name: '',
          email: '',
          speciality: '',
          degree: '',
          experience: '',
          about: '',
          fee: '',
          addressLine1: '',
          addressLine2: '',
          image: ''
        });
        
        // Redirect after 2 seconds
        setTimeout(() => {
          navigate('/admin/doctors');
        }, 2000);
      }
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add doctor');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <AdminSidebar />
      
      <div className="flex-1 ml-64 overflow-auto">
        <AdminNavbar />
        
        <div className="pt-16 p-8">
          <div className="max-w-4xl mx-auto">
            <div className="bg-white rounded-xl border border-gray-200 p-8">
              <h2 className="text-2xl font-bold text-textPrimary mb-6">Add New Doctor</h2>

              {/* Success Message */}
              {success && (
                <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-green-600 text-sm">{success}</p>
                </div>
              )}

              {/* Error Message */}
              {error && (
                <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-red-600 text-sm">{error}</p>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div>
                    <label className="block text-sm font-medium text-textPrimary mb-2">
                      Doctor Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Dr. John Doe"
                      required
                      disabled={loading}
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-sm font-medium text-textPrimary mb-2">
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="doctor@example.com"
                      required
                      disabled={loading}
                    />
                  </div>

                  {/* Speciality */}
                  <div>
                    <label className="block text-sm font-medium text-textPrimary mb-2">
                      Speciality <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="speciality"
                      value={formData.speciality}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      required
                      disabled={loading}
                    >
                      <option value="">Select Speciality</option>
                      {specialities.map((spec) => (
                        <option key={spec} value={spec}>{spec}</option>
                      ))}
                    </select>
                  </div>

                  {/* Degree */}
                  <div>
                    <label className="block text-sm font-medium text-textPrimary mb-2">
                      Degree <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="degree"
                      value={formData.degree}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="MBBS, MD"
                      required
                      disabled={loading}
                    />
                  </div>

                  {/* Experience */}
                  <div>
                    <label className="block text-sm font-medium text-textPrimary mb-2">
                      Experience <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="experience"
                      value={formData.experience}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="10 Years"
                      required
                      disabled={loading}
                    />
                  </div>

                  {/* Fee */}
                  <div>
                    <label className="block text-sm font-medium text-textPrimary mb-2">
                      Consultation Fee ($) <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="number"
                      name="fee"
                      value={formData.fee}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="50"
                      required
                      disabled={loading}
                    />
                  </div>
                </div>

                {/* About */}
                <div>
                  <label className="block text-sm font-medium text-textPrimary mb-2">
                    About
                  </label>
                  <textarea
                    name="about"
                    value={formData.about}
                    onChange={handleChange}
                    rows="4"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Brief description about the doctor..."
                    disabled={loading}
                  />
                </div>

                {/* Address */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-textPrimary mb-2">
                      Address Line 1
                    </label>
                    <input
                      type="text"
                      name="addressLine1"
                      value={formData.addressLine1}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="Street address"
                      disabled={loading}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-textPrimary mb-2">
                      Address Line 2
                    </label>
                    <input
                      type="text"
                      name="addressLine2"
                      value={formData.addressLine2}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                      placeholder="City, State"
                      disabled={loading}
                    />
                  </div>
                </div>

                {/* Image Path */}
                <div>
                  <label className="block text-sm font-medium text-textPrimary mb-2">
                    Image Path
                  </label>
                  <input
                    type="text"
                    name="image"
                    value={formData.image}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="/doctors/doctor1.jpg"
                    disabled={loading}
                  />
                  <p className="text-xs text-textMuted mt-1">
                    Image should be in /public/doctors/ folder. Example: /doctors/doctor1.jpg
                  </p>
                </div>

                {/* Submit Button */}
                <div className="flex space-x-4">
                  <button
                    type="submit"
                    disabled={loading}
                    className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition disabled:opacity-50"
                  >
                    {loading ? 'Adding Doctor...' : 'Add Doctor'}
                  </button>
                  
                  <button
                    type="button"
                    onClick={() => navigate('/admin/doctors')}
                    disabled={loading}
                    className="bg-gray-200 text-textPrimary px-8 py-3 rounded-lg font-semibold hover:bg-gray-300 transition disabled:opacity-50"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddDoctor;
