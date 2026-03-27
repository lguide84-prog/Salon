import React from "react";

const WhyChooseUsPage = () => {
  const reasons = [
    {
      title: "Extensive Range of Services",
      description: "From hair treatments to bridal makeup, waxing to facials – we offer a comprehensive menu of beauty and grooming services under one roof.",
      icon: "✨",
      color: "from-pink-400 to-rose-500",
      bgPattern: "🌸"
    },
    {
      title: "Expert Beauticians & Stylists",
      description: "Our team consists of experienced, certified professionals who stay updated with the latest trends and techniques to give you the best results.",
      icon: "💇‍♀️",
      color: "from-purple-400 to-indigo-500",
      bgPattern: "⭐"
    },
    {
      title: "Prime Central Locations",
      description: "Conveniently located in New Delhi (Kalkaji) and Bengaluru (Basaveshwar Nagar), serving major sectors and cities with easy accessibility.",
      icon: "📍",
      color: "from-amber-400 to-orange-500",
      bgPattern: "🏛️"
    },
    {
      title: "Quality & Cleanliness First",
      description: "We maintain the highest standards of hygiene, use premium products, and offer affordable luxury without compromising on quality.",
      icon: "🌟",
      color: "from-emerald-400 to-teal-500",
      bgPattern: "✨"
    }
  ];

  const stats = [
    { number: "5000+", label: "Happy Clients", icon: "😊" },
    { number: "10+", label: "Years Experience", icon: "⏳" },
    { number: "15+", label: "Expert Stylists", icon: "💆‍♀️" },
    { number: "50+", label: "Services Offered", icon: "📋" }
  ];

  const testimonials = [
    {
      name: "Priya Sharma",
      location: "New Delhi",
      text: "The best parlour in Delhi! Their bridal makeup made my sister look absolutely stunning. Very professional and hygienic.",
      rating: 5
    },
    {
      name: "Ananya Reddy",
      location: "Bengaluru",
      text: "I love the Indiranagar branch! The stylists are so talented and the ambiance is so relaxing. Highly recommended!",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 via-white to-purple-50">
      {/* Hero Section with Decorative Header */}
      <div className="relative overflow-hidden bg-[#82181A] py-20 px-4">
        {/* Animated background circles */}
        <div className="absolute top-0 left-0 w-72 h-72 bg-white/5 rounded-full animate-pulse"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white/5 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-white/5 rounded-full animate-ping opacity-20"></div>
        
        <div className="relative z-10 max-w-5xl mx-auto text-center">
          {/* Floating emojis */}
          <div className="flex justify-center gap-4 mb-6 animate-bounce">
            <span className="text-4xl">💅</span>
            <span className="text-4xl">💇‍♀️</span>
            <span className="text-4xl">✨</span>
            <span className="text-4xl">🌸</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-serif font-bold text-white mb-6">
            Why Choose <span className="text-yellow-300">Us?</span>
          </h1>
          
          <p className="text-white/90 text-xl md:text-2xl max-w-3xl mx-auto leading-relaxed">
            Discover the difference that quality, expertise, and care can make in your beauty journey.
          </p>
        </div>

        {/* Custom wave divider */}
        <div className="absolute bottom-0 left-0 w-full">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#FBF3E9"/>
          </svg>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-10 mb-20">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="group relative bg-white rounded-3xl shadow-xl overflow-hidden transform transition duration-500 hover:scale-105 hover:shadow-2xl"
            >
              {/* Gradient Background Pattern */}
              <div className={`absolute inset-0 bg-gradient-to-br ${reason.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
              
              {/* Decorative Pattern */}
              <div className="absolute top-0 right-0 text-9xl opacity-5 transform rotate-12">
                {reason.bgPattern}
              </div>
              
              <div className="relative p-8">
                {/* Icon with gradient background */}
                <div className={`inline-block p-4 rounded-2xl bg-gradient-to-br ${reason.color} text-white text-4xl mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  {reason.icon}
                </div>
                
                <h3 className="text-2xl font-bold text-gray-800 mb-3 group-hover:text-[#82181A] transition-colors">
                  {reason.title}
                </h3>
                
                <p className="text-gray-600 text-lg leading-relaxed">
                  {reason.description}
                </p>

                {/* Animated underline */}
                <div className={`absolute bottom-0 left-0 h-1 bg-gradient-to-r ${reason.color} w-0 group-hover:w-full transition-all duration-500`}></div>
              </div>
            </div>
          ))}
        </div>

        {/* Stats Section */}
        <div className="bg-white rounded-3xl shadow-xl p-10 mb-20 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-[#82181A]/5 to-transparent"></div>
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#82181A]/5 rounded-full"></div>
          
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-10 relative z-10">
            Our <span className="text-[#82181A]">Achievements</span> in Numbers
          </h2>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 relative z-10">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="text-5xl mb-3 transform group-hover:scale-125 transition-transform duration-300">
                  {stat.icon}
                </div>
                <div className="text-3xl font-bold text-[#82181A] mb-1">{stat.number}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-800 mb-10">
            What Our <span className="text-[#82181A]">Clients Say</span>
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg p-8 relative hover:shadow-xl transition">
                {/* Quote mark */}
                <div className="absolute top-4 right-4 text-6xl text-[#82181A]/10 font-serif">"</div>
                
                <div className="flex items-center gap-2 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-xl">★</span>
                  ))}
                </div>
                
                <p className="text-gray-700 text-lg italic mb-6 relative z-10">
                  "{testimonial.text}"
                </p>
                
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#82181A] to-red-500 flex items-center justify-center text-white text-xl font-bold">
                    {testimonial.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800">{testimonial.name}</p>
                    <p className="text-sm text-gray-500">{testimonial.location}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action Banner */}
        <div className="relative bg-gradient-to-r from-[#82181A] to-red-600 rounded-3xl overflow-hidden shadow-2xl">
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-40 h-40 bg-white/10 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 right-0 w-60 h-60 bg-white/10 rounded-full translate-x-1/3 translate-y-1/3"></div>
          
          <div className="relative z-10 p-12 text-center">
            <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Ready to Experience the Best?
            </h3>
            <p className="text-white/90 text-lg mb-8 max-w-2xl mx-auto">
              Book your appointment today and let us pamper you with our premium services.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <button className="bg-white text-[#82181A] px-8 py-4 rounded-full font-semibold text-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300">
                Book Appointment
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-white hover:text-[#82181A] transform hover:-translate-y-1 transition-all duration-300">
                Contact Us
              </button>
            </div>
          </div>
        </div>

        {/* Floating Features Badge */}
        <div className="fixed bottom-8 left-8 bg-white rounded-full shadow-2xl p-4 flex items-center gap-3 border-2 border-[#82181A] animate-bounce hidden lg:flex">
          <span className="text-3xl">🏆</span>
          <div>
            <p className="font-bold text-[#82181A]">Award Winning</p>
            <p className="text-sm text-gray-600">Best Beauty Parlour 2024</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyChooseUsPage;