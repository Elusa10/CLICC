import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const location = useLocation();
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <nav className={`
      fixed top-0 inset-x-0 z-50 transition-all duration-500
      ${scrolled 
        ? 'bg-white/95 backdrop-blur-xl shadow-2xl shadow-blue-500/10 py-2' 
        : 'bg-transparent py-4'
      }
    `}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center h-16">
          {/* Logo Section - Moved slightly right with padding */}
          <div className="flex items-center gap-3 group cursor-pointer absolute left-8 sm:left-10 lg:left-12 pl-4">
            <div className="relative">
              <img 
                src="/public/Logo.png" 
                alt="CLICC Logo" 
                className="relative w-12 h-12 object-contain rounded-full border-2 border-white/20 group-hover:scale-110 transition-transform duration-300"
              />
            </div>
            <div className="font-bold text-blue-600 font-sans" style={{ fontSize: '20px', fontFamily: 'Gotham, sans-serif' }}>
              CLICC
            </div>
          </div>

          {/* Desktop Navigation - Moved further to the right */}
          <div className="hidden md:flex items-center gap-8 ml-auto mr-4">
            <NavLink to="/about" currentPath={location.pathname}>
              About Us
            </NavLink>
            
            {/* Enhanced Resources Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button 
                onClick={() => setDropdownOpen(!dropdownOpen)}
                onMouseEnter={() => setDropdownOpen(true)}
                className={`
                  flex items-center gap-2 px-4 py-2 rounded-xl font-bold transition-all duration-300
                  relative overflow-hidden group font-sans
                  ${dropdownOpen || location.pathname.includes('/resources')
                    ? 'text-blue-600 bg-blue-100/90 shadow-lg border-2 border-blue-200' 
                    : 'text-blue-600 hover:text-blue-700 hover:bg-white/20 font-semibold'
                  }
                `}
                style={{ fontSize: '20px', fontFamily: 'Gotham, sans-serif' }}
              >
                <span className="font-bold">Resources</span>
                <svg 
                  className={`w-4 h-4 transition-transform duration-300 ${
                    dropdownOpen ? 'rotate-180' : ''
                  }`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 9l-7 7-7-7" />
                </svg>
                
                {/* Animated underline */}
                <span className={`
                  absolute bottom-0 left-0 w-0 h-1 bg-blue-600
                  transition-all duration-300 group-hover:w-full
                  ${dropdownOpen ? 'w-full' : ''}
                `}></span>
              </button>
              
              {/* Enhanced Dropdown Menu */}
              <div className={`
                absolute right-0 mt-3 w-72 bg-white/98 backdrop-blur-2xl rounded-2xl shadow-2xl 
                border-2 border-blue-100 overflow-hidden transition-all duration-500
                ${dropdownOpen 
                  ? 'opacity-100 visible translate-y-0 scale-100' 
                  : 'opacity-0 invisible -translate-y-4 scale-95'
                }
              `}>
                {/* Dropdown header */}
                <div className="p-4 bg-blue-100 border-b-2 border-blue-200">
                  <h3 className="font-bold text-gray-900 flex items-center gap-2 font-sans" style={{ fontSize: '20px', fontFamily: 'Gotham, sans-serif' }}>
                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                    Resources
                  </h3>
                  <p className="text-gray-700 mt-1 font-medium font-sans" style={{ fontSize: '16px', fontFamily: 'Gotham, sans-serif' }}>Explore our services</p>
                </div>
                
                <div className="p-2">
                  <DropdownLink 
                    to="/resources/prayer" 
                    currentPath={location.pathname}
                    icon="prayer"
                    title="Prayer Requests"
                    description="Share your prayer needs"
                    onClick={() => setDropdownOpen(false)}
                  />
                  
                  <DropdownLink 
                    to="/resources/serve" 
                    currentPath={location.pathname}
                    icon="serve"
                    title="Serve"
                    description="Volunteer opportunities"
                    onClick={() => setDropdownOpen(false)}
                  />
                  
                  <DropdownLink 
                    to="/resources/counseling" 
                    currentPath={location.pathname}
                    icon="counseling"
                    title="Counseling Services"
                    description="Professional support"
                    onClick={() => setDropdownOpen(false)}
                  />

                  {/* Additional dropdown item for better spacing */}
                  <div className="px-4 py-3 mt-2 bg-gray-50 rounded-xl border-2 border-gray-200">
                    <p className="text-gray-700 text-center font-semibold font-sans" style={{ fontSize: '16px', fontFamily: 'Gotham, sans-serif' }}>
                      Need help? <span className="text-blue-600 font-bold">Contact us</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Give link with 20px font size */}
            <Link 
              to="/give" 
              className={`
                relative font-bold transition-all duration-300 px-4 py-2 rounded-full font-sans
                border-2 ${location.pathname === '/give' 
                  ? 'text-blue-600 bg-blue-100 border-blue-200 shadow-md' 
                  : 'text-blue-600 border-transparent hover:text-blue-700 hover:bg-white/20 hover:border-blue-100'
                }
              `}
              style={{ fontSize: '20px', fontFamily: 'Gotham, sans-serif' }}
            >
              Give
              {location.pathname === '/give' && (
                <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-2 h-1 bg-blue-600 rounded-full"></span>
              )}
            </Link>
            
            <Link 
              to="/contact" 
              className="px-6 py-2.5 bg-blue-800 text-white rounded-full font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300 border-2 border-white/50 font-sans"
              style={{ fontSize: '18px', fontFamily: 'Gotham, sans-serif' }}
            >
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button - Right side */}
          <div className="md:hidden ml-auto">
            <button 
              onClick={() => setOpen(!open)}
              className="p-3 rounded-2xl bg-white/20 backdrop-blur-lg border-2 border-white/30 hover:bg-white/30 transition-all duration-300"
            >
              <div className="w-6 h-6 flex flex-col justify-center gap-1">
                <span className={`w-full h-1 bg-blue-600 rounded-full transition-all duration-300 ${open ? 'rotate-45 translate-y-1.5' : ''}`}></span>
                <span className={`w-full h-1 bg-blue-600 rounded-full transition-all duration-300 ${open ? 'opacity-0' : 'opacity-100'}`}></span>
                <span className={`w-full h-1 bg-blue-600 rounded-full transition-all duration-300 ${open ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`
        md:hidden bg-white/98 backdrop-blur-xl border-t-2 border-blue-100 transition-all duration-500 overflow-hidden
        ${open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
      `}>
        <div className="px-4 py-6 flex flex-col gap-3">
          <MobileNavLink to="/about" currentPath={location.pathname} onClick={() => setOpen(false)}>
            About Us
          </MobileNavLink>
          
          {/* Mobile Dropdown Section */}
          <div className="border-l-4 border-blue-300 pl-4 ml-2">
            <div className="font-bold text-gray-700 mb-3 font-sans" style={{ fontSize: '18px', fontFamily: 'Gotham, sans-serif' }}>Resources</div>
            <MobileNavLink to="/resources/prayer" currentPath={location.pathname} onClick={() => setOpen(false)}>
              Prayer Requests
            </MobileNavLink>
            <MobileNavLink to="/resources/serve" currentPath={location.pathname} onClick={() => setOpen(false)}>
              Serve
            </MobileNavLink>
            <MobileNavLink to="/resources/counseling" currentPath={location.pathname} onClick={() => setOpen(false)}>
              Counseling Services
            </MobileNavLink>
          </div>
          
          <MobileNavLink to="/give" currentPath={location.pathname} onClick={() => setOpen(false)}>
            Give
          </MobileNavLink>
          <MobileNavLink to="/contact" currentPath={location.pathname} onClick={() => setOpen(false)}>
            Contact
          </MobileNavLink>
        </div>
      </div>
    </nav>
  );
}

// Enhanced DropdownLink Component with Icons
function DropdownLink({ to, currentPath, icon, title, description, onClick }) {
  const isActive = currentPath === to;
  
  // Icon components based on type
  const getIcon = (iconType) => {
    switch(iconType) {
      case 'prayer':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        );
      case 'serve':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m0 0A6 6 0 0115 21" />
          </svg>
        );
      case 'counseling':
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        );
      default:
        return (
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        );
    }
  };

  return (
    <Link 
      to={to} 
      onClick={onClick}
      className={`
        flex items-start gap-4 p-4 rounded-xl transition-all duration-300 group relative overflow-hidden font-sans
        border-2 ${isActive ? 'border-blue-200 bg-blue-50' : 'border-transparent hover:border-blue-100 hover:bg-gray-50'}
      `}
      style={{ fontSize: '18px', fontFamily: 'Gotham, sans-serif' }}
    >
      {/* Icon background */}
      <div className={`
        flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-300
        ${isActive 
          ? 'bg-blue-100 text-blue-600 border-2 border-blue-200' 
          : 'bg-gray-100 text-gray-700 border-2 border-gray-200 group-hover:bg-blue-100 group-hover:text-blue-600 group-hover:border-blue-200'
        }
      `}>
        {getIcon(icon)}
      </div>
      
      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className={`
          font-bold transition-colors duration-300 font-sans
          ${isActive ? 'text-blue-600' : 'text-blue-600 group-hover:text-blue-700'}
        `} style={{ fontSize: '18px', fontFamily: 'Gotham, sans-serif' }}>
          {title}
        </div>
        <div className="text-gray-700 mt-1 font-medium font-sans" style={{ fontSize: '16px', fontFamily: 'Gotham, sans-serif' }}>{description}</div>
      </div>
      
      {/* Hover effect */}
      <div className={`
        absolute inset-0 bg-blue-600/5 
        opacity-0 group-hover:opacity-100 transition-opacity duration-300
      `}></div>
    </Link>
  );
}

// Enhanced NavLink Component with better visibility
function NavLink({ to, currentPath, children }) {
  const isActive = currentPath === to;
  
  return (
    <Link 
      to={to} 
      className={`
        relative font-bold transition-all duration-300 px-4 py-2 rounded-full font-sans
        border-2 ${isActive 
          ? 'text-blue-600 bg-blue-100 border-blue-200 shadow-md' 
          : 'text-blue-600 border-transparent hover:text-blue-700 hover:bg-white/20 hover:border-blue-100'
        }
      `}
      style={{ fontSize: '20px', fontFamily: 'Gotham, sans-serif' }}
    >
      {children}
      {isActive && (
        <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-2 h-1 bg-blue-600 rounded-full"></span>
      )}
    </Link>
  );
}

// Enhanced Mobile NavLink Component
function MobileNavLink({ to, currentPath, children, onClick }) {
  const isActive = currentPath === to;
  
  return (
    <Link 
      to={to} 
      onClick={onClick}
      className={`
        px-4 py-3 rounded-2xl font-bold transition-all duration-300 font-sans
        border-2 ${isActive 
          ? 'bg-blue-600 text-white shadow-lg border-blue-300' 
          : 'text-blue-600 border-gray-200 hover:bg-blue-100 hover:text-blue-700 hover:border-blue-200'
        }
      `}
      style={{ fontSize: '18px', fontFamily: 'Gotham, sans-serif' }}
    >
      {children}
    </Link>
  );
}