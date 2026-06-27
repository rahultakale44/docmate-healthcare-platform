const Contact = () => {
  return (
    <div className="min-h-screen bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-textPrimary mb-4">Contact Us</h1>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Image/Visual */}
          <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-3xl h-96 flex items-center justify-center">
            <div className="text-center">
              <div className="w-24 h-24 bg-primary rounded-full mx-auto mb-4 flex items-center justify-center">
                <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-primary">Get in Touch</h3>
              <p className="text-textMuted mt-2">We'd love to hear from you</p>
            </div>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            {/* Our Office */}
            <div>
              <h2 className="text-xl font-bold text-textPrimary mb-4">Our Office</h2>
              <div className="space-y-3 text-textMuted">
                <p className="leading-relaxed">
                  123 Healthcare Avenue<br />
                  Medical District<br />
                  Mumbai, Maharashtra 400001<br />
                  India
                </p>
              </div>
            </div>

            {/* Contact Details */}
            <div>
              <h2 className="text-xl font-bold text-textPrimary mb-4">Contact Details</h2>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-textMuted">Phone</p>
                    <p className="font-medium text-textPrimary">+91-98765-43210</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center">
                    <svg className="w-5 h-5 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm text-textMuted">Email</p>
                    <p className="font-medium text-textPrimary">support@docmate.com</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Careers */}
            <div>
              <h2 className="text-xl font-bold text-textPrimary mb-4">Careers at DocMate</h2>
              <p className="text-textMuted mb-4 leading-relaxed">
                Join our team and help us make healthcare more accessible for everyone. We're always looking for talented individuals who share our vision.
              </p>
              <button className="bg-primary text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-600 transition inline-flex items-center space-x-2">
                <span>Explore Jobs</span>
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
