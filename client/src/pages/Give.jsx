import React from 'react'

export default function Give() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 to-slate-900 py-32 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header Section */}
        <div className="text-center mb-16">
          <h1 className="font-serif text-5xl md:text-6xl font-bold text-blue-400 mb-6 italic">
            Give Generously
          </h1>
          <div className="w-24 h-1 bg-blue-500 mx-auto mb-8"></div>
          <p className="text-xl text-blue-200 max-w-3xl mx-auto leading-relaxed">
            "Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver."
          </p>
          <p className="text-lg text-blue-300 mt-4">- 2 Corinthians 9:7</p>
        </div>

        {/* Importance of Giving Section */}
        <div className="bg-blue-800/20 rounded-xl p-8 mb-16 border-l-4 border-blue-400">
          <h2 className="font-serif text-3xl text-blue-300 mb-6 italic">The Blessing of Giving</h2>
          <div className="text-blue-100 text-lg space-y-4 leading-relaxed">
            <p>
              Giving is an act of worship that reflects our trust in God's provision. Your generous 
              contributions enable us to spread the Gospel, support our community outreach programs, 
              maintain our facilities, and continue the vital work of ministry.
            </p>
            <p>
              Through your giving, we can reach more souls for Christ, support families in need, 
              and create a lasting impact in our community. Every gift, no matter the size, 
              plays a crucial role in advancing God's kingdom.
            </p>
            <p className="text-blue-300 font-semibold">
              "Bring the whole tithe into the storehouse, that there may be food in my house. 
              Test me in this," says the Lord Almighty, "and see if I will not throw open the 
              floodgates of heaven and pour out so much blessing that there will not be room enough to store it." 
              - Malachi 3:10
            </p>
          </div>
        </div>

        {/* Payment Options Section */}
        <div className="mb-16">
          <h2 className="font-serif text-4xl text-blue-300 text-center mb-12 italic">Ways to Give</h2>
          <div className="grid md:grid-cols-2 gap-8">
            
            {/* Mpesa Option */}
            <div className="bg-blue-800/20 rounded-xl p-8 border-2 border-blue-700/30 hover:border-blue-400/50 transition-all duration-300">
              <div className="text-center mb-6">
                <div className="bg-green-500/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">📱</span>
                </div>
                <h3 className="font-serif text-2xl text-blue-300 mb-2 italic">Mpesa</h3>
                <p className="text-blue-200">Quick and convenient mobile payment</p>
              </div>
              
              <div className="bg-blue-900/30 rounded-lg p-6 mt-4">
                <h4 className="font-semibold text-blue-300 mb-3">Payment Details:</h4>
                <div className="space-y-2 text-blue-100">
                  <div className="flex justify-between">
                    <span>Paybill Number:</span>
                    <span className="font-mono">123456</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Account Number:</span>
                    <span className="font-mono">CLICC-GIVE</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Account Name:</span>
                    <span>Christ is Life Cornerstone Chapel</span>
                  </div>
                </div>
              </div>
              
              <div className="mt-4 text-sm text-blue-300">
                <p>Go to Mpesa → Lipa Na Mpesa → Paybill</p>
              </div>
            </div>

            {/* Bank Transfer Option */}
            <div className="bg-blue-800/20 rounded-xl p-8 border-2 border-blue-700/30 hover:border-blue-400/50 transition-all duration-300">
              <div className="text-center mb-6">
                <div className="bg-blue-500/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">🏦</span>
                </div>
                <h3 className="font-serif text-2xl text-blue-300 mb-2 italic">Bank Transfer</h3>
                <p className="text-blue-200">Direct bank transfer option</p>
              </div>
              
              <div className="bg-blue-900/30 rounded-lg p-6 mt-4">
                <h4 className="font-semibold text-blue-300 mb-3">Bank Details:</h4>
                <div className="space-y-3 text-blue-100">
                  <div>
                    <span className="font-semibold">Bank Name:</span>
                    <p className="font-mono mt-1">Example Bank Kenya</p>
                  </div>
                  <div>
                    <span className="font-semibold">Account Name:</span>
                    <p className="mt-1">Christ is Life Cornerstone Chapel</p>
                  </div>
                  <div>
                    <span className="font-semibold">Account Number:</span>
                    <p className="font-mono mt-1">0001234567</p>
                  </div>
                  <div>
                    <span className="font-semibold">Branch:</span>
                    <p className="mt-1">Tassia Branch</p>
                  </div>
                  <div>
                    <span className="font-semibold">SWIFT Code:</span>
                    <p className="font-mono mt-1">EXMPKENA</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Additional Information */}
        <div className="text-center bg-blue-800/20 rounded-xl p-8 border border-blue-700/30">
          <h3 className="font-serif text-2xl text-blue-300 mb-4 italic">Need Assistance?</h3>
          <p className="text-blue-200 text-lg mb-4">
            If you need help with your donation, require a receipt, or have any questions about giving, 
            please don't hesitate to reach out to us.
          </p>
          <div className="text-blue-300 space-y-1">
            <p>Email: giving@clicc.org</p>
            <p>Phone: +254 700 000 000</p>
            <p>Office Hours: Monday-Friday, 9:00 AM - 5:00 PM</p>
          </div>
        </div>

        {/* Final Scripture */}
        <div className="text-center mt-12">
          <blockquote className="font-serif text-xl text-blue-300 italic">
            "Remember this: Whoever sows sparingly will also reap sparingly, and whoever sows generously will also reap generously."
          </blockquote>
          <p className="text-blue-200 mt-2">- 2 Corinthians 9:6</p>
        </div>
      </div>
    </div>
  )
}