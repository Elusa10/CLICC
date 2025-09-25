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
<footer className="border-t border-gray-800 py-8">
{/* Keep footer centered */}
<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
<div className="flex items-center gap-3">
<div className="w-12 h-12 bg-gray-800 rounded-full flex items-center justify-center">LOGO</div>
<div>
<div className="font-serif text-lg">Christ is Life Cornerstone Chapel</div>
<div className="text-sm text-gray-400">Nairobi, Kenya</div>
</div>
</div>
<div className="text-sm text-gray-400">© {new Date().getFullYear()} CLICC. All rights reserved. Blessings upon you.</div>
<div className="flex gap-3">
<a href="#" aria-label="facebook" className="text-gray-400 hover:text-gold">FB</a>
<a href="#" aria-label="instagram" className="text-gray-400 hover:text-gold">IG</a>
<a href="#" aria-label="youtube" className="text-gray-400 hover:text-gold">YT</a>
</div>
</div>
</footer>
</div>
)
}