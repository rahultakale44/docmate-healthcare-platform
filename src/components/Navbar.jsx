import { useContext, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import Logo from './Logo';

const Navbar = () => {
  const { user, logout } = useContext(AppContext);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setShowDropdown(false);
    navigate('/');
  };

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Logo size="large" />

          {/* Desktop Navigation - Center */}
          <div className="hidden md:flex items-center space-x-8 flex-1 justify-center">
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                isActive ? "text-primary font-medium border-b-2 border-primary pb-1" : "text-textPrimary hover:text-primary transition"
              }
            >
              Home
            </NavLink>
            <NavLink 
              to="/doctors" 
              className={({ isActive }) => 
                isActive ? "text-primary font-medium border-b-2 border-primary pb-1" : "text-textPrimary hover:text-primary transition"
              }
            >
              All Doctors
            </NavLink>
            <NavLink 
              to="/about" 
              className={({ isActive }) => 
                isActive ? "text-primary font-medium border-b-2 border-primary pb-1" : "text-textPrimary hover:text-primary transition"
              }
            >
              About
            </NavLink>
            <NavLink 
              to="/contact" 
              className={({ isActive }) => 
                isActive ? "text-primary font-medium border-b-2 border-primary pb-1" : "text-textPrimary hover:text-primary transition"
              }
            >
              Contact
            </NavLink>
          </div>

          {/* Right Section */}
          <div className="flex items-center space-x-3 sm:space-x-4">
            <Link
              to="/doctor/login"
              className="hidden sm:inline-block text-sm text-textMuted hover:text-primary transition font-medium"
            >
              For Doctors
            </Link>
            <Link
              to="/admin/login"
              className="hidden sm:inline-block text-sm text-textMuted hover:text-primary transition font-medium"
            >
              Admin
            </Link>
            {!user ? (
              <Link 
                to="/login"
                className="bg-primary text-white px-6 py-2 rounded-full hover:bg-blue-600 transition font-medium"
              >
                Create Account
              </Link>
            ) : (
              <div className="relative">
                <button
                  onClick={() => setShowDropdown(!showDropdown)}
                  className="flex items-center space-x-2 focus:outline-none"
                >
                  <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center text-white font-medium">
                    {user.name?.charAt(0).toUpperCase() || 'U'}
                  </div>
                </button>

                {showDropdown && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-100 py-2">
                    <Link
                      to="/my-profile"
                      className="block px-4 py-2 text-textPrimary hover:bg-gray-50 transition"
                      onClick={() => setShowDropdown(false)}
                    >
                      My Profile
                    </Link>
                    <Link
                      to="/my-appointments"
                      className="block px-4 py-2 text-textPrimary hover:bg-gray-50 transition"
                      onClick={() => setShowDropdown(false)}
                    >
                      My Appointments
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="block w-full text-left px-4 py-2 text-textPrimary hover:bg-gray-50 transition"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="md:hidden p-2 text-textPrimary"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {showMobileMenu ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {showMobileMenu && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <NavLink 
              to="/" 
              className="block py-2 text-textPrimary hover:text-primary"
              onClick={() => setShowMobileMenu(false)}
            >
              Home
            </NavLink>
            <NavLink 
              to="/doctors" 
              className="block py-2 text-textPrimary hover:text-primary"
              onClick={() => setShowMobileMenu(false)}
            >
              All Doctors
            </NavLink>
            <NavLink 
              to="/about" 
              className="block py-2 text-textPrimary hover:text-primary"
              onClick={() => setShowMobileMenu(false)}
            >
              About
            </NavLink>
            <NavLink 
              to="/contact" 
              className="block py-2 text-textPrimary hover:text-primary"
              onClick={() => setShowMobileMenu(false)}
            >
              Contact
            </NavLink>
            <Link
              to="/doctor/login"
              className="block py-2 text-textPrimary hover:text-primary"
              onClick={() => setShowMobileMenu(false)}
            >
              For Doctors
            </Link>
            <Link
              to="/admin/login"
              className="block py-2 text-textPrimary hover:text-primary"
              onClick={() => setShowMobileMenu(false)}
            >
              Admin
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
