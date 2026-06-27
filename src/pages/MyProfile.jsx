import { useState, useContext } from 'react';
import { AppContext } from '../context/AppContext';

const MyProfile = () => {
  const { user, updateUserProfile } = useContext(AppContext);
  const [isEdit, setIsEdit] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: user?.phone || '',
    address: user?.address || '',
    gender: user?.gender || '',
    birthday: user?.birthday || '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = () => {
    updateUserProfile(formData);
    setIsEdit(false);
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white border border-cardBorder rounded-2xl p-8">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-3xl font-bold text-textPrimary">My Profile</h1>
            {!isEdit && (
              <button
                onClick={() => setIsEdit(true)}
                className="bg-primary text-white px-6 py-2 rounded-full font-medium hover:bg-blue-600 transition"
              >
                Edit
              </button>
            )}
          </div>

          {/* Avatar */}
          <div className="flex items-center mb-8">
            <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center text-white text-3xl font-bold">
              {formData.name?.charAt(0).toUpperCase() || 'U'}
            </div>
          </div>

          {/* Profile Form */}
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  disabled={!isEdit}
                  className={`w-full px-4 py-3 border rounded-lg ${
                    isEdit 
                      ? 'border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary' 
                      : 'border-gray-200 bg-gray-50'
                  }`}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  disabled
                  className="w-full px-4 py-3 border border-gray-200 rounded-lg bg-gray-50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">
                  Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  disabled={!isEdit}
                  className={`w-full px-4 py-3 border rounded-lg ${
                    isEdit 
                      ? 'border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary' 
                      : 'border-gray-200 bg-gray-50'
                  }`}
                  placeholder="+91-98765-43210"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">
                  Birthday
                </label>
                <input
                  type="date"
                  name="birthday"
                  value={formData.birthday}
                  onChange={handleChange}
                  disabled={!isEdit}
                  className={`w-full px-4 py-3 border rounded-lg ${
                    isEdit 
                      ? 'border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary' 
                      : 'border-gray-200 bg-gray-50'
                  }`}
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">
                  Gender
                </label>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                  disabled={!isEdit}
                  className={`w-full px-4 py-3 border rounded-lg ${
                    isEdit 
                      ? 'border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary' 
                      : 'border-gray-200 bg-gray-50'
                  }`}
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-textPrimary mb-2">
                Address
              </label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleChange}
                disabled={!isEdit}
                rows="3"
                className={`w-full px-4 py-3 border rounded-lg ${
                  isEdit 
                    ? 'border-gray-300 focus:outline-none focus:ring-2 focus:ring-primary' 
                    : 'border-gray-200 bg-gray-50'
                }`}
                placeholder="Enter your address"
              />
            </div>

            {isEdit && (
              <div className="flex space-x-4">
                <button
                  onClick={handleSave}
                  className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-600 transition"
                >
                  Save Information
                </button>
                <button
                  onClick={() => {
                    setIsEdit(false);
                    setFormData({
                      name: user?.name || '',
                      email: user?.email || '',
                      phone: user?.phone || '',
                      address: user?.address || '',
                      gender: user?.gender || '',
                      birthday: user?.birthday || '',
                    });
                  }}
                  className="bg-gray-200 text-textPrimary px-8 py-3 rounded-lg font-semibold hover:bg-gray-300 transition"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
