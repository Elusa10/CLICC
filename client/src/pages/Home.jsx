import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  const [loaded, setLoaded] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [currentLeader, setCurrentLeader] = useState(0);

  const leaders = [
    {
      name: "Pastor John Doe",
      role: "Lead Pastor",
      image: "/leaders/leadpastor.jpg",
      description: "With over 20 years of ministry experience, Pastor John brings a passion for teaching God's word and nurturing spiritual growth. His visionary leadership has guided our church through seasons of transformation and expansion.",
      verse: "Jeremiah 29:11"
    },
    {
      name: "Pastor Jane Smith",
      role: "Associate Pastor",
      image: "/leaders/pastor2.jpg",
      description: "Pastor Jane specializes in community outreach and discipleship programs. Her compassionate heart and organizational skills have strengthened our church's impact in the local community.",
      verse: "Matthew 5:16"
    },
    {
      name: "Elder Michael Johnson",
      role: "Head of Ministries",
      image: "/leaders/elder1.jpg",
      description: "Elder Michael oversees all church ministries with wisdom and dedication. His commitment to servant leadership has been instrumental in developing our various outreach programs.",
      verse: "1 Peter 4:10"
    },
    {
      name: "Deacon Sarah Williams",
      role: "Women's Ministry Leader",
      image: "/leaders/deacon1.jpg",
      description: "Deacon Sarah brings warmth and wisdom to our women's ministry. Her ability to connect with people and create meaningful fellowship opportunities has blessed countless women in our congregation.",
      verse: "Proverbs 31:25"
    }
  ];

  useEffect(() => {
    setLoaded(true);
    
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progress = (window.scrollY / totalScroll) * 100;
      setScrollProgress(progress);
    };

    const leaderInterval = setInterval(() => {
      setCurrentLeader((prev) => (prev + 1) % leaders.length);
    }, 5000);

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      clearInterval(leaderInterval);
    };
  }, [leaders.length]);

  return (
    <div className="min-h-screen w-full">
      {/* Scroll Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 bg-gray-200/20 z-40">
        <div 
          className="h-full bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        ></div>
      </div>

      {/* Hero Section - FULL WIDTH */}
      <section className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden w-full">
        {/* Background Image - FULL WIDTH */}
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center"
          style={{ 
            backgroundImage: "url('/public/background.jpg')",
          }}
        >
          <div className="absolute inset-0 w-full h-full bg-gradient-to-br from-blue-900/70 via-purple-900/50 to-indigo-900/60"></div>
          <div className="absolute inset-0 w-full h-full bg-gradient-to-t from-black/40 via-transparent to-black/30"></div>
        </div>

        {/* Hero Content - FULL WIDTH */}
        <div className={`relative z-10 text-center text-white w-full px-4 transform transition-all duration-1000 ${
          loaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          {/* Church Logo Integration */}
          <div className="flex justify-center mb-8">
            <div className="relative group">
              {/* Animated glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400/30 to-purple-400/30 rounded-full blur-2xl group-hover:blur-3xl transition-all duration-1000 opacity-60"></div>
              
              {/* Logo container with enhanced styling */}
              
                <div className="flex items-center justify-center gap-4">
                  {/* Church Logo */}
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-md opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <img 
                      src="/public/Logo.png" 
                      alt="Christ is Life Cornerstone Chapel Logo" 
                      className="relative w-16 h-16 md:w-20 md:h-20 object-contain rounded-full shadow-2xl border-2 border-white/30 group-hover:border-white/50 transition-all duration-300"
                    />
                
                </div>
              </div>
            </div>
          </div>

          {/* Main Heading with Enhanced Typography */}
          <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-light leading-tight mb-6">
            <span className="bg-gradient-to-r from-white via-blue-100 to-purple-100 bg-clip-text text-transparent relative">
              Christ is Life
              {/* Animated underline */}
              <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-32 h-0.5 bg-gradient-to-r from-blue-400 to-purple-400 opacity-60"></span>
            </span>
            <br />
            <span className="text-4xl md:text-5xl lg:text-6xl font-light italic text-blue-200 mt-4 block">
              Cornerstone Chapel
            </span>
          </h1>

          {/* Enhanced Tagline */}
          <div className="relative mb-8">
            <p className="text-xl md:text-2xl font-light text-blue-100/90 leading-relaxed max-w-4xl mx-auto relative z-10">
              A sanctuary where faith is nurtured, hope is restored, and lives are transformed 
              through the power of God's grace.
            </p>
            
            {/* Decorative elements */}
            <div className="absolute -left-10 top-1/2 transform -translate-y-1/2 w-4 h-4 bg-blue-400/30 rounded-full blur-sm"></div>
            <div className="absolute -right-10 top-1/2 transform -translate-y-1/2 w-4 h-4 bg-purple-400/30 rounded-full blur-sm"></div>
          </div>

          {/* Enhanced CTA Section */}
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12 w-full">
            <Link 
              to="/visit" 
              className="group relative overflow-hidden px-10 py-5 bg-gradient-to-r from-blue-600 via-purple-600 to-blue-700 rounded-full font-bold text-white text-lg shadow-2xl transform hover:scale-105 transition-all duration-300 w-full sm:w-auto min-w-[200px]"
            >
              {/* Animated background */}
              <div className="absolute inset-0 bg-gradient-to-r from-blue-700 via-purple-700 to-blue-800 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              {/* Main content */}
              <span className="relative z-10 flex items-center justify-center gap-3">
                Visit Us Today
                <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </span>
              
              {/* Shine effect */}
              <div className="absolute inset-0 overflow-hidden rounded-full">
                <div className="absolute -inset-full top-0 transform skew-x-12 bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-shine transition-all duration-1000"></div>
              </div>
            </Link>

            {/* Secondary CTA */}
            <Link 
              to="/about" 
              className="group relative overflow-hidden px-8 py-4 bg-white/10 backdrop-blur-md border-2 border-white/20 rounded-full font-semibold text-white shadow-xl transform hover:scale-105 transition-all duration-300 w-full sm:w-auto hover:bg-white/20 hover:border-white/30"
            >
              <span className="relative z-10 flex items-center justify-center gap-2">
                Accept Christ
                <svg className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Year's Theme Section - Distinctive Design */}
      <section 
        className="relative py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100"
      >
        {/* Decorative Elements */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-blue-200/20 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-200/20 rounded-full translate-x-1/2 translate-y-1/2 blur-3xl"></div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          {/* Section Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/80 backdrop-blur-sm rounded-full border border-blue-200/50 mb-8">
            <div className="w-2 h-2 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full animate-pulse"></div>
            <span className="text-sm font-semibold text-blue-700 uppercase tracking-wider">Focus for 2025</span>
          </div>

          {/* Theme Title */}
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl font-light text-gray-900 mb-6">
            This Year's Theme: <span className="italic text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 bg-clip-text">Grace</span>
          </h2>

          {/* Theme Description */}
          <div className="prose prose-lg mx-auto text-gray-700 leading-relaxed">
            <p className="text-xl md:text-2xl font-light mb-6">
              <em>Grace</em> is the unmerited favor of God that sustains, restores, and empowers. 
              This year, we embark on a transformative journey exploring how divine grace shapes 
              our lives, relationships, and service to others.
            </p>
            
            <blockquote className="border-l-4 border-blue-400 pl-6 my-8 text-gray-600 italic text-lg">
              "But he said to me, 'My grace is sufficient for you, for my power is made perfect in weakness.'" 
              <footer className="not-italic text-blue-600 font-semibold mt-2">— 2 Corinthians 12:9</footer>
            </blockquote>
          </div>

          {/* Interactive Elements */}
          <div className="grid md:grid-cols-3 gap-6 mt-12">
            {['Sustains', 'Restores', 'Empowers'].map((aspect, index) => (
              <div 
                key={aspect}
                className="group p-6 bg-white/60 backdrop-blur-sm rounded-2xl border border-white/50 hover:border-blue-300/50 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-xl"
              >
                <div className="text-4xl mb-4 text-blue-600 group-hover:text-purple-600 transition-colors duration-300">
                  {index + 1}.
                </div>
                <h3 className="font-serif text-xl font-semibold text-gray-800 mb-2">{aspect}</h3>
                <p className="text-gray-600 text-sm">
                  How God's grace {aspect.toLowerCase()} us in our daily walk with Christ
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Ministries Section - FULL WIDTH */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 w-full">
        <div className="w-full px-4">
          <h2 className="font-serif text-4xl md:text-5xl text-center text-white mb-12 w-full">Our Ministries</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full">
            {[
              {
                title: "Men's Ministry",
                description: "A brotherhood devoted to spiritual growth, mentoring, and leadership development through Christ-centered fellowship.",
                image: "/ministries/mens.jpg",
              },
              {
                title: "Ladies' Ministry",
                description: "A vibrant community where women are encouraged, equipped, and empowered in their faith journey and daily lives.",
                image: "/ministries/ladies.jpg",
              },
              {
                title: "Youth & Children",
                description: "Engaging, age-appropriate programs that build strong spiritual foundations from early childhood through youth.",
                image: "/ministries/youth.jpg",
              }
            ].map((ministry, index) => (
              <div 
                key={ministry.title}
                className="group relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-500 hover:transform hover:scale-105 w-full"
              >
                <div className="relative h-48 overflow-hidden w-full">
                  <img 
                    src={ministry.image} 
                    alt={ministry.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                </div>
                
                <div className="p-6 w-full">
                  <h3 className="font-serif text-xl font-semibold text-white mb-3">{ministry.title}</h3>
                  <p className="text-gray-300 text-sm leading-relaxed">{ministry.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reaching Out Section - FULL WIDTH */}
      <section className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 w-full">
        <div className="w-full px-4">
          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 w-full">
            <div className="flex flex-col lg:flex-row items-center gap-8 w-full">
              <div className="lg:w-2/5 w-full">
                <div className="rounded-2xl overflow-hidden shadow-lg w-full">
                  <img 
                    src="/ministries/reach.jpg" 
                    alt="Reaching Out" 
                    className="w-full h-64 md:h-80 object-cover hover:scale-105 transition-transform duration-500"
                  />
                </div>
              </div>
              
              <div className="lg:w-3/5 w-full">
                <h2 className="font-serif text-4xl md:text-5xl text-gray-900 mb-6 w-full">Reaching Out</h2>
                <p className="text-lg text-gray-700 leading-relaxed mb-6 w-full">
                  We are committed to missions, evangelism, and discipleship — sharing the good news both locally and globally. 
                  Our outreach programs extend God's love through practical service and spiritual guidance.
                </p>
                <Link 
                  to="/missions" 
                  className="inline-flex items-center gap-3 px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full font-semibold hover:scale-105 transition-transform duration-300 shadow-lg"
                >
                  Learn More About Our Outreach
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services Section - FULL WIDTH */}
      <section className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 w-full">
        <div className="w-full px-4">
          <h2 className="font-serif text-4xl md:text-5xl text-center text-white mb-12 w-full">Our Services</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
            {[
              { name: "Sunday Morning Worship", time: "9:00 AM — 11:00 AM", description: "A time of powerful worship and biblical teaching" },
              { name: "Sunday Evening Service", time: "11:00 AM — 1:00 PM", description: "Evening fellowship and deeper study" },
              { name: "Wednesday Prayer Meeting", time: "5:00 PM — 6:00 PM", description: "Midweek prayer and spiritual refreshment" },
              { name: "Saturday Community Service", time: "10:00 AM — 1:00 PM", description: "Outreach and community engagement" }
            ].map((service, index) => (
              <div 
                key={service.name}
                className="group bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300 hover:transform hover:scale-105 w-full"
              >
                <div className="flex items-start gap-4 w-full">
                  <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold text-lg">{index + 1}</span>
                  </div>
                  <div className="w-full">
                    <h3 className="text-xl font-semibold text-white mb-2 w-full">{service.name}</h3>
                    <p className="text-blue-200 font-medium text-lg mb-2">{service.time}</p>
                    <p className="text-gray-300 text-sm w-full">{service.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section - FULL WIDTH */}
      <section className="py-20 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 w-full">
        <div className="w-full px-4">
          <h2 className="font-serif text-4xl md:text-5xl text-center text-gray-900 mb-4 w-full">Our Leadership</h2>
          
          <div className="relative w-full">
            {/* Leader Display */}
            <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 min-h-[500px] w-full">
              <div className="flex flex-col lg:flex-row items-center gap-8 w-full">
                {/* Text Content */}
                <div className="lg:w-1/2 w-full">
                  <span className="inline-block px-4 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-semibold mb-4">
                    {leaders[currentLeader].role}
                  </span>
                  <h3 className="font-serif text-3xl md:text-4xl text-gray-900 mb-4 w-full">
                    {leaders[currentLeader].name}
                  </h3>
                  <p className="text-gray-700 text-lg leading-relaxed mb-6 w-full">
                    {leaders[currentLeader].description}
                  </p>
                  <div className="flex items-center gap-2 text-blue-600 font-semibold">
                    <span>{leaders[currentLeader].verse}</span>
                  </div>
                </div>

                {/* Profile Image */}
                <div className="lg:w-1/2 w-full flex justify-center">
                  <div className="relative">
                    <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-white shadow-2xl">
                      <img 
                        src={leaders[currentLeader].image} 
                        alt={leaders[currentLeader].name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Navigation Dots */}
            <div className="flex justify-center gap-3 mt-8 w-full">
              {leaders.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentLeader(index)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    index === currentLeader 
                      ? 'bg-gradient-to-r from-blue-600 to-purple-600 w-8' 
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}