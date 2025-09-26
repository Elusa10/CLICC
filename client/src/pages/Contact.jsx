import React, { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', message: '' })
  const whatsappNumber = '254700000000' // replace with church number

  function handleSubmit(e) {
    e.preventDefault()
    const text = `Name: ${form.name}%0APhone: ${form.phone}%0AMessage: ${form.message}`
    const url = `https://wa.me/${whatsappNumber}?text=${text}`
    window.open(url, '_blank')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-900 py-32 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-blue-400 mb-6 italic">
            Get In Touch
          </h1>
          <div className="w-24 h-1 bg-blue-500 mx-auto mb-8"></div>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto leading-relaxed">
            We'd love to hear from you. Reach out to us for prayer, questions, or to learn more about our community.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid md:grid-cols-2 gap-12 items-start">
          
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="bg-blue-800/20 rounded-xl p-8 border-l-4 border-blue-400">
              <h2 className="font-serif text-3xl text-blue-300 mb-6 italic">Visit Us</h2>
              <div className="space-y-4 text-blue-100">
                <div className="flex items-start space-x-4">
                  <div className="text-blue-400 text-xl">📍</div>
                  <div>
                    <h3 className="font-semibold text-blue-300">Address</h3>
                    <p>Tassia, Nairobi, Kenya</p>
                    <p className="text-sm text-blue-200 mt-1">Near Tassia Plaza</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="text-blue-400 text-xl">📞</div>
                  <div>
                    <h3 className="font-semibold text-blue-300">Phone</h3>
                    <p>+254 700 000 000</p>
                    <p className="text-sm text-blue-200 mt-1">Monday-Friday, 8:00 AM - 5:00 PM</p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-4">
                  <div className="text-blue-400 text-xl">✉️</div>
                  <div>
                    <h3 className="font-semibold text-blue-300">Email</h3>
                    <p>info@clicc.org</p>
                    <p className="text-sm text-blue-200 mt-1">We respond within 24 hours</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Service Times */}
            <div className="bg-blue-800/20 rounded-xl p-8 border-l-4 border-blue-400">
              <h2 className="font-serif text-3xl text-blue-300 mb-6 italic">Service Times</h2>
              <div className="space-y-3 text-blue-100">
                <div className="flex justify-between">
                  <span className="font-semibold text-blue-300">Sunday Service</span>
                  <span>9:00 AM - 12:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-blue-300">Wednesday Bible Study</span>
                  <span>6:00 PM - 8:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span className="font-semibold text-blue-300">Friday Prayer</span>
                  <span>6:00 PM - 7:30 PM</span>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="bg-blue-800/20 rounded-xl p-8 border-l-4 border-blue-400">
              <h2 className="font-serif text-3xl text-blue-300 mb-6 italic">Connect With Us</h2>
              <div className="flex space-x-6">
                <a href="#" className="bg-blue-700/30 hover:bg-blue-600/50 p-4 rounded-lg transition-all duration-300">
                  <span className="text-2xl">📘</span>
                  <p className="text-blue-200 text-sm mt-2">Facebook</p>
                </a>
                <a href="#" className="bg-blue-700/30 hover:bg-blue-600/50 p-4 rounded-lg transition-all duration-300">
                  <span className="text-2xl">📷</span>
                  <p className="text-blue-200 text-sm mt-2">Instagram</p>
                </a>
                <a href="#" className="bg-blue-700/30 hover:bg-blue-600/50 p-4 rounded-lg transition-all duration-300">
                  <span className="text-2xl">📺</span>
                  <p className="text-blue-200 text-sm mt-2">YouTube</p>
                </a>
                <a href="#" className="bg-blue-700/30 hover:bg-blue-600/50 p-4 rounded-lg transition-all duration-300">
                  <span className="text-2xl">💬</span>
                  <p className="text-blue-200 text-sm mt-2">WhatsApp</p>
                </a>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-blue-800/20 rounded-xl p-8 border-l-4 border-blue-400">
            <h2 className="font-serif text-3xl text-blue-300 mb-6 italic">Send Us a Message</h2>
            <p className="text-blue-200 mb-8">
              Fill out the form below and we'll get back to you via WhatsApp as soon as possible.
            </p>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-blue-300 mb-2 font-semibold">Your Name</label>
                <input 
                  className="w-full p-4 rounded-lg bg-blue-900/30 border border-blue-700/50 text-blue-100 placeholder-blue-400 focus:border-blue-400 focus:outline-none transition-all duration-300"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={e => setForm({...form, name: e.target.value})}
                  required
                />
              </div>
              
              <div>
                <label className="block text-blue-300 mb-2 font-semibold">Phone Number</label>
                <input 
                  className="w-full p-4 rounded-lg bg-blue-900/30 border border-blue-700/50 text-blue-100 placeholder-blue-400 focus:border-blue-400 focus:outline-none transition-all duration-300"
                  placeholder="+254 700 000 000"
                  value={form.phone}
                  onChange={e => setForm({...form, phone: e.target.value})}
                  required
                />
              </div>
              
              <div>
                <label className="block text-blue-300 mb-2 font-semibold">Your Message</label>
                <textarea 
                  className="w-full p-4 rounded-lg bg-blue-900/30 border border-blue-700/50 text-blue-100 placeholder-blue-400 focus:border-blue-400 focus:outline-none transition-all duration-300 min-h-[120px]"
                  placeholder="How can we help you today?"
                  value={form.message}
                  onChange={e => setForm({...form, message: e.target.value})}
                  required
                />
              </div>
              
              <button 
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <span>📱</span>
                <span>Send via WhatsApp</span>
              </button>
            </form>
            
            <div className="mt-6 text-center">
              <p className="text-blue-300 text-sm">
                Alternatively, you can call us directly at <span className="font-semibold">+254 700 000 000</span>
              </p>
            </div>
          </div>
        </div>

        {/* Map Placeholder */}
        <div className="mt-16 bg-blue-800/20 rounded-xl p-8 border border-blue-700/30">
          <h2 className="font-serif text-3xl text-blue-300 mb-6 italic text-center">Find Our Location</h2>
          <div className="bg-blue-900/30 rounded-lg h-64 flex items-center justify-center border-2 border-blue-700/50">
            <div className="text-center">
              <span className="text-4xl mb-2 block">🗺️</span>
              <p className="text-blue-300">Interactive Map Coming Soon</p>
              <p className="text-blue-200 text-sm mt-2">We are located in Tassia, Nairobi</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}