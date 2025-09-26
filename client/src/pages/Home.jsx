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
      image: "/public/man1.jpg",
      description: "With over 20 years of ministry experience, Pastor John brings a passion for teaching God's word and nurturing spiritual growth. His visionary leadership has guided our church through seasons of transformation and expansion.",
      verse: "Jeremiah 29:11"
    },
    {
      name: "Pastor Jane Smith",
      role: "Associate Pastor",
      image: "/public/man2.jpg",
      description: "Pastor Jane specializes in community outreach and discipleship programs. Her compassionate heart and organizational skills have strengthened our church's impact in the local community.",
      verse: "Matthew 5:16"
    },
    {
      name: "Elder Michael Johnson",
      role: "Head of Ministries",
      image: "/public/man3.jpg",
      description: "Elder Michael oversees all church ministries with wisdom and dedication. His commitment to servant leadership has been instrumental in developing our various outreach programs.",
      verse: "1 Peter 4:10"
    },
    {
      name: "Deacon Sarah Williams",
      role: "Women's Ministry Leader",
      image: "/public/woman.jpg",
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

      {/* Hero Section - ENHANCED */}
<section className="relative h-screen min-h-[800px] flex items-center justify-center overflow-hidden w-full">
  {/* Background with Enhanced Overlay */}
  <div 
    className="absolute inset-0 w-full h-full bg-cover bg-center"
    style={{ 
      backgroundImage: "url('/public/back2.jpg')",
    }}
  >
    <div className="absolute inset-0 w-full h-full bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
    {/* Animated Gradient Overlay */}
    <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-purple-900/15 to-indigo-900/25 animate-gradient-shift"></div>
  </div>

  {/* Hero Content - ENHANCED */}
  <div className={`relative z-10 text-center text-white w-full px-4 max-w-7xl mx-auto transform transition-all duration-1000 ${
    loaded ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
  }`}>
    
    {/* Enhanced Church Logo */}
    <div className="flex justify-center mb-12">
      <div className="relative group">
        {/* Animated glow effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-blue-400/40 to-purple-400/40 rounded-full blur-3xl group-hover:blur-4xl transition-all duration-1000 opacity-70"></div>
        
        {/* Logo container */}
        <div className="relative bg-white/10 backdrop-blur-md rounded-full p-4 border border-white/20 shadow-2xl">
          <img 
            src="/public/Logo.png" 
            alt="Christ is Life Cornerstone Chapel Logo" 
            className="w-20 h-20 md:w-24 md:h-24 object-contain rounded-full"
          />
        </div>
      </div>
    </div>

    {/* Enhanced Main Heading */}
    <div className="mb-8">
      <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl font-light leading-[0.9] mb-6 tracking-tight">
        <span className="bg-gradient-to-r from-white via-blue-50 to-purple-100 bg-clip-text text-transparent relative inline-block">
          Christ is Life
          {/* Enhanced underline */}
          <span className="absolute bottom-2 left-0 w-full h-1 bg-gradient-to-r from-blue-400/80 via-purple-400/80 to-blue-400/80 transform scale-x-75"></span>
        </span>
      </h1>
      <div className="relative">
        <span className="text-3xl md:text-4xl lg:text-5xl font-light italic text-blue-100/95 tracking-wider">
          Cornerstone Chapel
        </span>
        {/* Decorative cross */}
        <div className="absolute -right-8 top-1/2 transform -translate-y-1/2 text-blue-200/40 text-2xl">✝</div>
        <div className="absolute -left-8 top-1/2 transform -translate-y-1/2 text-blue-200/40 text-2xl">✝</div>
      </div>
    </div>

    {/* Enhanced Tagline with Better Readability */}
    <div className="relative mb-12 max-w-4xl mx-auto">
      <div className="relative z-10">
        <p className="text-2xl md:text-3xl font-light text-white/95 leading-relaxed mb-6 drop-shadow-2xl">
          A sanctuary where <span className="text-blue-200 font-medium">faith is nurtured</span>,{' '}
          <span className="text-purple-200 font-medium">hope is restored</span>, and{' '}
          <span className="text-indigo-200 font-medium">lives are transformed</span>
        </p>
        <p className="text-xl md:text-2xl text-blue-100/90 italic font-light">
          through the power of God's everlasting grace
        </p>
      </div>
      
      {/* Enhanced decorative elements */}
      <div className="absolute -left-20 top-1/4 w-3 h-3 bg-blue-400/40 rounded-full blur-sm animate-pulse"></div>
      <div className="absolute -right-20 bottom-1/4 w-4 h-4 bg-purple-400/30 rounded-full blur-sm animate-pulse delay-1000"></div>
      <div className="absolute left-1/4 -bottom-8 w-2 h-2 bg-indigo-400/50 rounded-full blur-sm animate-pulse delay-500"></div>
    </div>

    {/* Enhanced CTA Section with Glassy Liquid Effect */}
<div className="flex flex-col sm:flex-row gap-6 justify-center items-center w-full">
  {/* Visit Us Button - Glass Liquid */}
  <Link 
    to="/visit" 
    className="group relative overflow-hidden px-12 py-6 rounded-full font-bold text-white text-xl shadow-2xl transform hover:scale-105 transition-all duration-300 w-full sm:w-auto min-w-[240px] border-2 border-white/20 backdrop-blur-md bg-white/5"
  >
    {/* Transparent Base */}
    <div className="absolute inset-0 bg-gradient-to-r from-white/10 via-white/5 to-white/10 opacity-20"></div>

    {/* Liquid Movement Effect */}
    <div className="absolute inset-0 opacity-30">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 animate-liquid-flow"></div>
    </div>

    {/* Ripple Effects */}
    <div className="absolute inset-0 overflow-hidden rounded-full">
      <div className="absolute -inset-4 bg-gradient-to-r from-white/10 via-white/20 to-white/10 rounded-full animate-pulse-slow"></div>
      <div className="absolute -inset-8 bg-gradient-to-r from-white/5 via-white/10 to-white/5 rounded-full animate-pulse-slower"></div>
    </div>

    {/* Wave-like Shine */}
    <div className="absolute inset-0 overflow-hidden rounded-full">
      <div className="absolute -inset-full top-0 transform skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent group-hover:animate-shine-wave transition-all duration-2000"></div>
    </div>

    {/* Main content */}
    <span className="relative z-10 flex items-center justify-center gap-3 text-lg drop-shadow-lg">
      Visit Us Today
    </span>
  </Link>

  {/* Accept Christ Button - Glass Liquid */}
  <Link 
    to="/jesus" 
    className="group relative overflow-hidden px-10 py-5 rounded-full font-semibold text-white text-lg shadow-2xl transform hover:scale-105 transition-all duration-300 w-full sm:w-auto min-w-[200px] border-2 border-white/20 backdrop-blur-md bg-white/5"
  >
    {/* Transparent Base */}
    <div className="absolute inset-0 bg-gradient-to-r from-white/10 via-white/5 to-white/10 opacity-20"></div>

    {/* Liquid Movement Effect */}
    <div className="absolute inset-0 opacity-30">
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 animate-liquid-flow"></div>
    </div>

    {/* Ripple Effects */}
    <div className="absolute inset-0 overflow-hidden rounded-full">
      <div className="absolute -inset-4 bg-gradient-to-r from-white/10 via-white/20 to-white/10 rounded-full animate-pulse-slow"></div>
      <div className="absolute -inset-8 bg-gradient-to-r from-white/5 via-white/10 to-white/5 rounded-full animate-pulse-slower"></div>
    </div>

    {/* Wave-like Shine */}
    <div className="absolute inset-0 overflow-hidden rounded-full">
      <div className="absolute -inset-full top-0 transform skew-x-12 bg-gradient-to-r from-transparent via-white/40 to-transparent group-hover:animate-shine-wave transition-all duration-2000"></div>
    </div>

    <span className="relative z-10 flex items-center justify-center gap-2 drop-shadow-lg">
      Accept Christ
      <svg className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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

      {/* Ministries Section - Enhanced */}
<section className="relative py-24 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 w-full overflow-hidden">
  {/* Animated background elements */}
  <div className="absolute inset-0 opacity-10">
    <div className="absolute top-10 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
    <div className="absolute top-40 right-20 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"></div>
    <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-4000"></div>
  </div>

  <div className="relative w-full px-4 max-w-7xl mx-auto">
    <div className="text-center mb-16">
      <span className="inline-block px-4 py-1 bg-white/10 rounded-full text-blue-200 text-sm font-semibold mb-4 backdrop-blur-sm">
        Get Involved
      </span>
      <h2 className="font-serif text-5xl md:text-6xl text-white mb-4 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
        Our Ministries
      </h2>
      <p className="text-xl text-blue-200 max-w-2xl mx-auto">
        Discover your place in our community where every generation finds purpose and connection
      </p>
    </div>
    
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 w-full">
      {[
        {
          title: "Men's Ministry",
          description: "A brotherhood devoted to spiritual growth, mentoring, and leadership development through Christ-centered fellowship.",
          image: "/public/men.jpg",
          gradient: "from-blue-600 to-cyan-600",
          stats: "150+ Members"
        },
        {
          title: "Ladies' Ministry",
          description: "A vibrant community where women are encouraged, equipped, and empowered in their faith journey and daily lives.",
          image: "/public/women.jpg",
          gradient: "from-purple-600 to-pink-600",
          stats: "200+ Women"
        },
        {
          title: "Youth & Children",
          description: "Engaging, age-appropriate programs that build strong spiritual foundations from early childhood through youth.",
          image: "/public/youth.jpg",
          gradient: "from-green-600 to-teal-600",
          stats: "Weekly Programs"
        }
      ].map((ministry, index) => (
        <div 
          key={ministry.title}
          className="group relative overflow-hidden rounded-3xl bg-white/5 backdrop-blur-lg border border-white/10 hover:border-white/30 transition-all duration-700 hover:transform hover:scale-105 w-full"
        >
          {/* Gradient overlay */}
          <div className={`absolute inset-0 bg-gradient-to-br ${ministry.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}></div>
          
          {/* Icon badge */}
          <div className="absolute top-6 right-6 z-10 text-3xl opacity-80 group-hover:scale-110 transition-transform duration-300">
            {ministry.icon}
          </div>
          
          <div className="relative h-60 overflow-hidden w-full">
            <img 
              src={ministry.image} 
              alt={ministry.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300"></div>
          </div>
          
          <div className="relative p-8 w-full">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-serif text-2xl font-bold text-white">{ministry.title}</h3>
            </div>
            <p className="text-blue-100 text-base leading-relaxed mb-4">{ministry.description}</p>
            <div className="flex items-center justify-between">
              <span className="text-sm text-blue-300 font-medium">{ministry.stats}</span>
              <button className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-full text-sm font-semibold transition-all duration-300 group-hover:translate-x-1">
                Learn More →
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  </div>
</section>

{/* Reaching Out Section - Enhanced */}
<section className="relative py-24 bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50 w-full overflow-hidden">
  {/* Decorative elements */}
  <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-blue-200 to-transparent rounded-full -translate-y-32 translate-x-32"></div>
  <div className="absolute bottom-0 left-0 w-80 h-80 bg-gradient-to-tr from-purple-200 to-transparent rounded-full translate-y-32 -translate-x-32"></div>

  <div className="relative w-full px-4 max-w-6xl mx-auto">
    <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 w-full relative overflow-hidden border border-white/20">
      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(circle_at_1px_1px,#000_1px,transparent_0)] bg-[length:20px_20px]"></div>
      
      <div className="flex flex-col lg:flex-row items-center gap-10 w-full relative">
        <div className="lg:w-2/5 w-full">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl w-full group">
            <img 
              src="/public/reach.jpg" 
              alt="Reaching Out" 
              className="w-full h-72 md:h-96 object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            {/* Floating badge */}
            <div className="absolute top-4 left-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg">
              Making an Impact
            </div>
          </div>
        </div>
        
        <div className="lg:w-3/5 w-full">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></div>
            <span className="text-blue-600 font-semibold text-sm uppercase tracking-wide">Global Mission</span>
          </div>
          
          <h2 className="font-serif text-4xl md:text-5xl text-gray-900 mb-6 w-full bg-gradient-to-r from-gray-900 to-blue-900 bg-clip-text text-transparent">
            Reaching Every Corner
          </h2>
          
          <div className="space-y-4 mb-8">
            <p className="text-lg text-gray-700 leading-relaxed">
              We are committed to <span className="font-semibold text-blue-600">missions, evangelism, and discipleship</span> — sharing the good news both locally and globally. 
            </p>
            <p className="text-lg text-gray-700 leading-relaxed">
              Our outreach programs extend God's love through practical service and spiritual guidance, touching lives in over 15 countries worldwide.
            </p>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-3 gap-4 mb-8">
            {[
              { number: "15+", label: "Countries" },
              { number: "50+", label: "Projects" },
              { number: "1000+", label: "Lives Impacted" }
            ].map((stat, index) => (
              <div key={index} className="text-center p-3 bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl border border-blue-100">
                <div className="text-2xl font-bold text-gray-900">{stat.number}</div>
                <div className="text-sm text-gray-600">{stat.label}</div>
              </div>
            ))}
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Link 
              to="/missions" 
              className="inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-xl font-semibold hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl"
            >
              Explore Our Outreach
              <span className="text-lg">→</span>
            </Link>
            <button className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-gray-700 border border-gray-300 rounded-xl font-semibold hover:bg-gray-50 transition-all duration-300">
              📅 Join Next Mission
            </button>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

      {/* Our Services Section - Clean Professional */}
<section className="relative py-24 bg-gradient-to-br from-gray-900 via-blue-900 to-purple-900 w-full overflow-hidden">
  {/* Animated background elements */}
  <div className="absolute inset-0 opacity-10">
    <div className="absolute top-10 left-10 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse"></div>
    <div className="absolute top-40 right-20 w-96 h-96 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-2000"></div>
    <div className="absolute bottom-20 left-1/3 w-80 h-80 bg-indigo-300 rounded-full mix-blend-multiply filter blur-xl animate-pulse animation-delay-4000"></div>
  </div>

  <div className="relative w-full px-4 max-w-6xl mx-auto">
    <div className="text-center mb-16">
      <span className="inline-block px-4 py-2 bg-white/10 rounded-full text-blue-300 text-sm font-semibold mb-4 border border-white/10">
        Join Us This Week
      </span>
      <h2 className="font-serif text-5xl md:text-6xl text-white mb-4">
        Our Services
      </h2>
      <p className="text-xl text-blue-200 max-w-2xl mx-auto">
        Experience meaningful worship, fellowship, and spiritual growth throughout the week
      </p>
    </div>
    
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 w-full">
      {[
        { 
          name: "Sunday Morning Worship", 
          time: "9:00 AM — 11:00 AM", 
          description: "A time of powerful worship and biblical teaching",
          color: "bg-blue-900",
          features: ["Live Worship Band", "Children's Program", "Fellowship Coffee"]
        },
        { 
          name: "Sunday Evening Service", 
          time: "11:00 AM — 1:00 PM", 
          description: "Evening fellowship and deeper study",
          color: "bg-blue-900",
          features: ["In-depth Bible Study", "Testimony Sharing", "Prayer Groups"]
        },
        { 
          name: "Wednesday Prayer Meeting", 
          time: "5:00 PM — 6:00 PM", 
          description: "Midweek prayer and spiritual refreshment",
          color: "bg-blue-900",
          features: ["Corporate Prayer", "Spiritual Renewal", "Personal Guidance"]
        },
        { 
          name: "Saturday Community Service", 
          time: "10:00 AM — 1:00 PM", 
          description: "Outreach and community engagement",
          color: "bg-blue-900",
          features: ["Local Outreach", "Service Projects", "Community Meals"]
        }
      ].map((service, index) => (
        <div 
          key={service.name}
          className="group relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-all duration-300 hover:transform hover:scale-[1.02] w-full"
        >
          {/* Solid color accent */}
          <div className={`absolute top-0 left-0 w-full h-1 ${service.color}`}></div>
          
          <div className="p-8 w-full">
            <div className="flex items-start gap-6 w-full">
              {/* Simple icon container */}
              <div className={`flex-shrink-0 w-16 h-16 ${service.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                </svg>
              </div>
              
              <div className="w-full">
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-3 gap-2">
                  <h3 className="text-2xl font-bold text-white">{service.name}</h3>
                  <span className="px-3 py-1 bg-white/10 text-blue-200 rounded-full text-sm font-medium">
                    {service.time}
                  </span>
                </div>
                
                <p className="text-blue-100 text-lg leading-relaxed mb-4">{service.description}</p>
                
                {/* Features list */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {service.features.map((feature, i) => (
                    <span 
                      key={i}
                      className="px-3 py-1 bg-white/5 text-blue-200 rounded-full text-xs font-medium border border-white/5"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
                
                {/* Action buttons */}
                <div className="flex items-center gap-3">
                  <button className="px-4 py-2 bg-white/10 hover:bg-white/20 text-white rounded-lg text-sm font-semibold transition-all duration-300 group-hover:translate-x-1 flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                    Add to Calendar
                  </button>
                  <button className="px-4 py-2 bg-blue-800 hover:bg-blue-900 text-white rounded-lg text-sm font-semibold transition-all duration-300 shadow-lg flex items-center gap-2">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    Get Directions
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
    
    {/* Bottom CTA */}
    <div className="text-center mt-12">
      <div className="inline-flex flex-col sm:flex-row items-center gap-6 bg-white/5 rounded-2xl p-6 border border-white/10">
        <div className="text-left">
          <h3 className="text-xl font-semibold text-white mb-1">Need More Information?</h3>
          <p className="text-blue-200">Contact us for details about any of our services</p>
        </div>
        <button className="px-6 py-3 bg-blue-800 hover:bg-blue-900 text-white rounded-lg font-semibold transition-all duration-300 shadow-lg whitespace-nowrap flex items-center gap-2">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
          </svg>
          Contact Our Team
        </button>
      </div>
    </div>
  </div>
</section>

      {/* Leadership Section - Enhanced */}
<section className="relative py-24 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 w-full overflow-hidden">
  {/* Background Elements */}
  <div className="absolute inset-0 opacity-10">
    <div className="absolute top-20 left-10 w-80 h-80 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl"></div>
    <div className="absolute bottom-10 right-20 w-96 h-96 bg-purple-300 rounded-full mix-blend-multiply filter blur-3xl"></div>
  </div>

  <div className="relative w-full px-4 max-w-6xl mx-auto">
    <div className="text-center mb-16">
      <span className="inline-block px-4 py-2 bg-white/60 backdrop-blur-sm rounded-full text-blue-700 text-sm font-semibold mb-4 border border-blue-200/50">
        Meet Our Team
      </span>
      <h2 className="font-serif text-5xl md:text-6xl text-gray-900 mb-4">
        Our Leadership
      </h2>
      <p className="text-xl text-gray-600 max-w-2xl mx-auto">
        Guided by dedicated servants who shepherd our congregation with wisdom and compassion
      </p>
    </div>

    <div className="relative w-full">
      {/* Main Leader Display */}
      <div className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-8 md:p-12 min-h-[500px] w-full border border-white/50">
        <div className="flex flex-col lg:flex-row items-center gap-12 w-full">
          {/* Profile Image */}
          <div className="lg:w-2/5 w-full flex justify-center">
            <div className="relative group">
              <div className="relative w-72 h-72 md:w-80 md:h-80 rounded-2xl overflow-hidden shadow-2xl border-4 border-white">
                <img 
                  src={leaders[currentLeader].image} 
                  alt={leaders[currentLeader].name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              {/* Floating Role Badge */}
              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                {leaders[currentLeader].role}
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="lg:w-3/5 w-full">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full"></div>
              <span className="text-blue-600 font-semibold text-sm uppercase tracking-wide">Featured Leader</span>
            </div>
            
            <h3 className="font-serif text-4xl md:text-5xl text-gray-900 mb-6 w-full bg-gradient-to-r from-gray-900 to-blue-900 bg-clip-text text-transparent">
              {leaders[currentLeader].name}
            </h3>
            
            <p className="text-gray-700 text-lg leading-relaxed mb-8">
              {leaders[currentLeader].description}
            </p>
            
            {/* Scripture Verse */}
            <div className="bg-blue-50/50 rounded-xl p-6 border border-blue-100">
              <div className="flex items-center gap-3 mb-2">
                <svg className="w-5 h-5 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                </svg>
                <span className="text-blue-600 font-semibold">Favorite Scripture</span>
              </div>
              <p className="text-gray-700 font-serif text-lg italic">"{leaders[currentLeader].verse}"</p>
            </div>

            {/* Contact Action */}
            <div className="flex gap-4 mt-8">
              <button className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl font-semibold transition-all duration-300 shadow-lg flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                </svg>
                Send Message
              </button>
              <button className="px-6 py-3 bg-white text-gray-700 border border-gray-300 hover:border-gray-400 rounded-xl font-semibold transition-all duration-300 flex items-center gap-2">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                Learn More
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Leadership Team Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
        {leaders.map((leader, index) => (
          <button
            key={leader.name}
            onClick={() => setCurrentLeader(index)}
            className={`group p-4 rounded-2xl transition-all duration-300 ${
              index === currentLeader 
                ? 'bg-white shadow-lg border-2 border-blue-500 transform scale-105' 
                : 'bg-white/50 backdrop-blur-sm border border-white/50 hover:border-blue-300/50 hover:shadow-md'
            }`}
          >
            <div className="flex flex-col items-center text-center">
              <div className={`relative mb-3 transition-transform duration-300 ${
                index === currentLeader ? 'transform scale-110' : 'group-hover:scale-105'
              }`}>
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-lg">
                  <img 
                    src={leader.image} 
                    alt={leader.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                {index === currentLeader && (
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></div>
                )}
              </div>
              <h4 className={`font-semibold text-sm mb-1 transition-colors duration-300 ${
                index === currentLeader ? 'text-blue-600' : 'text-gray-700'
              }`}>
                {leader.name.split(' ')[0]}
              </h4>
              <p className={`text-xs transition-colors duration-300 ${
                index === currentLeader ? 'text-blue-500' : 'text-gray-500'
              }`}>
                {leader.role.split(' ')[0]}
              </p>
            </div>
          </button>
        ))}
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