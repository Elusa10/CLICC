import React, { useState } from 'react'

const services = [
  { 
    id: 'marriage', 
    title: 'Marriage Counseling', 
    desc: 'Support for married couples seeking reconciliation, communication, and growth.', 
    icon: '💑',
    verse: '"Therefore what God has joined together, let no one separate." - Mark 10:9',
    details: ['Communication skills', 'Conflict resolution', 'Reconciliation guidance', 'Marriage enrichment']
  },
  { 
    id: 'youth', 
    title: 'Youth Counseling', 
    desc: 'Guidance and mentoring for adolescents and young adults facing life transitions.', 
    icon: '👦',
    verse: '"Don\'t let anyone look down on you because you are young, but set an example for the believers." - 1 Timothy 4:12',
    details: ['Identity issues', 'Peer pressure', 'Career guidance', 'Family relationships']
  },
  { 
    id: 'family', 
    title: 'Family Counseling', 
    desc: 'Helps families navigate conflict, parenting, and relational issues.', 
    icon: '👨‍👩‍👧‍👦',
    verse: '"As for me and my household, we will serve the Lord." - Joshua 24:15',
    details: ['Parenting strategies', 'Family conflict', 'Blended families', 'Communication healing']
  },
  { 
    id: 'grief', 
    title: 'Grief Counseling', 
    desc: 'Support through loss and bereavement with pastoral care.', 
    icon: '🕊️',
    verse: '"Blessed are those who mourn, for they will be comforted." - Matthew 5:4',
    details: ['Loss of loved ones', 'Life transitions', 'Emotional support', 'Healing process']
  },
  { 
    id: 'addiction', 
    title: 'Addiction Counseling', 
    desc: 'Care and recovery support for those battling addictions.', 
    icon: '⚕️',
    verse: '"I can do all this through him who gives me strength." - Philippians 4:13',
    details: ['Recovery support', 'Accountability', 'Relapse prevention', 'Spiritual healing']
  },
  { 
    id: 'spiritual', 
    title: 'Spiritual Counseling', 
    desc: 'Pastoral guidance for spiritual struggles and growth.', 
    icon: '🙏',
    verse: '"The Lord is close to the brokenhearted and saves those who are crushed in spirit." - Psalm 34:18',
    details: ['Faith questions', 'Spiritual growth', 'Crisis of faith', 'Biblical guidance']
  }
]

export default function Counseling() {
  const [selected, setSelected] = useState(services[0].id)
  const svc = services.find(s => s.id === selected)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-900 py-32 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-blue-400 mb-6 italic">
            Counseling Services
          </h1>
          <div className="w-24 h-1 bg-blue-500 mx-auto mb-8"></div>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto leading-relaxed">
            "Come to me, all you who are weary and burdened, and I will give you rest."
          </p>
          <p className="text-lg text-blue-300 mt-4">- Matthew 11:28</p>
        </div>

        {/* Counseling Introduction */}
        <div className="bg-blue-800/20 rounded-xl p-8 mb-12 border-l-4 border-blue-400">
          <h2 className="font-serif text-3xl text-blue-300 mb-6 italic">Compassionate Pastoral Care</h2>
          <div className="text-blue-100 text-lg space-y-4 leading-relaxed">
            <p>
              At CLICC, we believe that everyone goes through challenging times, and no one should face 
              them alone. Our pastoral counseling services provide Christ-centered support, guidance, 
              and healing for individuals, couples, and families navigating life's difficulties.
            </p>
            <p>
              Led by <span className="text-blue-300 font-semibold">Pastor Stanley Busolo Ajega</span> and 
              our trained counseling team, we offer confidential, biblically-based counseling that 
              addresses both spiritual and emotional needs. All sessions are conducted with compassion, 
              professionalism, and respect for your privacy.
            </p>
            <p className="text-blue-300 font-semibold">
              "He heals the brokenhearted and binds up their wounds." - Psalm 147:3
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-12">
          {/* Services Grid */}
          <div className="lg:col-span-2">
            <h2 className="font-serif text-3xl text-blue-300 mb-6 italic">Our Counseling Services</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {services.map((service) => (
                <div 
                  key={service.id}
                  className={`bg-blue-800/20 rounded-xl p-6 border-2 cursor-pointer transition-all duration-300 hover:scale-105 ${
                    selected === service.id ? 'border-blue-400 bg-blue-800/30' : 'border-blue-700/30'
                  }`}
                  onClick={() => setSelected(service.id)}
                >
                  <div className="flex items-start space-x-4">
                    <div className="text-3xl">{service.icon}</div>
                    <div>
                      <h3 className="font-serif text-xl text-blue-300 mb-2 italic">{service.title}</h3>
                      <p className="text-blue-200 text-sm">{service.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Selected Service Details */}
          <div className="bg-blue-800/20 rounded-xl p-8 border-l-4 border-blue-400 h-fit sticky top-8">
            <div className="text-center mb-6">
              <div className="text-5xl mb-4">{svc.icon}</div>
              <h3 className="font-serif text-2xl text-blue-300 mb-2 italic">{svc.title}</h3>
            </div>
            
            <p className="text-blue-200 mb-6 text-center">{svc.desc}</p>
            
            <div className="mb-6">
              <h4 className="font-semibold text-blue-300 mb-3">Areas We Address:</h4>
              <ul className="text-blue-100 space-y-2">
                {svc.details.map((detail, index) => (
                  <li key={index} className="flex items-center">
                    <span className="text-blue-400 mr-3">•</span>
                    {detail}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="bg-blue-900/30 rounded-lg p-4 mb-6">
              <p className="text-blue-300 text-sm italic text-center">{svc.verse}</p>
            </div>
          </div>
        </div>

        {/* Counseling Process */}
        <div className="bg-blue-800/20 rounded-xl p-8 mb-12 border-l-4 border-blue-400">
          <h2 className="font-serif text-3xl text-blue-300 mb-6 italic">Our Counseling Process</h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="bg-blue-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📞</span>
              </div>
              <h3 className="font-semibold text-blue-300 mb-2">1. Initial Contact</h3>
              <p className="text-blue-200 text-sm">Reach out via phone, email, or contact form</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">👥</span>
              </div>
              <h3 className="font-semibold text-blue-300 mb-2">2. Assessment</h3>
              <p className="text-blue-200 text-sm">Initial meeting to understand your needs</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">💬</span>
              </div>
              <h3 className="font-semibold text-blue-300 mb-2">3. Counseling Sessions</h3>
              <p className="text-blue-200 text-sm">Regular meetings for support and guidance</p>
            </div>
            <div className="text-center">
              <div className="bg-blue-500/20 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🌟</span>
              </div>
              <h3 className="font-semibold text-blue-300 mb-2">4. Growth & Healing</h3>
              <p className="text-blue-200 text-sm">Ongoing support and follow-up care</p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-blue-800/20 rounded-xl p-8 border border-blue-700/30">
            <h3 className="font-serif text-2xl text-blue-300 mb-4 italic">Ready to Begin?</h3>
            <p className="text-blue-200 mb-6">
              Take the first step toward healing and restoration. Our caring team is here to walk 
              with you through whatever challenges you're facing.
            </p>
            <div className="text-blue-300 space-y-2">
              <p><strong>Email:</strong> counseling@clicc.org</p>
              <p><strong>Phone:</strong> +254 700 000 000</p>
              <p><strong>Hours:</strong> Monday-Friday, 9:00 AM - 5:00 PM</p>
            </div>
          </div>
          
          <div className="bg-blue-800/20 rounded-xl p-8 border border-blue-700/30">
            <h3 className="font-serif text-2xl text-blue-300 mb-4 italic">Confidentiality Assured</h3>
            <p className="text-blue-200 mb-4">
              Your privacy is our priority. All counseling sessions are completely confidential, 
              and your information is protected with the utmost care.
            </p>
            <ul className="text-blue-100 text-sm space-y-2">
              <li>• Licensed pastoral counselors</li>
              <li>• Biblically-based approach</li>
              <li>• Safe and welcoming environment</li>
              <li>• Flexible scheduling available</li>
            </ul>
          </div>
        </div>

        {/* Final Encouragement */}
        <div className="text-center mt-16">
          <blockquote className="font-serif text-xl text-blue-300 italic">
            "The Lord is my strength and my shield; my heart trusts in him, and he helps me."
          </blockquote>
          <p className="text-blue-200 mt-2">- Psalm 28:7</p>
        </div>
      </div>
    </div>
  )
}