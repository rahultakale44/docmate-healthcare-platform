const DoctorImageFallback = ({ className = "" }) => {
  return (
    <div className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 to-blue-100 ${className}`}>
      {/* Stethoscope Icon */}
      <svg 
        className="w-16 h-16 text-primary mb-3" 
        fill="none" 
        stroke="currentColor" 
        viewBox="0 0 24 24"
      >
        <path 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          strokeWidth={1.5} 
          d="M9 3v2m6-2v2M9 19v-6a2 2 0 114 0v6m-4 0a2 2 0 104 0m-5 0h6m-9-9h12a2 2 0 012 2v6a2 2 0 01-2 2H6a2 2 0 01-2-2v-6a2 2 0 012-2z" 
        />
      </svg>
      
      {/* Text */}
      <span className="text-primary font-medium text-sm">Doctor Image</span>
      
      {/* Medical Cross */}
      <div className="mt-3 relative">
        <div className="w-8 h-2 bg-primary rounded-full"></div>
        <div className="w-2 h-8 bg-primary rounded-full absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"></div>
      </div>
    </div>
  );
};

export default DoctorImageFallback;
