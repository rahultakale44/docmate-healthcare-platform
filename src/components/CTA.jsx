import { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import DoctorImageFallback from './DoctorImageFallback';
import heroDoctor from '../assets/doctors/hero-doctor.png';

const CTA = () => {
  const navigate = useNavigate();
  const { user } = useContext(AppContext);
  const [imageError, setImageError] = useState(false);

  const handleClick = () => {
    if (user) {
      navigate('/doctors');
    } else {
      navigate('/login');
    }
  };

  return (
    <div className="bg-gradient-to-r from-primary to-blue-500 rounded-3xl overflow-hidden my-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-12 md:py-16">
          {/* Left Content */}
          <div className="text-white space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold leading-tight">
              Book appointments with 100+ trusted doctors
            </h2>
            <button 
              onClick={handleClick}
              className="bg-white text-primary px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-all inline-flex items-center space-x-2 shadow-lg"
            >
              <span>{user ? 'Browse Doctors' : 'Create Account'}</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Right Image */}
          <div className="hidden md:block">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden h-80 flex items-end justify-center">
              {imageError ? (
                <DoctorImageFallback className="rounded-xl" />
              ) : (
                <img
                  src={heroDoctor}
                  alt="Professional Doctor"
                  className="w-auto h-full object-contain"
                  onError={() => setImageError(true)}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CTA;
