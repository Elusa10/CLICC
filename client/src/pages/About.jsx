import React from 'react'

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-900 py-32 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-20">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-blue-400 mb-8 italic">
            About Our Church
          </h1>
          <div className="w-24 h-1 bg-blue-500 mx-auto mb-8"></div>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto leading-relaxed">
            A home for everyone, a family in Christ, and a beacon of hope in our community.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-20">
          {/* Left Column - Story */}
          <div className="space-y-6">
            <h2 className="font-serif text-4xl text-blue-300 mb-6 italic">Our Journey</h2>
            <p className="text-lg text-blue-100 leading-relaxed">
              Christ is Life Cornerstone Chapel (CLICC) was founded in 2018 in Donholm, Nairobi, 
              with a simple yet powerful mission: to create a home where everyone can encounter 
              the life-changing love of Jesus Christ.
            </p>
            <p className="text-lg text-blue-100 leading-relaxed">
              Under the faithful leadership of our Lead Pastor, <span className="text-blue-300 font-semibold">Stanley Busolo Ajega</span>, 
              we've journeyed from humble beginnings to becoming a thriving spiritual family. 
              In 2025, we're blessed to continue our mission from our new home in Tassia, Nairobi.
            </p>
            <p className="text-lg text-blue-100 leading-relaxed">
              What began as a small gathering has grown into a vibrant community dedicated to 
              winning souls for Christ and nurturing disciples who transform their world.
            </p>
          </div>

          {/* Right Column - Image Placeholder */}
          <div className="bg-blue-800/30 rounded-xl h-96 flex items-center justify-center border-2 border-blue-700/50">
            <span className="text-blue-300 text-lg">Church Image Placeholder</span>
          </div>
        </div>

        {/* Values Section */}
        <div className="mb-20">
          <h2 className="font-serif text-4xl text-blue-300 text-center mb-16 italic">Our Core Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-blue-800/20 rounded-xl border border-blue-700/30 hover:bg-blue-800/30 transition-all duration-300">
              <div className="text-blue-400 text-4xl mb-6">✝️</div>
              <h3 className="text-xl font-semibold text-blue-200 mb-4 italic">Christ-Centered Worship</h3>
              <p className="text-blue-100">Keeping Jesus at the center of everything we do</p>
            </div>
            <div className="text-center p-8 bg-blue-800/20 rounded-xl border border-blue-700/30 hover:bg-blue-800/30 transition-all duration-300">
              <div className="text-blue-400 text-4xl mb-6">🤝</div>
              <h3 className="text-xl font-semibold text-blue-200 mb-4 italic">Authentic Community</h3>
              <p className="text-blue-100">Building genuine relationships that reflect God's love</p>
            </div>
            <div className="text-center p-8 bg-blue-800/20 rounded-xl border border-blue-700/30 hover:bg-blue-800/30 transition-all duration-300">
              <div className="text-blue-400 text-4xl mb-6">🌍</div>
              <h3 className="text-xl font-semibold text-blue-200 mb-4 italic">Kingdom Impact</h3>
              <p className="text-blue-100">Reaching our community and beyond with the Gospel</p>
            </div>
          </div>
        </div>

        {/* Mission & Vision Section */}
        <div className="grid md:grid-cols-2 gap-10 mb-20">
          <div className="bg-blue-800/20 p-10 rounded-xl border-l-4 border-blue-400 hover:bg-blue-800/30 transition-all duration-300">
            <h2 className="font-serif text-2xl text-blue-300 mb-6 italic">Our Vision</h2>
            <p className="text-blue-100 text-lg leading-relaxed">
              To be a thriving spiritual home that raises generations of passionate disciples 
              who transform every sphere of society through the power of the Gospel.
            </p>
          </div>
          <div className="bg-blue-800/20 p-10 rounded-xl border-l-4 border-blue-400 hover:bg-blue-800/30 transition-all duration-300">
            <h2 className="font-serif text-2xl text-blue-300 mb-6 italic">Our Mission</h2>
            <p className="text-blue-100 text-lg leading-relaxed">
              To lead people into a growing relationship with Jesus Christ by creating a 
              welcoming environment for worship, discipleship, and compassionate service.
            </p>
          </div>
        </div>

        {/* Motto Section */}
        <div className="text-center pt-8">
          <blockquote className="font-serif text-3xl md:text-4xl text-blue-300 italic mb-4">
            "Christ is our Cornerstone"
          </blockquote>
          <p className="text-blue-200 text-lg">Ephesians 2:20</p>
        </div>
      </div>
    </div>
  )
}