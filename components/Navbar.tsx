
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Tours', path: '/packages' },
    { name: 'Vehicles', path: '/vehicles' },
    { name: 'Profile', path: '/profile' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Booking', path: '/booking' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-[rgb(255,255,255)] shadow-md py-2' : 'bg-[rgb(255,255,255)] shadow-md py-2 md:bg-transparent md:shadow-none md:py-4'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2">
          <span className={`text-2xl font-bold font-serif ${scrolled ? 'text-emerald-800' : 'text-emerald-800 md:text-white'}`}>
            CeylonPath
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-sm font-medium hover:text-emerald-600 transition-colors ${location.pathname === link.path ? 'text-emerald-600' : 'text-slate-700'}`}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 text-slate-700 focus:outline-none"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {isOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`md:hidden fixed inset-0 top-[60px] bg-white z-40 transition-transform duration-300 
  ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex flex-col p-6 space-y-4">

          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`text-xl font-semibold border-b border-gray-300 pb-3
        ${location.pathname === link.path ? 'text-emerald-600' : 'text-gray-900'}`}
            >
              {link.name}
            </Link>
          ))}

          <Link
            to="/booking"
            className="mt-6 bg-emerald-600 text-white text-center py-3 rounded-xl font-semibold shadow-lg shadow-emerald-200"
          >
            Book Your Tour
          </Link>

        </div>
      </div>


    </nav>
  );
};

export default Navbar;
