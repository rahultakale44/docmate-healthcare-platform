import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import DoctorImageFallback from './DoctorImageFallback';

const DoctorCard = ({ doctor }) => {
  const navigate = useNavigate();
  const [imageError, setImageError] = useState(false);

  const handleClick = () => {
    navigate(`/doctors/${doctor._id}`);
  };

  return (
    <div 
      onClick={handleClick}
      className="bg-white border border-cardBorder rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-xl"
    >
      {/* Image Container */}
      <div className="h-64 bg-imageBg flex items-end justify-center overflow-hidden">
        {imageError ? (
          <DoctorImageFallback />
        ) : (
          <img
            src={doctor.image}
            alt={doctor.name}
            className="w-full h-full object-contain"
            onError={() => setImageError(true)}
          />
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Availability Badge */}
        <div className="flex items-center space-x-2 mb-2">
          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
          <span className="text-sm text-green-600 font-medium">Available</span>
        </div>

        {/* Doctor Name */}
        <h3 className="text-lg font-semibold text-textPrimary mb-1">
          {doctor.name}
        </h3>

        {/* Speciality */}
        <p className="text-textMuted text-sm">
          {doctor.speciality}
        </p>
      </div>
    </div>
  );
};

export default DoctorCard;
