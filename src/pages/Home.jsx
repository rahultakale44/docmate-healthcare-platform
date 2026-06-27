import { useContext, useEffect } from 'react';
import Hero from '../components/Hero';
import SpecialityMenu from '../components/SpecialityMenu';
import DoctorCard from '../components/DoctorCard';
import CTA from '../components/CTA';
import { AppContext } from '../context/AppContext';

const Home = () => {
  const { doctors, loadDoctors, loading } = useContext(AppContext);

  // Load doctors on mount if not already loaded
  useEffect(() => {
    if (doctors.length === 0) {
      loadDoctors();
    }
  }, []);

  // Show only first 8 doctors on home page
  const topDoctors = doctors.slice(0, 8);

  return (
    <div className="min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero Section */}
        <Hero />

        {/* Speciality Menu */}
        <SpecialityMenu />

        {/* Top Doctors Section */}
        <div className="py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-textPrimary mb-3">
              Top Doctors to Book
            </h2>
            <p className="text-textMuted max-w-2xl mx-auto">
              Browse our trusted specialists and book your visit.
            </p>
          </div>

          {loading ? (
            <div className="text-center py-12">
              <div className="inline-block w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
              <p className="mt-4 text-textMuted">Loading doctors...</p>
            </div>
          ) : topDoctors.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {topDoctors.map((doctor) => (
                <DoctorCard key={doctor._id} doctor={doctor} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-textMuted">No doctors available</p>
            </div>
          )}
        </div>

        {/* CTA Section */}
        <CTA />
      </div>
    </div>
  );
};

export default Home;
