import { useState, useContext, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';

const Login = () => {
  const navigate = useNavigate();
  const { registerUser, loginUser, user, loading } = useContext(AppContext);
  const [isSignUp, setIsSignUp] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      navigate('/');
    }
  }, [user, navigate]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError(''); // Clear error on input change
    setSuccessMessage(''); // Clear success message on input change
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccessMessage('');
    
    if (isSignUp) {
      // Sign up
      if (!formData.name || !formData.email || !formData.password) {
        setError('Please fill all fields');
        return;
      }
      
      const result = await registerUser(formData.name, formData.email, formData.password);
      
      if (result.success) {
        // Show success message and switch to login mode
        setSuccessMessage(result.message);
        setIsSignUp(false);
        // Clear password field for security
        setFormData({ ...formData, password: '' });
      } else {
        setError(result.message);
      }
    } else {
      // Login
      if (!formData.email || !formData.password) {
        setError('Please fill all fields');
        return;
      }
      
      const result = await loginUser(formData.email, formData.password);
      
      if (result.success) {
        // User will be redirected by useEffect when user state updates
        navigate('/');
      } else {
        setError(result.message);
      }
    }
  };

  const handleToggleMode = () => {
    setIsSignUp(!isSignUp);
    setError('');
    setSuccessMessage('');
    setFormData({ name: '', email: '', password: '' });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <div className="bg-white rounded-2xl shadow-lg p-8 border border-cardBorder">
          {/* Header */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-textPrimary mb-2">
              {isSignUp ? 'Create Account' : 'Login'}
            </h2>
            <p className="text-textMuted">
              {isSignUp 
                ? 'Please sign up to book appointments' 
                : 'Please login to book appointments'
              }
            </p>
          </div>

          {/* Success Message */}
          {successMessage && (
            <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg">
              <p className="text-green-600 text-sm">{successMessage}</p>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            {isSignUp && (
              <div>
                <label className="block text-sm font-medium text-textPrimary mb-2">
                  Full Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  placeholder="Enter your full name"
                  required={isSignUp}
                  disabled={loading}
                />
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-textPrimary mb-2">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Enter your email"
                required
                disabled={loading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-textPrimary mb-2">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Enter your password"
                required
                disabled={loading}
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary text-white py-3 rounded-lg font-semibold hover:bg-blue-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Please wait...' : (isSignUp ? 'Create Account' : 'Login')}
            </button>
          </form>

          {/* Toggle */}
          <div className="mt-6 text-center">
            <p className="text-textMuted text-sm">
              {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
              <button
                onClick={handleToggleMode}
                className="text-primary font-medium hover:underline"
                disabled={loading}
              >
                {isSignUp ? 'Login here' : 'Sign up here'}
              </button>
            </p>
          </div>

          {/* Portal Links */}
          <div className="mt-6 pt-6 border-t border-gray-200 text-center space-y-2">
            <p className="text-textMuted text-sm">
              Are you a doctor?{' '}
              <Link to="/doctor/login" className="text-primary font-medium hover:underline">
                Doctor Login
              </Link>
            </p>
            <p className="text-textMuted text-sm">
              Admin access?{' '}
              <Link to="/admin/login" className="text-primary font-medium hover:underline">
                Admin Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
