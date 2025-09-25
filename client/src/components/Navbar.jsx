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
        ? 'bg-white shadow-lg py-2' 
        : 'bg-white/90 backdrop-blur-sm py-4'
      }
    `}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Section - Less Glowy */}
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-sm opacity-50 group-hover:opacity-70 transition-opacity duration-300"></div>
              <img 
                src="/public/Logo.png" 
                alt="CLICC Logo" 
                className="relative w-12 h-12 object-contain rounded-full shadow-lg border-2 border-white group-hover:scale-105 transition-transform duration-300"
              />
            </div>
            <div className={`
              font-bold text-2xl bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent
              transition-all duration-500
              ${scrolled ? 'text-xl' : 'text-2xl'}
            `}>
              CLICC
            </div>
          </div>

          {/* Desktop Navigation - More Visible Links */}
          <div className="hidden md:flex items-center gap-6">
            <NavLink to="/about" currentPath={location.pathname}>
              About Us
            </NavLink>
            
            {/* Enhanced Resources Dropdown - More Visible */}
            <div className="relative" ref={dropdownRef}>
              <button 
                onClick={() => setDropdownOpen(!dropdownOpen)}
                onMouseEnter={() => setDropdownOpen(true)}
                className={`
                  flex items-center gap-2 px-4 py-2 rounded-lg font-semibold transition-all duration-300
                  relative overflow-hidden
                  ${dropdownOpen || location.pathname.includes('/resources')
                    ? 'text-blue-800 bg-blue-50 shadow-md border border-blue-200' 
                    : 'text-gray-800 hover:text-blue-800 hover:bg-gray-50'
                  }
                `}
              >
                <span className="font-semibold">Resources</span>
                <svg 
                  className={`w-4 h-4 transition-transform duration-300 ${
                    dropdownOpen ? 'rotate-180' : ''
                  }`} 
                  fill="none" 
                  stroke="currentColor" 
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              {/* Enhanced Dropdown Menu - Solid Background */}
              <div className={`
                absolute right-0 mt-2 w-64 bg-white rounded-lg shadow-xl 
                border border-gray-200 overflow-hidden transition-all duration-300
                ${dropdownOpen 
                  ? 'opacity-100 visible translate-y-0' 
                  : 'opacity-0 invisible -translate-y-2'
                }
              `}>
                {/* Dropdown header */}
                <div className="p-3 bg-blue-50 border-b border-blue-100">
                  <h3 className="font-semibold text-gray-900 flex items-center gap-2">
                    <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                    </svg>
                    Resources
                  </h3>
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
                </div>
              </div>
            </div>

            <NavLink to="/give" currentPath={location.pathname}>
              Give
            </NavLink>
            
            <Link 
              to="/contact" 
              className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              Contact
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setOpen(!open)}
              className="p-2 rounded-lg bg-gray-100 border border-gray-200 hover:bg-gray-200 transition-all duration-300"
            >
              <div className="w-6 h-6 flex flex-col justify-center gap-1">
                <span className={`w-full h-0.5 bg-gray-700 rounded-full transition-all duration-300 ${open ? 'rotate-45 translate-y-1.5' : ''}`}></span>
                <span className={`w-full h-0.5 bg-gray-700 rounded-full transition-all duration-300 ${open ? 'opacity-0' : 'opacity-100'}`}></span>
                <span className={`w-full h-0.5 bg-gray-700 rounded-full transition-all duration-300 ${open ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu - Solid Background */}
      <div className={`
        md:hidden bg-white border-t border-gray-200 transition-all duration-300 overflow-hidden
        ${open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}
      `}>
        <div className="px-4 py-4 flex flex-col gap-2">
          <MobileNavLink to="/about" currentPath={location.pathname} onClick={() => setOpen(false)}>
            About Us
          </MobileNavLink>
          
          {/* Mobile Dropdown Section */}
          <div className="border-l-2 border-blue-300 pl-3 ml-1">
            <div className="text-base font-semibold text-gray-700 mb-2">Resources</div>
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

// Enhanced DropdownLink Component
function DropdownLink({ to, currentPath, icon, title, description, onClick }) {
  const isActive = currentPath === to;
  
  // Icon components based on type
  const getIcon = (iconType) => {
    switch(iconType) {
      case 'prayer':
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
          </svg>
        );
      case 'serve':
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m0 0A6 6 0 0115 21" />
          </svg>
        );
      case 'counseling':
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        );
      default:
        return (
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
        flex items-start gap-3 p-3 rounded-md transition-all duration-200 group
        ${isActive 
          ? 'bg-blue-50 text-blue-700' 
          : 'text-gray-700 hover:bg-gray-50 hover:text-blue-700'
        }
      `}
    >
      {/* Icon */}
      <div className={`
        flex items-center justify-center w-8 h-8 rounded-lg transition-all duration-200
        ${isActive 
          ? 'bg-blue-100 text-blue-600' 
          : 'bg-gray-100 text-gray-600 group-hover:bg-blue-100 group-hover:text-blue-600'
        }
      `}>
        {getIcon(icon)}
      </div>
      
      {/* Content */}
      <div className="flex-1 min-w-0">
        <div className="font-semibold text-sm">{title}</div>
        <div className="text-xs text-gray-600 mt-0.5">{description}</div>
      </div>
    </Link>
  );
}

// Enhanced NavLink Component - More Visible
function NavLink({ to, currentPath, children }) {
  const isActive = currentPath === to;
  
  return (
    <Link 
      to={to} 
      className={`
        px-4 py-2 rounded-lg font-semibold transition-all duration-200
        ${isActive 
          ? 'text-blue-800 bg-blue-50' 
          : 'text-gray-700 hover:text-blue-800 hover:bg-gray-50'
        }
      `}
    >
      {children}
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
        px-3 py-2 rounded-lg font-semibold transition-all duration-200
        ${isActive 
          ? 'bg-blue-100 text-blue-800' 
          : 'text-gray-700 hover:bg-gray-100'
        }
      `}
    >
      {children}
    </Link>
  );
}