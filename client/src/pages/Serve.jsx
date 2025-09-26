import React, { useState } from 'react'

export default function Serve() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', area: '', bio: '' })
  const [sent, setSent] = useState(false)

  function submit(e) {
    e.preventDefault()
    console.log(form)
    setSent(true)
  }

  const serviceAreas = [
    {
      title: "Worship & Creative Arts",
      description: "Lead congregation in worship through music, vocals, and creative expressions",
      icon: "🎵",
      roles: ["Singers", "Musicians", "Sound Technicians", "Projection Team"]
    },
    {
      title: "Children's Ministry",
      description: "Invest in the next generation by teaching and caring for children",
      icon: "👶",
      roles: ["Teachers", "Helpers", "Event Coordinators", "Nursery Care"]
    },
    {
      title: "Youth Ministry",
      description: "Mentor and guide teenagers in their faith journey",
      icon: "👦",
      roles: ["Youth Leaders", "Mentors", "Event Planners", "Small Group Leaders"]
    },
    {
      title: "Hospitality & Ushering",
      description: "Create a welcoming environment for visitors and members",
      icon: "🤝",
      roles: ["Greeters", "Ushers", "Welcome Team", "Information Desk"]
    },
    {
      title: "Outreach & Evangelism",
      description: "Reach out to the community with the love of Christ",
      icon: "🌍",
      roles: ["Community Outreach", "Evangelism", "Missions", "Social Justice"]
    },
    {
      title: "Technical & Media",
      description: "Support services through technology and media production",
      icon: "📹",
      roles: ["Sound Engineers", "Video Production", "Live Streaming", "Photography"]
    },
    {
      title: "Prayer Ministry",
      description: "Intercede for the church and its members",
      icon: "🙏",
      roles: ["Prayer Warriors", "Intercessors", "Prayer Chain Coordinators"]
    },
    {
      title: "Administration & Support",
      description: "Ensure smooth operations behind the scenes",
      icon: "💼",
      roles: ["Administrators", "Data Entry", "Communication", "Event Planning"]
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-900 py-32 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-blue-400 mb-6 italic">
            Serve With Us
          </h1>
          <div className="w-24 h-1 bg-blue-500 mx-auto mb-8"></div>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto leading-relaxed">
            "Each of you should use whatever gift you have received to serve others, as faithful stewards of God's grace in its various forms."
          </p>
          <p className="text-lg text-blue-300 mt-4">- 1 Peter 4:10</p>
        </div>

        {/* Importance of Serving Section */}
        <div className="bg-blue-800/20 rounded-xl p-8 mb-12 border-l-4 border-blue-400">
          <h2 className="font-serif text-3xl text-blue-300 mb-6 italic">Why Serve in God's House?</h2>
          <div className="text-blue-100 text-lg space-y-4 leading-relaxed">
            <p>
              Serving is not just about filling roles - it's about fulfilling your God-given purpose. 
              When we serve, we follow Jesus' example of humility and love, using our unique gifts 
              to build up the body of Christ and advance His kingdom.
            </p>
            <p>
              At CLICC, we believe every member is a minister. Your service transforms lives, 
              strengthens our community, and brings glory to God. Whether you're greeting visitors, 
              leading worship, or praying for others, you're participating in God's work in a powerful way.
            </p>
            <p className="text-blue-300 font-semibold">
              "For we are God's handiwork, created in Christ Jesus to do good works, 
              which God prepared in advance for us to do." - Ephesians 2:10
            </p>
          </div>
        </div>

        {/* Service Opportunities Grid */}
        <div className="mb-16">
          <h2 className="font-serif text-4xl text-blue-300 text-center mb-12 italic">Areas of Service</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {serviceAreas.map((area, index) => (
              <div key={index} className="bg-blue-800/20 rounded-xl p-6 border border-blue-700/30 hover:border-blue-400/50 transition-all duration-300 h-full">
                <div className="text-4xl mb-4 text-center">{area.icon}</div>
                <h3 className="font-serif text-xl text-blue-300 mb-3 text-center italic">{area.title}</h3>
                <p className="text-blue-200 text-sm mb-4 text-center">{area.description}</p>
                <ul className="text-blue-100 text-xs space-y-1">
                  {area.roles.map((role, roleIndex) => (
                    <li key={roleIndex} className="flex items-center">
                      <span className="text-blue-400 mr-2">•</span>
                      {role}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Serve Form Section */}
          <div className="bg-blue-800/20 rounded-xl p-8 border-l-4 border-blue-400">
            <h2 className="font-serif text-3xl text-blue-300 mb-6 italic">Join Our Serving Team</h2>
            
            {sent ? (
              <div className="text-center py-8">
                <div className="text-green-400 text-6xl mb-4">🎉</div>
                <h3 className="font-serif text-2xl text-green-400 mb-4 italic">Thank You for Stepping Up!</h3>
                <p className="text-blue-200 text-lg mb-4">
                  We're excited about your desire to serve! Our ministry coordinator will contact you 
                  within the next few days to discuss how you can get involved.
                </p>
                <p className="text-blue-300">
                  "Your work in the Lord is not in vain." - 1 Corinthians 15:58
                </p>
                <button 
                  onClick={() => setSent(false)}
                  className="mt-6 px-6 py-3 border border-blue-400 text-blue-300 rounded-lg hover:bg-blue-400/10 transition-all duration-300"
                >
                  Serve in Another Area
                </button>
              </div>
            ) : (
              <>
                <p className="text-blue-200 mb-8">
                  Fill out the form below to express your interest in serving. We'll help match your 
                  gifts and passions with the right ministry opportunity.
                </p>
                
                <form onSubmit={submit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-blue-300 mb-2 font-semibold">Full Name</label>
                      <input 
                        className="w-full p-4 rounded-lg bg-blue-900/30 border border-blue-700/50 text-blue-100 placeholder-blue-400 focus:border-blue-400 focus:outline-none transition-all duration-300"
                        placeholder="Your full name"
                        value={form.name}
                        onChange={e => setForm({...form, name: e.target.value})}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-blue-300 mb-2 font-semibold">Phone</label>
                      <input 
                        className="w-full p-4 rounded-lg bg-blue-900/30 border border-blue-700/50 text-blue-100 placeholder-blue-400 focus:border-blue-400 focus:outline-none transition-all duration-300"
                        placeholder="+254 700 000 000"
                        value={form.phone}
                        onChange={e => setForm({...form, phone: e.target.value})}
                        required
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-blue-300 mb-2 font-semibold">Email Address</label>
                    <input 
                      className="w-full p-4 rounded-lg bg-blue-900/30 border border-blue-700/50 text-blue-100 placeholder-blue-400 focus:border-blue-400 focus:outline-none transition-all duration-300"
                      placeholder="your.email@example.com"
                      value={form.email}
                      onChange={e => setForm({...form, email: e.target.value})}
                      required
                    />
                  </div>
                  
                  <div>
                    <label className="block text-blue-300 mb-2 font-semibold">Area of Interest</label>
                    <select 
                      className="w-full p-4 rounded-lg bg-blue-900/30 border border-blue-700/50 text-blue-100 focus:border-blue-400 focus:outline-none transition-all duration-300"
                      value={form.area}
                      onChange={e => setForm({...form, area: e.target.value})}
                      required
                    >
                      <option value="">Select area you'd like to serve in</option>
                      {serviceAreas.map((area, index) => (
                        <option key={index} value={area.title}>{area.title}</option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-blue-300 mb-2 font-semibold">Your Gifts & Experience</label>
                    <textarea 
                      className="w-full p-4 rounded-lg bg-blue-900/30 border border-blue-700/50 text-blue-100 placeholder-blue-400 focus:border-blue-400 focus:outline-none transition-all duration-300 min-h-[120px]"
                      placeholder="Share any relevant experience, spiritual gifts, or passions you have..."
                      value={form.bio}
                      onChange={e => setForm({...form, bio: e.target.value})}
                    />
                  </div>
                  
                  <button 
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-300 flex items-center justify-center space-x-2"
                  >
                    <span>🤝</span>
                    <span>Submit Serving Interest</span>
                  </button>
                </form>
              </>
            )}
          </div>

          {/* Benefits of Serving */}
          <div className="space-y-8">
            <div className="bg-blue-800/20 rounded-xl p-6 border border-blue-700/30">
              <h3 className="font-serif text-2xl text-blue-300 mb-4 italic">Benefits of Serving</h3>
              <ul className="text-blue-100 space-y-3">
                <li className="flex items-start space-x-3">
                  <span className="text-blue-400 text-xl">✨</span>
                  <span><strong>Spiritual Growth:</strong> Deepen your relationship with God through service</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-blue-400 text-xl">👥</span>
                  <span><strong>Community:</strong> Build meaningful relationships with fellow believers</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-blue-400 text-xl">💪</span>
                  <span><strong>Purpose:</strong> Discover and use your God-given gifts</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-blue-400 text-xl">🎯</span>
                  <span><strong>Impact:</strong> Make an eternal difference in people's lives</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-blue-400 text-xl">😊</span>
                  <span><strong>Joy:</strong> Experience the fulfillment of serving others</span>
                </li>
              </ul>
            </div>

            <div className="bg-blue-800/20 rounded-xl p-6 border border-blue-700/30">
              <h3 className="font-serif text-2xl text-blue-300 mb-4 italic">Next Steps After Sign-up</h3>
              <ol className="text-blue-100 space-y-3">
                <li className="flex items-start space-x-3">
                  <span className="text-blue-400 font-bold">1.</span>
                  <span>Ministry coordinator contact within 3 days</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-blue-400 font-bold">2.</span>
                  <span>Informal conversation about your interests</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-blue-400 font-bold">3.</span>
                  <span>Orientation and training session</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-blue-400 font-bold">4.</span>
                  <span>Start serving with a mentor</span>
                </li>
              </ol>
            </div>

            <div className="bg-blue-800/20 rounded-xl p-6 border border-blue-700/30">
              <h3 className="font-serif text-2xl text-blue-300 mb-4 italic">Questions?</h3>
              <p className="text-blue-200 mb-4">
                Not sure where you fit? We'll help you discover your serving sweet spot!
              </p>
              <div className="text-center">
                <p className="text-blue-300 font-semibold">Contact our Ministry Coordinator</p>
                <p className="text-blue-400">ministry@clicc.org</p>
                <p className="text-blue-400">+254 700 000 000</p>
              </div>
            </div>
          </div>
        </div>

        {/* Final Encouragement */}
        <div className="text-center mt-16">
          <blockquote className="font-serif text-xl text-blue-300 italic">
            "Whatever you do, work at it with all your heart, as working for the Lord, not for human masters."
          </blockquote>
          <p className="text-blue-200 mt-2">- Colossians 3:23</p>
        </div>
      </div>
    </div>
  )
}