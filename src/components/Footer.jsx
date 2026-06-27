import { Link } from 'react-router-dom';
import Logo from './Logo';

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Logo and Description */}
          <div className="col-span-1 md:col-span-1">
            <div className="mb-4">
              <Logo size="default" />
            </div>
            <p className="text-textMuted text-sm leading-relaxed">
              DocMate is committed to making healthcare access simpler by helping patients discover trusted doctors and book appointments with ease.
            </p>
          </div>

          {/* Information Links */}
          <div>
            <h3 className="font-semibold text-textPrimary mb-4">Information</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-textMuted hover:text-primary transition text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/doctors" className="text-textMuted hover:text-primary transition text-sm">
                  All Doctors
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-textMuted hover:text-primary transition text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-textMuted hover:text-primary transition text-sm">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Portals */}
          <div>
            <h3 className="font-semibold text-textPrimary mb-4">Portals</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/login" className="text-textMuted hover:text-primary transition text-sm">
                  Patient Login
                </Link>
              </li>
              <li>
                <Link to="/doctor/login" className="text-textMuted hover:text-primary transition text-sm">
                  Doctor Login
                </Link>
              </li>
              <li>
                <Link to="/admin/login" className="text-textMuted hover:text-primary transition text-sm">
                  Admin Login
                </Link>
              </li>
            </ul>
          </div>

          {/* Get in Touch */}
          <div>
            <h3 className="font-semibold text-textPrimary mb-4">Get in Touch</h3>
            <ul className="space-y-2">
              <li className="text-textMuted text-sm">
                +91-98765-43210
              </li>
              <li className="text-textMuted text-sm">
                support@docmate.com
              </li>
              <li className="mt-4">
                <h4 className="font-medium text-textPrimary mb-2 text-sm">Careers at DocMate</h4>
                <button className="text-primary hover:text-blue-600 transition text-sm font-medium">
                  Explore Jobs →
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-200 mt-8 pt-8 text-center">
          <p className="text-textMuted text-sm">
            Copyright 2026 © DocMate - All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
