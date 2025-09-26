import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import About from './pages/About'
import PrayerRequests from './pages/PrayerRequests'
import Serve from './pages/Serve'
import Counseling from './pages/Counseling'
import Give from './pages/Give'
import Contact from './pages/Contact'
import VisitUs from './pages/VisitUs'
import Missions from './pages/Missions'
import { Facebook, Instagram, Youtube } from "lucide-react";

export default function App(){
return (
<div className="min-h-screen bg-gradient-to-b from-[#000000] via-[#07192e] to-[#000000] text-gray-100">
<Navbar />
{/* REMOVE the max-w-7xl mx-auto from main - let Home handle its own width */}
<main className="w-full">
<Routes>
<Route path="/" element={<Home />} />
<Route path="/about" element={<About />} />
<Route path="/resources/prayer" element={<PrayerRequests />} />
<Route path="/resources/serve" element={<Serve />} />
<Route path="/resources/counseling" element={<Counseling />} />
<Route path="/give" element={<Give />} />
<Route path="/contact" element={<Contact />} />
<Route path="/visit" element={<VisitUs />} />
<Route path="/missions" element={<Missions />} />
</Routes>
</main>
<footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-white pt-12 pb-6">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
      
      {/* Church Info - Left Column */}
      <div className="md:col-span-4 flex flex-col items-center md:items-start gap-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center overflow-hidden shadow-lg">
            <img 
              src="/public/Logo.png" 
              alt="Christ is Life Cornerstone Chapel" 
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h3 className="font-serif text-xl font-bold bg-gradient-to-r from-blue-800 to-blue-800 bg-clip-text text-transparent">
              Christ is Life Cornerstone Chapel
            </h3>
            <p className="text-blue-200 text-sm mt-1">Nairobi, Kenya</p>
          </div>
        </div>
        
        <p className="text-gray-300 text-center md:text-left leading-relaxed">
          A community of faith where Christ is the cornerstone of our lives. 
          Join us as we worship, grow, and serve together.
        </p>
        
        <div className="bg-gray-800 rounded-lg p-4 w-full">
          <p className="font-semibold text-blue-600 flex items-center gap-2">
            <i className="fas fa-clock"></i> Worship Schedule
          </p>
          <p className="text-gray-300 mt-2">Sundays @ 9:00 AM</p>
          <p className="text-gray-300 text-sm">Wednesday Bible Study @ 4:30 PM</p>
        </div>
      </div>

      {/* Quick Links - Middle Column */}
      <div className="md:col-span-4 flex flex-col items-center md:items-start gap-6">
        <h3 className="font-semibold text-lg border-b-2 border-blue-600 pb-2">Quick Links</h3>
        <div className="grid grid-cols-2 gap-4 w-full">
          <div className="space-y-3">
            <a href="#" className="block text-gray-300 hover:text-blue-300 transition-colors duration-300">
              About Us
            </a>
            <a href="#" className="block text-gray-300 hover:text-blue-300 transition-colors duration-300">
              Sermons
            </a>
            <a href="#" className="block text-gray-300 hover:text-blue-300 transition-colors duration-300">
              Events
            </a>
          </div>
          <div className="space-y-3">
            <a href="#" className="block text-gray-300 hover:text-blue-300 transition-colors duration-300">
              Ministries
            </a>
            <a href="#" className="block text-gray-300 hover:text-blue-300 transition-colors duration-300">
              Give Online
            </a>
            <a href="#" className="block text-gray-300 hover:text-blue-300 transition-colors duration-300">
              Prayer Request
            </a>
          </div>
        </div>
        
        {/* Contact Info */}
        <div className="w-full">
          <h3 className="font-semibold text-lg border-b-2 border-blue-600 pb-2 mb-3">Contact Us</h3>
          <div className="space-y-3">
            <p className="text-gray-300 flex items-center gap-2">
              <i className="fas fa-envelope text-blue-400"></i>
              <a href="mailto:info@clicc.org" className="hover:text-blue-300 transition-colors">
                info@clicc.org
              </a>
            </p>
            <p className="text-gray-300 flex items-center gap-2">
              <i className="fas fa-phone text-blue-400"></i>
              <a href="tel:+254700000000" className="hover:text-blue-300 transition-colors">
                +254 700 000 000
              </a>
            </p>
            <p className="text-gray-300 flex items-center gap-2">
              <i className="fas fa-map-marker-alt text-blue-400"></i>
              Nairobi, Kenya
            </p>
          </div>
        </div>
      </div>

      {/* Social & Newsletter - Right Column */}
      <div className="md:col-span-4 flex flex-col items-center md:items-start gap-6">
        <h3 className="font-semibold text-lg border-b-2 border-blue-600 pb-2">Stay Connected</h3>
        
        {/* Social Links */}
        <div className="w-full">
          <p className="text-gray-300 mb-3">Follow us on social media</p>
          <div className="flex gap-4">
            <a href="#" aria-label="facebook" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors duration-300">
              <i className="fab fa-facebook-f text-white"></i>
            </a>
            <a href="#" aria-label="instagram" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors duration-300">
              <i className="fab fa-instagram text-white"></i>
            </a>
            <a href="#" aria-label="youtube" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors duration-300">
              <i className="fab fa-youtube text-white"></i>
            </a>
            <a href="#" aria-label="whatsapp" className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors duration-300">
              <i className="fab fa-whatsapp text-white"></i>
            </a>
          </div>
        </div>
        
        {/* Newsletter Signup */}
        <div className="w-full">
          <p className="text-gray-300 mb-3">Subscribe to our newsletter</p>
          <div className="flex gap-2">
            <input 
              type="email" 
              placeholder="Your email address" 
              className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button className="bg-gradient-to-r from-blue-900 to-blue-900 text-white px-4 py-2 rounded-lg font-medium hover:from-blue-600 hover:to-blue-700 transition-all duration-300">
              Subscribe
            </button>
          </div>
        </div>
        
        {/* Prayer Request Button */}
        <div className="w-full mt-2">
          <button className="w-full bg-gradient-to-r from-blue-900 to-blue-900 text-white py-2 rounded-lg font-medium hover:from-blue-700 hover:to-blue-800 transition-all duration-300 flex items-center justify-center gap-2">
            <i className="fas fa-hands-praying"></i>
            Submit Prayer Request
          </button>
        </div>
      </div>
    </div>

    {/* Bottom Bar */}
    <div className="mt-12 pt-6 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
      <div>
        © {new Date().getFullYear()} Christ is Life Cornerstone Chapel. All rights reserved.
      </div>
      <div className="flex gap-6">
        <a href="#" className="hover:text-blue-300 transition-colors">Privacy Policy</a>
        <a href="#" className="hover:text-blue-300 transition-colors">Terms of Use</a>
        <a href="#" className="hover:text-blue-300 transition-colors">Sitemap</a>
      </div>
      <div className="text-blue-300 italic">
        "The Lord is my rock, my fortress and my deliverer." - Psalm 18:2
      </div>
    </div>
  </div>
</footer>
</div>
)
}