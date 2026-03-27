import React from 'react';

const BeautyParlourHero = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50 overflow-hidden">
      {/* Soft Background Elements */}
      <div className="absolute inset-0 w-full h-full">
        <div className="absolute top-20 right-20 w-96 h-96 bg-pink-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-rose-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
      </div>

      {/* Hero Content */}
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 min-h-screen flex items-center py-8 md:py-0">
        <div className="flex flex-col md:flex-row items-center justify-between w-full gap-8 md:gap-12 lg:gap-16">
          
          {/* Left side - Text Content (60% on desktop) */}
          <div className="w-full md:w-[60%] text-center md:text-left space-y-6 order-1">
            {/* Main Heading */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-medium text-gray-800 leading-tight">
              <span className="block text-pink-600 mb-2">Professional Beauty</span>
              <span className="block text-gray-900">Parlour for</span>
              <span className="block text-rose-500">Women</span>
            </h1>
            
            {/* Description */}
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-xl mx-auto md:mx-0">
              Discover our range of bespoke beauty and wellness services, designed to help you look and feel your best.
            </p>

            {/* Services List */}
            <div className="grid grid-cols-2 gap-3 pt-4 max-w-xl mx-auto md:mx-0">
              <div className="flex items-center space-x-2 text-gray-700">
                <span className="w-2 h-2 bg-pink-400 rounded-full"></span>
                <span className="text-sm sm:text-base">Hair Treatment</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-700">
                <span className="w-2 h-2 bg-pink-400 rounded-full"></span>
                <span className="text-sm sm:text-base">Party Makeup</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-700">
                <span className="w-2 h-2 bg-pink-400 rounded-full"></span>
                <span className="text-sm sm:text-base">Bridal Makeup</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-700">
                <span className="w-2 h-2 bg-pink-400 rounded-full"></span>
                <span className="text-sm sm:text-base">Waxing</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-700 col-span-2 justify-center md:justify-start">
                <span className="w-2 h-2 bg-pink-400 rounded-full"></span>
                <span className="text-sm sm:text-base">Facial & Cleanup</span>
              </div>
            </div>

            {/* Single Button */}
            <div className="pt-4">
              <button className="px-8 md:px-10 py-3 md:py-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-full font-medium text-base md:text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300">
                Book Appointment
              </button>
            </div>
          </div>

          {/* Right side - Image (40% on desktop) */}
          <div className="w-full md:w-[40%] flex items-center justify-center order-2">
            <div className="relative w-full max-w-md md:max-w-none">
              {/* Decorative Elements */}
              <div className="absolute -top-4 -right-4 w-32 h-32 bg-pink-200 rounded-full opacity-50 blur-2xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-rose-200 rounded-full opacity-50 blur-2xl"></div>
              
              {/* Main Image */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white/50">
                <img 
                  src="https://images.unsplash.com/photo-1560750588-73207b1ef5b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Professional Beauty Parlour for Women"
                  className="w-full h-auto max-h-[50vh] md:max-h-[600px] object-cover transform hover:scale-110 transition-transform duration-700"
                  loading="eager"
                />
                
                {/* Soft Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-pink-500/20 via-transparent to-transparent"></div>
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -bottom-3 -left-3 bg-white rounded-full px-4 py-2 shadow-lg hidden md:block">
                <p className="text-sm font-medium text-pink-600">✨ Premium Services</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Bottom Wave */}
      <div className="absolute bottom-0 left-0 w-full">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-auto opacity-10">
          <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="currentColor" className="text-pink-300"/>
        </svg>
      </div>
    </section>
  );
};

export default BeautyParlourHero;