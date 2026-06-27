import { useNavigate } from 'react-router-dom';

const specialities = [
  { 
    name: 'General Physician',
    icon: (
      <svg className="w-full h-full" viewBox="0 0 100 100">
        <circle cx="50" cy="35" r="15" fill="#5B6CFF"/>
        <path d="M 50 52 C 35 52, 25 58, 25 75 L 25 95 C 25 95, 40 90, 50 90 C 60 90, 75 95, 75 95 L 75 75 C 75 58, 65 52, 50 52 Z" fill="#5B6CFF"/>
        <rect x="35" y="65" width="4" height="15" fill="white" rx="1"/>
        <rect x="61" y="65" width="4" height="15" fill="white" rx="1"/>
      </svg>
    )
  },
  { 
    name: 'Gynecologist',
    icon: (
      <svg className="w-full h-full" viewBox="0 0 100 100">
        <circle cx="50" cy="35" r="15" fill="#5B6CFF"/>
        <path d="M 35 50 Q 30 48, 28 52 L 28 58 Q 30 60, 35 58 Z" fill="#5B6CFF"/>
        <path d="M 50 52 C 35 52, 25 58, 25 75 L 25 95 C 25 95, 40 90, 50 90 C 60 90, 75 95, 75 95 L 75 75 C 75 58, 65 52, 50 52 Z" fill="#5B6CFF"/>
        <path d="M 65 50 Q 70 48, 72 52 L 72 58 Q 70 60, 65 58 Z" fill="#5B6CFF"/>
      </svg>
    )
  },
  { 
    name: 'Dermatologist',
    icon: (
      <svg className="w-full h-full" viewBox="0 0 100 100">
        <circle cx="50" cy="35" r="15" fill="#5B6CFF"/>
        <circle cx="50" cy="35" r="12" fill="#B8C5FF"/>
        <path d="M 50 52 C 35 52, 25 58, 25 75 L 25 95 C 25 95, 40 90, 50 90 C 60 90, 75 95, 75 95 L 75 75 C 75 58, 65 52, 50 52 Z" fill="#5B6CFF"/>
        <circle cx="42" cy="32" r="2" fill="#5B6CFF"/>
        <circle cx="58" cy="32" r="2" fill="#5B6CFF"/>
        <path d="M 45 40 Q 50 42, 55 40" stroke="#5B6CFF" strokeWidth="1.5" fill="none"/>
      </svg>
    )
  },
  { 
    name: 'Pediatrician',
    icon: (
      <svg className="w-full h-full" viewBox="0 0 100 100">
        <circle cx="50" cy="38" r="13" fill="#5B6CFF"/>
        <circle cx="50" cy="38" r="10" fill="#B8C5FF"/>
        <circle cx="45" cy="36" r="2" fill="#5B6CFF"/>
        <circle cx="55" cy="36" r="2" fill="#5B6CFF"/>
        <circle cx="50" cy="42" r="3" fill="#FF9EAA"/>
        <path d="M 50 53 C 37 53, 28 58, 28 72 L 28 90 C 28 90, 40 86, 50 86 C 60 86, 72 90, 72 90 L 72 72 C 72 58, 63 53, 50 53 Z" fill="#5B6CFF"/>
      </svg>
    )
  },
  { 
    name: 'Neurologist',
    icon: (
      <svg className="w-full h-full" viewBox="0 0 100 100">
        <circle cx="50" cy="40" r="18" fill="#5B6CFF"/>
        <path d="M 40 35 Q 42 30, 45 35 M 55 35 Q 57 30, 60 35" stroke="white" strokeWidth="2" fill="none"/>
        <circle cx="43" cy="42" r="2" fill="white"/>
        <circle cx="57" cy="42" r="2" fill="white"/>
        <path d="M 50 60 C 35 60, 25 66, 25 80 L 25 95 C 25 95, 40 90, 50 90 C 60 90, 75 95, 75 95 L 75 80 C 75 66, 65 60, 50 60 Z" fill="#5B6CFF"/>
      </svg>
    )
  },
  { 
    name: 'Gastroenterologist',
    icon: (
      <svg className="w-full h-full" viewBox="0 0 100 100">
        <circle cx="50" cy="35" r="15" fill="#5B6CFF"/>
        <path d="M 50 52 C 35 52, 25 58, 25 75 L 25 95 C 25 95, 40 90, 50 90 C 60 90, 75 95, 75 95 L 75 75 C 75 58, 65 52, 50 52 Z" fill="#5B6CFF"/>
        <path d="M 45 68 Q 50 70, 55 68 Q 55 73, 50 75 Q 45 73, 45 68 Z" fill="white"/>
      </svg>
    )
  },
];

const SpecialityMenu = () => {
  const navigate = useNavigate();

  const handleSpecialityClick = (speciality) => {
    navigate('/doctors', { state: { speciality: speciality.name } });
  };

  return (
    <div className="py-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-bold text-textPrimary mb-3">
          Find by Speciality
        </h2>
        <p className="text-textMuted text-sm max-w-2xl mx-auto">
          Simply browse through our extensive list of trusted doctors,<br />
          schedule your appointment hassle-free.
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
        {specialities.map((speciality, index) => (
          <div
            key={index}
            onClick={() => handleSpecialityClick(speciality)}
            className="flex flex-col items-center cursor-pointer transition-all duration-300 hover:-translate-y-2 w-28"
          >
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-100 to-blue-50 flex items-center justify-center mb-3 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-16 h-16">
                {speciality.icon}
              </div>
            </div>
            <p className="text-xs font-medium text-textPrimary text-center leading-tight">
              {speciality.name}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SpecialityMenu;
