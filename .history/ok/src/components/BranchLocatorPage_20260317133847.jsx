import React from "react";

const BranchLocatorPage = () => {
  const branches = [
    {
      city: "New Delhi",
      fullAddress: "B-89/B, above 24 seven, Block B, Kalkaji, New Delhi, Delhi 110019",
      shortAddress: "Kalkaji, New Delhi",
      phone: "+91 11 2345 6789",
      email: "delhi@beautyparlour.com",
      timing: "9:00 AM - 8:00 PM",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.586636190635!2d77.258670514405!3d28.528498982456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce3e3c3c3c3c3%3A0x6b1f2c8f9a5e4d0!2sKalkaji%2C%20New%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin",
      landmark: "Above 24 Seven Store",
      color: "from-amber-500 to-orange-600",
      icon: "🏛️"
    },
    {
      city: "Bengaluru",
      fullAddress: "Building no.1 ground floor, 3 Stage, Basaveshwar Nagar, Rajaji Nagar Industrial Town, Basaveshwar Nagar, Bengaluru, Karnataka 560079",
      shortAddress: "Basaveshwar Nagar, Bengaluru",
      phone: "+91 80 4123 4567",
      email: "bangalore@beautyparlour.com",
      timing: "10:00 AM - 9:00 PM",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.985602402203!2d77.538947314304!3d12.978619090853!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3e3e3e3e3e3e%3A0x6b1f2c8f9a5e4d0!2sBasaveshwar%20Nagar%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin",
      landmark: "Near Rajaji Nagar Industrial Town",
      color: "from-blue-500 to-purple-600",
      icon: "🌿"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-purple-50">
      {/* Decorative Header with pattern */}
      <div className="relative overflow-hidden bg-[#82181A] py-16 px-4">
        {/* Decorative circles */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full translate-x-1/3 translate-y-1/3"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-white mb-4">
            Our <span className="text-yellow-300">Branches</span>
          </h1>
          <p className="text-white/90 text-lg md:text-xl max-w-2xl mx-auto">
            Visit us at our two beautiful locations. We're waiting to pamper you!
          </p>
        </div>
        
        {/* Wave divider */}
        <div className="absolute bottom-0 left-0 w-full">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#FBF3E9"/>
          </svg>
        </div>
      </div>

      {/* Branches Container */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {branches.map((branch, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-3xl shadow-2xl overflow-hidden transform transition duration-500 hover:scale-105 hover:shadow-3xl"
            >
              {/* Branch Header with Gradient */}
              <div className={`bg-gradient-to-r ${branch.color} p-6 text-white relative overflow-hidden`}>
                <div className="absolute top-0 right-0 text-8xl opacity-10 transform rotate-12">
                  {branch.icon}
                </div>
                <div className="relative z-10">
                  <h2 className="text-3xl font-bold flex items-center gap-3">
                    <span>{branch.icon}</span>
                    {branch.city}
                  </h2>
                  <p className="text-white/90 mt-1">{branch.shortAddress}</p>
                </div>
                
                {/* Decorative elements */}
                <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full -translate-x-1/2 translate-y-1/2"></div>
              </div>

              {/* Content Grid */}
              <div className="p-6">
                {/* Address and Details */}
                <div className="space-y-4 mb-6">
                  <div className="flex items-start gap-3">
                    <span className="text-2xl">📍</span>
                    <div>
                      <p className="text-gray-800 font-semibold">Address:</p>
                      <p className="text-gray-600">{branch.fullAddress}</p>
                      <p className="text-sm text-[#82181A] mt-1 font-medium">{branch.landmark}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-2xl">⏰</span>
                    <div>
                      <p className="text-gray-800 font-semibold">Hours:</p>
                      <p className="text-gray-600">{branch.timing}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-2xl">📞</span>
                    <div>
                      <p className="text-gray-800 font-semibold">Phone:</p>
                      <p className="text-gray-600">{branch.phone}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-2xl">✉️</span>
                    <div>
                      <p className="text-gray-800 font-semibold">Email:</p>
                      <p className="text-gray-600">{branch.email}</p>
                    </div>
                  </div>
                </div>

                {/* Map Container */}
                <div className="relative rounded-2xl overflow-hidden border-4 border-gray-200 h-64 mb-4">
                  <iframe
                    src={branch.mapEmbed}
                    className="w-full h-full"
                    style={{ border: 0 }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title={`${branch.city} location map`}
                  ></iframe>
                  
                  {/* Map Overlay Badge */}
                  <div className="absolute bottom-2 right-2 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-lg">
                    <span className="text-sm font-medium text-[#82181A]">{branch.city}</span>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <button className="flex-1 bg-[#82181A] text-white py-3 rounded-xl font-semibold hover:bg-red-800 transition transform hover:-translate-y-1 shadow-lg">
                    Get Directions
                  </button>
                  <button className="flex-1 border-2 border-[#82181A] text-[#82181A] py-3 rounded-xl font-semibold hover:bg-[#82181A] hover:text-white transition transform hover:-translate-y-1">
                    Call Now
                  </button>
                </div>
              </div>

              {/* Decorative Corner Accent */}
              <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
                <div className={`absolute top-0 right-0 w-16 h-16 bg-gradient-to-br ${branch.color} transform rotate-45 translate-x-8 -translate-y-8`}></div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Contact Strip */}
        <div className="mt-16 bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="flex flex-wrap justify-center items-center gap-8">
            <div className="flex items-center gap-3">
              <span className="text-3xl">📱</span>
              <div>
                <p className="text-sm text-gray-500">Toll Free</p>
                <p className="text-lg font-bold text-[#82181A]">1800-123-4567</p>
              </div>
            </div>
            
            <div className="w-px h-12 bg-gray-300 hidden md:block"></div>
            
            <div className="flex items-center gap-3">
              <span className="text-3xl">✉️</span>
              <div>
                <p className="text-sm text-gray-500">Email Us</p>
                <p className="text-lg font-bold text-[#82181A]">care@beautyparlour.com</p>
              </div>
            </div>
            
            <div className="w-px h-12 bg-gray-300 hidden md:block"></div>
            
            <div className="flex items-center gap-3">
              <span className="text-3xl">🌐</span>
              <div>
                <p className="text-sm text-gray-500">Website</p>
                <p className="text-lg font-bold text-[#82181A]">www.beautyparlour.com</p>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Action Button for Booking */}
        <div className="fixed bottom-8 right-8">
          <button className="bg-[#82181A] text-white p-4 rounded-full shadow-2xl hover:bg-red-800 transition transform hover:scale-110 flex items-center gap-2 group">
            <span className="text-2xl">📅</span>
            <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 whitespace-nowrap">
              Book Appointment
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default BranchLocatorPage;