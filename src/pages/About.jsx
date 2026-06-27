import { useState } from 'react';
import doctor5 from '../assets/doctors/doctor5.jpg';

const About = () => {
  const [imageError, setImageError] = useState(false);

  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-textPrimary mb-4">About Us</h1>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
          {/* Image/Visual */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl overflow-hidden">
            {imageError ? (
              <div className="h-96 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 bg-primary rounded-full mx-auto mb-4 flex items-center justify-center">
                    <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                  </div>
                  <h3 className="text-2xl font-bold text-primary">DocMate</h3>
                  <p className="text-textMuted mt-2">Healthcare Made Simple</p>
                </div>
              </div>
            ) : (
              <img
                src={doctor5}
                alt="DocMate Healthcare Professional"
                className="w-full h-full object-cover"
                onError={() => setImageError(true)}
              />
            )}
          </div>

          {/* Text Content */}
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-textPrimary mb-4">Our Vision</h2>
              <p className="text-textMuted leading-relaxed">
                At DocMate, we believe that everyone deserves easy access to quality healthcare. Our platform connects patients with trusted doctors across various specialties, making it simple to find the right physician and schedule appointments at your convenience.
              </p>
            </div>

            <div>
              <p className="text-textMuted leading-relaxed">
                We understand that navigating healthcare can be overwhelming. That's why we've built a user-friendly platform that takes the stress out of finding and booking appointments with qualified medical professionals. Whether you need a routine check-up or specialized care, DocMate is here to help.
              </p>
            </div>
          </div>
        </div>

        {/* Why Choose Us */}
        <div className="mb-16">
          <h2 className="text-3xl font-bold text-textPrimary text-center mb-12">Why Choose Us</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Efficiency */}
            <div className="bg-white border border-cardBorder rounded-2xl p-8 text-center hover:shadow-lg transition">
              <div className="w-16 h-16 bg-blue-50 rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-textPrimary mb-3">Efficiency</h3>
              <p className="text-textMuted leading-relaxed">
                Streamlined appointment scheduling that saves you time and reduces hassle. Book appointments in minutes, not hours.
              </p>
            </div>

            {/* Convenience */}
            <div className="bg-white border border-cardBorder rounded-2xl p-8 text-center hover:shadow-lg transition">
              <div className="w-16 h-16 bg-blue-50 rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-textPrimary mb-3">Convenience</h3>
              <p className="text-textMuted leading-relaxed">
                Access healthcare on your schedule. Browse doctors, check availability, and book appointments 24/7 from anywhere.
              </p>
            </div>

            {/* Personalization */}
            <div className="bg-white border border-cardBorder rounded-2xl p-8 text-center hover:shadow-lg transition">
              <div className="w-16 h-16 bg-blue-50 rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-textPrimary mb-3">Personalization</h3>
              <p className="text-textMuted leading-relaxed">
                Find the right doctor for your specific needs. Filter by specialty, experience, and availability to match your preferences.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
