import React from 'react';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-[#FBF3E9] overflow-hidden">
     
      {/* Hero Content */}
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 min-h-screen flex items-center py-8 md:py-0">
        <div className="flex flex-col md:flex-row items-center justify-between w-full gap-8 md:gap-12 lg:gap-16">
          
          {/* Left side - Hero Heading - Full width on mobile, 60% on desktop */}
          <div className="w-full md:w-[60%] text-center md:text-left space-y-4 md:space-y-6 order-2 md:order-1">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-medium">
              <span className="block text-red-400 mb-1 md:mb-2">Premium grooming</span>
              <span className="block text-red-400">
                and styling
              </span>
              <span className="block text-red-400 mt-1 md:mt-2">for all genders</span>
            </h1>
            
            {/* Single Button */}
            <div className="pt-2 md:pt-4">
              <button className="px-6 md:px-8 py-3 md:py-4 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl font-medium text-base md:text-lg bg-red-400 text-white rounded-lg">
               Book Now
              </button>
            </div>
          </div>

          {/* Right side - Hero Image - Full width on mobile, 40% on desktop */}
          <div className="w-full md:w-[40%] flex items-center justify-center order-1 md:order-2">
            <div className="relative w-full max-w-md md:max-w-none flex items-center justify-center">
              <div className="relative w-full">
                <img 
                  src="/images/kl1.png" 
                  alt="Premium grooming and styling services"
                  className="w-full h-auto max-h-[50vh] md:max-h-[600px] lg:max-h-[700px] object-contain md:object-cover rounded-2xl md:rounded-none"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator - hidden on mobile */}
      <div className="absolute bottom-4 md:bottom-8 left-1/2 transform -translate-x-1/2 hidden md:block">
        <div className="flex flex-col items-center space-y-2">
          <span className="text-sm text-gray-500">Scroll to explore</span>
          <div className="w-5 h-10 border-2 border-gray-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;