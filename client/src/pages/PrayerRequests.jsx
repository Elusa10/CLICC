import React, { useState } from 'react'

export default function PrayerRequests() {
  const [form, setForm] = useState({ name: '', prayer: '' })
  const [sent, setSent] = useState(false)

  function handleSubmit(e) {
    e.preventDefault()
    // TODO: hook to backend endpoint to save prayer requests
    console.log('prayer submitted', form)
    setSent(true)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-900 py-32 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-blue-400 mb-6 italic">
            Prayer Requests
          </h1>
          <div className="w-24 h-1 bg-blue-500 mx-auto mb-8"></div>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto leading-relaxed">
            "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God."
          </p>
          <p className="text-lg text-blue-300 mt-4">- Philippians 4:6</p>
        </div>

        {/* Prayer Importance Section */}
        <div className="bg-blue-800/20 rounded-xl p-8 mb-12 border-l-4 border-blue-400">
          <h2 className="font-serif text-3xl text-blue-300 mb-6 italic">The Power of Prayer</h2>
          <div className="text-blue-100 text-lg space-y-4 leading-relaxed">
            <p>
              Prayer is our direct line to God - a sacred conversation where we can pour out our hearts, 
              seek guidance, find comfort, and experience the peace that surpasses all understanding. 
              It's in these moments of connection that miracles happen and burdens are lifted.
            </p>
            <p>
              Our pastoral team, led by <span className="text-blue-300 font-semibold">Pastor Stanley Busolo Ajega</span>, 
              is committed to standing with you in prayer. Whether you're facing challenges, celebrating victories, 
              or simply need spiritual support, we believe in the transformative power of prayer to bring healing, 
              breakthrough, and divine intervention.
            </p>
            <p className="text-blue-300 font-semibold">
              "Therefore confess your sins to each other and pray for each other so that you may be healed. 
              The prayer of a righteous person is powerful and effective." - James 5:16
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Prayer Form Section */}
          <div className="bg-blue-800/20 rounded-xl p-8 border-l-4 border-blue-400">
            <h2 className="font-serif text-3xl text-blue-300 mb-6 italic">Share Your Prayer Need</h2>
            
            {sent ? (
              <div className="text-center py-8">
                <div className="text-green-400 text-6xl mb-4">🙏</div>
                <h3 className="font-serif text-2xl text-green-400 mb-4 italic">Prayer Request Received</h3>
                <p className="text-blue-200 text-lg mb-4">
                  Thank you for sharing your prayer request. Our prayer team has received it and will be praying for you.
                </p>
                <p className="text-blue-300">
                  "The Lord hears when I call to him." - Psalm 4:3
                </p>
                <button 
                  onClick={() => setSent(false)}
                  className="mt-6 px-6 py-3 border border-blue-400 text-blue-300 rounded-lg hover:bg-blue-400/10 transition-all duration-300"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <>
                <p className="text-blue-200 mb-8">
                  Your prayer request is confidential and will be prayed over by our pastoral team. 
                  We believe God hears and answers prayers according to His perfect will.
                </p>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-blue-300 mb-3 font-semibold">Your Name (Optional)</label>
                    <input 
                      value={form.name} 
                      onChange={e => setForm({...form, name: e.target.value})} 
                      placeholder="Enter your name if you're comfortable"
                      className="w-full p-4 rounded-lg bg-blue-900/30 border border-blue-700/50 text-blue-100 placeholder-blue-400 focus:border-blue-400 focus:outline-none transition-all duration-300"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-blue-300 mb-3 font-semibold">Your Prayer Request</label>
                    <textarea 
                      value={form.prayer} 
                      onChange={e => setForm({...form, prayer: e.target.value})} 
                      placeholder="Share what you'd like us to pray for... (health, family, guidance, provision, healing, etc.)"
                      className="w-full p-4 rounded-lg bg-blue-900/30 border border-blue-700/50 text-blue-100 placeholder-blue-400 focus:border-blue-400 focus:outline-none transition-all duration-300 min-h-[150px]"
                      required
                    />
                  </div>
                  
                  <button 
                    type="submit"
                    className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold py-4 px-6 rounded-lg transition-all duration-300 flex items-center justify-center space-x-2"
                  >
                    <span>✝️</span>
                    <span>Send Prayer Request</span>
                  </button>
                </form>
                
                <div className="mt-6 text-center">
                  <p className="text-blue-300 text-sm">
                    All requests are treated with confidentiality and respect
                  </p>
                </div>
              </>
            )}
          </div>

          {/* Additional Prayer Information */}
          <div className="space-y-8">
            {/* Prayer Commitment */}
            <div className="bg-blue-800/20 rounded-xl p-6 border border-blue-700/30">
              <h3 className="font-serif text-2xl text-blue-300 mb-4 italic">Our Prayer Commitment</h3>
              <ul className="text-blue-100 space-y-3">
                <li className="flex items-start space-x-3">
                  <span className="text-blue-400 mt-1">•</span>
                  <span>Every request is prayed over by our pastoral team</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-blue-400 mt-1">•</span>
                  <span>Confidentiality and privacy are guaranteed</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-blue-400 mt-1">•</span>
                  <span>Weekly prayer sessions dedicated to submitted requests</span>
                </li>
                <li className="flex items-start space-x-3">
                  <span className="text-blue-400 mt-1">•</span>
                  <span>Follow-up support available if requested</span>
                </li>
              </ul>
            </div>

            {/* Prayer Types */}
            <div className="bg-blue-800/20 rounded-xl p-6 border border-blue-700/30">
              <h3 className="font-serif text-2xl text-blue-300 mb-4 italic">We Pray For</h3>
              <div className="grid grid-cols-2 gap-3 text-blue-100">
                <div className="flex items-center space-x-2">
                  <span className="text-blue-400">❤️</span>
                  <span>Healing</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-blue-400">👨‍👩‍👧‍👦</span>
                  <span>Family</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-blue-400">💼</span>
                  <span>Employment</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-blue-400">🎓</span>
                  <span>Guidance</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-blue-400">🕊️</span>
                  <span>Peace</span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-blue-400">🌟</span>
                  <span>Breakthrough</span>
                </div>
              </div>
            </div>

            {/* Emergency Prayer */}
            <div className="bg-blue-800/20 rounded-xl p-6 border border-blue-700/30">
              <h3 className="font-serif text-2xl text-blue-300 mb-4 italic">Need Immediate Prayer?</h3>
              <p className="text-blue-200 mb-4">
                For urgent prayer needs, don't hesitate to call our prayer line:
              </p>
              <div className="text-center">
                <p className="text-blue-300 font-semibold text-lg">+254 700 000 000</p>
                <p className="text-blue-400 text-sm">Available 24/7 for emergency prayer</p>
              </div>
            </div>
          </div>
        </div>

        {/* Final Encouragement */}
        <div className="text-center mt-16">
          <blockquote className="font-serif text-xl text-blue-300 italic">
            "Call to me and I will answer you and tell you great and unsearchable things you do not know."
          </blockquote>
          <p className="text-blue-200 mt-2">- Jeremiah 33:3</p>
        </div>
      </div>
    </div>
  )
}