import { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import DoctorCard from '../components/DoctorCard';
import { doctors, specialities } from '../data/doctors';

const Doctors = () => {
  const location = useLocation();
  const [selectedSpeciality, setSelectedSpeciality] = useState('');
  const [filteredDoctors, setFilteredDoctors] = useState(doctors);

  useEffect(() => {
    // Check if speciality was passed via navigation state
    if (location.state?.speciality) {
      setSelectedSpeciality(location.state.speciality);
    }
  }, [location.state]);

  useEffect(() => {
    if (selectedSpeciality) {
      setFilteredDoctors(doctors.filter(doc => doc.speciality === selectedSpeciality));
    } else {
      setFilteredDoctors(doctors);
    }
  }, [selectedSpeciality]);

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <p className="text-textMuted mb-8">
          Browse through the doctors specialist.
        </p>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <div className="lg:w-64 flex-shrink-0">
            <div className="bg-white border border-cardBorder rounded-2xl p-6 sticky top-20">
              <h3 className="font-semibold text-textPrimary mb-4">Filter by Speciality</h3>
              <div className="space-y-2">
                <button
                  onClick={() => setSelectedSpeciality('')}
                  className={`w-full text-left px-4 py-2 rounded-lg transition ${
                    selectedSpeciality === '' 
                      ? 'bg-primary text-white' 
                      : 'text-textPrimary hover:bg-gray-50'
                  }`}
                >
                  All Doctors
                </button>
                {specialities.map((speciality, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedSpeciality(speciality)}
                    className={`w-full text-left px-4 py-2 rounded-lg transition ${
                      selectedSpeciality === speciality 
                        ? 'bg-primary text-white' 
                        : 'text-textPrimary hover:bg-gray-50'
                    }`}
                  >
                    {speciality}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Doctor Grid */}
          <div className="flex-1">
            {filteredDoctors.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredDoctors.map((doctor) => (
                  <DoctorCard key={doctor.id} doctor={doctor} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="text-textMuted">No doctors found for this speciality.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Doctors;
