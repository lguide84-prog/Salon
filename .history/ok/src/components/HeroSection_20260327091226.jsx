import React from 'react';
import { HashLink } from 'react-router-hash-link';
const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50 overflow-hidden ">
      {/* Decorative Gold Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        {/* Floating Gold Circles */}
        <div className="absolute top-20 left-10 w-64 h-64 bg-amber-300/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-yellow-400/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-amber-200/5 rounded-full blur-3xl"></div>
        
        {/* Gold Sparkle Pattern */}
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 5 L22 13 L30 13 L24 19 L27 27 L20 22 L13 27 L16 19 L10 13 L18 13 Z' fill='%23D4AF37'/%3E%3C/svg%3E")`,
          backgroundSize: '30px'
        }}></div>
      </div>

      {/* Hero Content */}
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
        <div className="flex flex-col md:flex-row items-center justify-between w-full gap-8 md:gap-12 py-8 md:py-0">
          
          {/* Left side - Text */}
          <div className="w-full md:w-[55%] text-center md:text-left space-y-6 z-10">
            <div className="space-y-2">
              <div className="inline-block px-4 py-1 bg-gradient-to-r from-amber-100 to-yellow-100 rounded-full mb-4">
                <span className="text-amber-700 text-sm font-semibold tracking-wide">✨ Premium Beauty Services ✨</span>
              </div>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold uppercase  new">
              <span className="block bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 bg-clip-text text-transparent ">
                Where Luxury
              </span>
              <span className="block bg-gradient-to-r from-yellow-500 via-amber-500 to-yellow-600 bg-clip-text text-transparent">
                Meets Beauty
              </span>
            </h1>
            
            <p className="text-gray-600 text-lg max-w-lg mx-auto md:mx-0 exo">
              Experience the finest beauty treatments with our expert artists. 
              Premium services tailored just for you.
            </p>
            
            {/* Button with Gold Theme */}
            <div className="pt-4 flex gap-4 justify-center md:justify-start new">
              <a
               href="https://wa.me/9810952217?text=I%20want%20to%20book%20appointment"
              target="_blank"
              rel="noopener noreferrer"
              
              className="px-8 sm:px-10 py-3.5 sm:py-4 transition-all duration-300 hover:scale-105 shadow-lg bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-600 text-white text-base sm:text-lg font-semibold rounded-full hover:shadow-2xl hover:shadow-amber-500/30 flex items-center gap-2 group">
                <span>Book Now</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              
             <HashLink to="#services">
  <button className="px-6 sm:px-8 py-3.5 sm:py-4 transition-all duration-300 hover:scale-105 border-2 border-amber-400 text-amber-700 text-base sm:text-lg font-semibold rounded-full hover:bg-amber-50 hover:shadow-lg">
    View Services
  </button>
</HashLink>
            </div>
            
            {/* Trust Badges */}
            <div className="pt-6 flex flex-wrap gap-6 justify-center md:justify-start">
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-amber-500 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2L15 8.5L22 9.5L17 14L18.5 21L12 17.5L5.5 21L7 14L2 9.5L9 8.5L12 2z"/>
                </svg>
                <span className="text-sm text-gray-600">500+ Happy Clients</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-sm text-gray-600">4.9 Rating</span>
              </div>
              <div className="flex items-center gap-2">
                <svg className="w-5 h-5 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-sm text-gray-600">Expert Artists</span>
              </div>
            </div>
          </div>

          {/* Right side - Image with Gold Frame */}
          <div className="w-full md:w-[45%] flex justify-center mt-8 md:mt-0 z-10">
            <div className="relative">
            
              {/* Image Container with Gold Border */}
              <div className="relative bg-gradient-to-br from-amber-400 via-yellow-500 to-amber-600 rounded-t-full p-1 shadow-2xl">
                <div className="bg- rounded-t-full overflow-hidden">
                  <img 
                    src="/images/anjali.png" 
                    alt="Hero section - Beauty Professional"
                    className="w-full max-w-full md:max-w-full h-auto object-contain rounded-t-full transform transition-transform duration-500"
                  />
                </div>
              </div>
              
              {/* Decorative Gold Elements around Image */}
              <div className="absolute -top-6 -right-6 w-12 h-12 bg-gradient-to-br from-amber-400 to-yellow-500 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L15 8.5L22 9.5L17 14L18.5 21L12 17.5L5.5 21L7 14L2 9.5L9 8.5L12 2z"/>
                </svg>
              </div>
              <div className="absolute -bottom-4 -left-4 w-10 h-10 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-full flex items-center justify-center shadow-lg">
                <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2L15 8.5L22 9.5L17 14L18.5 21L12 17.5L5.5 21L7 14L2 9.5L9 8.5L12 2z"/>
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gold Gradient Scroll Indicator */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 hidden md:block z-10">
        <div className="flex flex-col items-center">
          <span className="text-xs text-amber-600 mb-1 font-medium">Scroll</span>
          <div className="w-5 h-8 border-2 border-amber-500 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-gradient-to-b from-amber-500 to-yellow-500 rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </div>
      
      {/* Bottom Gold Wave */}
      <div className="absolute bottom-0 left-0 w-full">
        <svg viewBox="0 0 1440 80" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 80L60 73.3C120 66.7 240 53.3 360 48C480 42.7 600 45.3 720 48C840 50.7 960 53.3 1080 53.3C1200 53.3 1320 50.7 1380 49.3L1440 48V80H1380C1320 80 1200 80 1080 80C960 80 840 80 720 80C600 80 480 80 360 80C240 80 120 80 60 80H0Z" fill="#FEF3C7" fillOpacity="0.5"/>
        </svg>
      </div>
    </section>
  );
};

export default HeroSection;