import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DoctorImageFallback from './DoctorImageFallback';
import heroDoctor from '../assets/doctors/hero-doctor.png';

const Hero = () => {
  const navigate = useNavigate();
  const [imageError, setImageError] = useState(false);

  return (
    <div className="bg-gradient-to-r from-primary to-blue-500 rounded-3xl overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center py-12 md:py-16">
          {/* Left Content */}
          <div className="text-white space-y-6">
            <h1 className="text-4xl md:text-5xl font-bold leading-tight">
              Book Appointment With Trusted Doctors
            </h1>
            <p className="text-blue-100 text-lg">
              Browse doctors by speciality and schedule your visit hassle-free.
            </p>
            
            {/* Trust Badges */}
            <div className="flex items-center space-x-4">
              <div className="flex -space-x-2">
                <div className="w-10 h-10 rounded-full bg-white border-2 border-primary flex items-center justify-center text-primary font-semibold text-sm">
                  100+
                </div>
                <div className="w-10 h-10 rounded-full bg-secondary border-2 border-primary"></div>
                <div className="w-10 h-10 rounded-full bg-blue-300 border-2 border-primary"></div>
              </div>
              <div className="text-sm text-blue-100">
                Trusted by thousands of patients
              </div>
            </div>

            <button 
              onClick={() => navigate('/doctors')}
              className="bg-white text-primary px-8 py-3 rounded-full font-semibold hover:bg-blue-50 transition-all inline-flex items-center space-x-2 shadow-lg"
            >
              <span>Book Appointment</span>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

          {/* Right Image */}
          <div className="hidden md:block">
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl overflow-hidden h-96 flex items-end justify-center">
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

export default Hero;
