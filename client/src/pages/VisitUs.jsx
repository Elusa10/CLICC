import React from 'react'

export default function VisitUs() {
  const serviceTimes = [
    { day: "Sunday Worship", times: ["9:00 AM - 12:00 PM", "6:00 PM - 8:00 PM"], description: "Powerful worship and biblical teaching" },
    { day: "Wednesday Bible Study", times: ["6:00 PM - 8:00 PM"], description: "Deep dive into God's Word" },
    { day: "Friday Prayer", times: ["6:00 PM - 7:30 PM"], description: "Corporate prayer and intercession" },
    { day: "Youth Service", times: ["Saturday 4:00 PM - 6:00 PM"], description: "Dynamic worship for young people" }
  ]

  const locationInfo = [
    { icon: "📍", title: "Address", details: ["Tassia, Nairobi, Kenya", "Near Tassia Plaza"] },
    { icon: "📞", title: "Phone", details: ["+254 700 000 000", "Office Hours: Mon-Fri 8AM-5PM"] },
    { icon: "✉️", title: "Email", details: ["info@clicc.org", "We respond within 24 hours"] },
    { icon: "🚗", title: "Parking", details: ["Ample parking available", "Secure compound"] }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-900 py-32 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-blue-400 mb-6 italic">
            Visit Us
          </h1>
          <div className="w-24 h-1 bg-blue-500 mx-auto mb-8"></div>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto leading-relaxed">
            "Let us not give up meeting together, as some are in the habit of doing, but encouraging one another—and all the more as you see the Day approaching."
          </p>
          <p className="text-lg text-blue-300 mt-4">- Hebrews 10:25</p>
        </div>

        {/* Welcome Message */}
        <div className="bg-blue-800/20 rounded-xl p-8 mb-12 border-l-4 border-blue-400">
          <h2 className="font-serif text-3xl text-blue-300 mb-6 italic">You're Welcome Here!</h2>
          <div className="text-blue-100 text-lg space-y-4 leading-relaxed">
            <p>
              We're thrilled you're considering visiting Christ is Life Cornerstone Chapel! 
              Whether you're new to faith, looking for a church home, or just curious, 
              you'll find a warm, welcoming community ready to embrace you.
            </p>
            <p>
              At CLICC, you're not just a visitor—you're family. Come as you are and experience 
              the life-changing presence of God in an atmosphere of authentic worship and genuine relationships.
            </p>
            <p className="text-blue-300 font-semibold">
              "So then you are no longer strangers and aliens, but you are fellow citizens with the saints 
              and members of the household of God." - Ephesians 2:19
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          {/* Location & Map */}
          <div>
            <h2 className="font-serif text-3xl text-blue-300 mb-6 italic">Our Location</h2>
            
            {/* Location Cards */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              {locationInfo.map((item, index) => (
                <div key={index} className="bg-blue-800/20 rounded-lg p-4 border border-blue-700/30">
                  <div className="text-2xl mb-2">{item.icon}</div>
                  <h3 className="font-semibold text-blue-300 mb-2">{item.title}</h3>
                  {item.details.map((detail, idx) => (
                    <p key={idx} className="text-blue-200 text-sm">{detail}</p>
                  ))}
                </div>
              ))}
            </div>

            {/* Map Section */}
            <div className="bg-blue-800/20 rounded-xl p-6 border border-blue-700/30">
              <h3 className="font-serif text-xl text-blue-300 mb-4 italic">Find Us Here</h3>
              <div className="bg-blue-900/30 rounded-lg h-80 flex items-center justify-center border-2 border-blue-700/50">
                <div className="text-center">
                  <span className="text-5xl mb-4 block">🗺️</span>
                  <p className="text-blue-300 text-lg">Interactive Map</p>
                  <p className="text-blue-200 text-sm mt-2">Tassia, Nairobi, Kenya</p>
                  <button className="mt-4 px-6 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-all duration-300">
                    Get Directions
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Service Times */}
          <div>
            <h2 className="font-serif text-3xl text-blue-300 mb-6 italic">Service Times</h2>
            
            <div className="space-y-6">
              {serviceTimes.map((service, index) => (
                <div key={index} className="bg-blue-800/20 rounded-xl p-6 border-l-4 border-blue-400 hover:bg-blue-800/30 transition-all duration-300">
                  <h3 className="font-serif text-xl text-blue-300 mb-2 italic">{service.day}</h3>
                  <div className="space-y-2">
                    {service.times.map((time, timeIndex) => (
                      <p key={timeIndex} className="text-blue-100 font-semibold text-lg">{time}</p>
                    ))}
                  </div>
                  <p className="text-blue-200 mt-3">{service.description}</p>
                </div>
              ))}
            </div>

            {/* What to Expect */}
            <div className="bg-blue-800/20 rounded-xl p-6 mt-8 border border-blue-700/30">
              <h3 className="font-serif text-xl text-blue-300 mb-4 italic">What to Expect</h3>
              <ul className="text-blue-100 space-y-3">
                <li className="flex items-start space-x-3">
                  <span className="text-blue-400 mt-1">🎵</span>
                  <span><strong>Dynamic Worship:</strong> Engaging music that honors God</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-blue-400 mt-1">📖</span>
                  <span><strong>Biblical Teaching:</strong> Practical messages from God's Word</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-blue-400 mt-1">🤝</span>
                  <span><strong>Friendly Community:</strong> Warm welcome and genuine connections</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-blue-400 mt-1">👶</span>
                  <span><strong>Children's Ministry:</strong> Safe, fun programs for kids</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-blue-400 mt-1">☕</span>
                  <span><strong>Fellowship:</strong> Refreshments and connection after service</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* First-Time Visitor Info */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-blue-800/20 rounded-xl p-8 border border-blue-700/30">
            <h3 className="font-serif text-2xl text-blue-300 mb-4 italic">First Time Here?</h3>
            <div className="text-blue-100 space-y-4">
              <p><strong>Dress Code:</strong> Come as you are! We're casual and comfortable.</p>
              <p><strong>Duration:</strong> Services typically last about 2 hours.</p>
              <p><strong>Children:</strong> We have excellent programs for kids of all ages.</p>
              <p><strong>Accessibility:</strong> Our facility is wheelchair accessible.</p>
            </div>
          </div>
          
          <div className="bg-blue-800/20 rounded-xl p-8 border border-blue-700/30">
            <h3 className="font-serif text-2xl text-blue-300 mb-4 italic">Get Connected</h3>
            <div className="text-blue-100 space-y-4">
              <p>Visit our Welcome Center after service to:</p>
              <ul className="space-y-2 ml-4">
                <li>• Meet our pastors and leaders</li>
                <li>• Learn about small groups</li>
                <li>• Get information about serving opportunities</li>
                <li>• Receive a welcome gift</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Final Invitation */}
        <div className="text-center bg-blue-800/20 rounded-xl p-8 border-l-4 border-blue-400">
          <h2 className="font-serif text-3xl text-blue-300 mb-4 italic">We Can't Wait to Meet You!</h2>
          <p className="text-blue-200 text-lg mb-6">
            Whether you're seeking answers, looking for community, or wanting to grow in your faith, 
            there's a place for you at CLICC. Join us this Sunday and experience the difference Christ makes.
          </p>
          <div className="text-blue-300 space-y-1">
            <p className="font-semibold">Christ is Life Cornerstone Chapel</p>
            <p>Tassia, Nairobi | Sundays at 9:00 AM & 6:00 PM</p>
            <p>+254 700 000 000 | info@clicc.org</p>
          </div>
        </div>
      </div>
    </div>
  )
}