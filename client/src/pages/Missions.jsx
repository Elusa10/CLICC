import React from 'react'

export default function Missions() {
  const missionAreas = [
    {
      title: "Missions",
      icon: "🌍",
      description: "Extending God's love beyond our walls through strategic partnerships and church planting",
      verse: '"Go and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit."',
      verseRef: "Matthew 28:19",
      programs: [
        "Church Planting Initiatives",
        "International Mission Partnerships",
        "Local Community Development",
        "Disaster Relief & Humanitarian Aid",
        "Leadership Training Programs"
      ],
      color: "from-blue-600/20 to-blue-800/20",
      border: "border-blue-400"
    },
    {
      title: "Evangelism",
      icon: "📢",
      description: "Proclaiming the Good News in our communities with love and authenticity",
      verse: '"How, then, can they call on the one they have not believed in? And how can they believe in the one of whom they have not heard?"',
      verseRef: "Romans 10:14",
      programs: [
        "Neighborhood Outreach Events",
        "Street Evangelism Teams",
        "Community Service Projects",
        "Digital Evangelism Platform",
        "Personal Evangelism Training"
      ],
      color: "from-green-600/20 to-green-800/20",
      border: "border-green-400"
    },
    {
      title: "Discipleship",
      icon: "📖",
      description: "Growing believers into mature followers of Christ through intentional relationships",
      verse: '"Therefore go and make disciples... teaching them to obey everything I have commanded you."',
      verseRef: "Matthew 28:19-20",
      programs: [
        "Small Group Bible Studies",
        "One-on-One Mentorship",
        "New Believers Classes",
        "Leadership Development",
        "Spiritual Gifts Discovery"
      ],
      color: "from-purple-600/20 to-purple-800/20",
      border: "border-purple-400"
    }
  ]

  const upcomingEvents = [
    { date: "March 15, 2025", event: "Community Outreach: Tassia Estate", type: "Evangelism" },
    { date: "April 5-6, 2025", event: "Discipleship Conference: Growing in Faith", type: "Discipleship" },
    { date: "May 2025", event: "Mission Trip: Rural Kenya Church Planting", type: "Missions" },
    { date: "Weekly", event: "Street Evangelism Training", type: "Evangelism" }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 py-32 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-blue-400 mb-6 italic">
            Missions, Evangelism & Discipleship
          </h1>
          <div className="w-24 h-1 bg-blue-500 mx-auto mb-8"></div>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto leading-relaxed">
            "Therefore go and make disciples of all nations, baptizing them in the name of the Father and of the Son and of the Holy Spirit."
          </p>
          <p className="text-lg text-blue-300 mt-4">- Matthew 28:19</p>
        </div>

        {/* Introduction */}
        <div className="bg-blue-800/20 rounded-xl p-8 mb-12 border-l-4 border-blue-400">
          <h2 className="font-serif text-3xl text-blue-300 mb-6 italic">Our Three-Fold Mission</h2>
          <div className="text-blue-100 text-lg space-y-4 leading-relaxed">
            <p>
              At CLICC, we are committed to fulfilling the Great Commission through three interconnected 
              ministries: reaching the lost through Missions, sharing the Gospel through Evangelism, and 
              nurturing believers through Discipleship. These pillars work together to transform lives 
              and impact our world for Christ.
            </p>
            <p>
              Under the leadership of <span className="text-blue-300 font-semibold">Pastor Stanley Busolo Ajega</span>, 
              we're building a movement of disciples who make disciples, extending God's kingdom from 
              Tassia to the ends of the earth.
            </p>
            <p className="text-blue-300 font-semibold">
              "But you will receive power when the Holy Spirit comes on you; and you will be my witnesses 
              in Jerusalem, and in all Judea and Samaria, and to the ends of the earth." - Acts 1:8
            </p>
          </div>
        </div>

        {/* Three Pillars Grid */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          {missionAreas.map((area, index) => (
            <div key={index} className={`bg-gradient-to-br ${area.color} rounded-xl p-6 border-l-4 ${area.border} h-full`}>
              <div className="text-center mb-4">
                <div className="text-5xl mb-4">{area.icon}</div>
                <h3 className="font-serif text-2xl text-blue-300 mb-2 italic">{area.title}</h3>
                <p className="text-blue-200 text-sm">{area.description}</p>
              </div>
              
              <div className="bg-black/20 rounded-lg p-4 mb-4">
                <p className="text-blue-300 text-sm italic">"{area.verse}"</p>
                <p className="text-blue-400 text-xs mt-2 text-right">{area.verseRef}</p>
              </div>
              
              <h4 className="font-semibold text-blue-300 mb-3">Our Programs:</h4>
              <ul className="text-blue-100 text-sm space-y-2">
                {area.programs.map((program, progIndex) => (
                  <li key={progIndex} className="flex items-center">
                    <span className="text-blue-400 mr-2">•</span>
                    {program}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Impact Stories */}
        <div className="bg-blue-800/20 rounded-xl p-8 mb-12 border-l-4 border-blue-400">
          <h2 className="font-serif text-3xl text-blue-300 mb-6 italic">Making an Impact</h2>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-4xl text-green-400 mb-2">🙏</div>
              <h3 className="font-semibold text-blue-300 mb-2">500+ Lives Transformed</h3>
              <p className="text-blue-200 text-sm">Through our evangelism efforts this year</p>
            </div>
            <div className="text-center">
              <div className="text-4xl text-yellow-400 mb-2">👥</div>
              <h3 className="font-semibold text-blue-300 mb-2">15 Small Groups</h3>
              <p className="text-blue-200 text-sm">Active discipleship communities meeting weekly</p>
            </div>
            <div className="text-center">
              <div className="text-4xl text-red-400 mb-2">🌱</div>
              <h3 className="font-semibold text-blue-300 mb-2">3 Church Plants</h3>
              <p className="text-blue-200 text-sm">Supported through our missions program</p>
            </div>
          </div>
        </div>

        {/* Upcoming Events */}
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div>
            <h2 className="font-serif text-3xl text-blue-300 mb-6 italic">Upcoming Events</h2>
            <div className="space-y-4">
              {upcomingEvents.map((event, index) => (
                <div key={index} className="bg-blue-800/20 rounded-lg p-4 border border-blue-700/30">
                  <div className="flex justify-between items-start mb-2">
                    <span className="text-blue-300 font-semibold">{event.event}</span>
                    <span className="bg-blue-600/30 text-blue-300 text-xs px-2 py-1 rounded">{event.type}</span>
                  </div>
                  <p className="text-blue-200 text-sm">📅 {event.date}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Get Involved */}
          <div className="bg-blue-800/20 rounded-xl p-6 border border-blue-700/30">
            <h2 className="font-serif text-3xl text-blue-300 mb-6 italic">Get Involved</h2>
            <div className="space-y-4">
              <div className="bg-blue-900/30 rounded-lg p-4">
                <h3 className="font-semibold text-blue-300 mb-2">Join a Ministry Team</h3>
                <p className="text-blue-200 text-sm">Be part of our evangelism, missions, or discipleship teams</p>
              </div>
              <div className="bg-blue-900/30 rounded-lg p-4">
                <h3 className="font-semibold text-blue-300 mb-2">Prayer Support</h3>
                <p className="text-blue-200 text-sm">Join our prayer warriors interceding for missions</p>
              </div>
              <div className="bg-blue-900/30 rounded-lg p-4">
                <h3 className="font-semibold text-blue-300 mb-2">Financial Partnership</h3>
                <p className="text-blue-200 text-sm">Support our missions and outreach programs</p>
              </div>
            </div>
            
            <button className="w-full mt-6 bg-blue-600 hover:bg-blue-500 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-300">
              Join the Mission
            </button>
          </div>
        </div>

        {/* Final Call to Action */}
        <div className="text-center bg-blue-800/20 rounded-xl p-8 border-l-4 border-blue-400">
          <h2 className="font-serif text-3xl text-blue-300 mb-4 italic">Be Part of God's Mission</h2>
          <p className="text-blue-200 text-lg mb-6">
            Whether you're called to go, send, or pray, there's a place for you in God's great mission. 
            Together, we can reach Nairobi and the world with the life-changing message of Jesus Christ.
          </p>
          <div className="text-blue-300 space-y-1">
            <p className="font-semibold">Contact our Missions Director</p>
            <p>missions@clicc.org | +254 700 000 000</p>
          </div>
        </div>
      </div>
    </div>
  )
}