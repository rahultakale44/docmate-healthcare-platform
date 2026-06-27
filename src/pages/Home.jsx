import Hero from '../components/Hero';
import SpecialityMenu from '../components/SpecialityMenu';
import DoctorCard from '../components/DoctorCard';
import CTA from '../components/CTA';
import { doctors } from '../data/doctors';

const Home = () => {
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

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {topDoctors.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} />
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <CTA />
      </div>
    </div>
  );
};

export default Home;
