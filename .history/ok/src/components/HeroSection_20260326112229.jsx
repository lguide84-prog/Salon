import React from 'react';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-[#FBF3E9] overflow-hidden">
      {/* Hero Content */}
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
        <div className="flex flex-col md:flex-row items-center justify-between w-full gap-8 md:gap-12 py-8 md:py-0">
          
          {/* Left side - Text */}
          <div className="w-full md:w-[55%] text-center md:text-left space-y-4">
            <h1 className="text-4xl sm:text-4xl md:text-5xl lg:text-7xl font-medium uppercase new">
              <span className="block text-red-400 mb-1 ">Premium <span className='text-red-900 '>grooming</span> </span>
              <span className="block text-red-400"><span className='text-red-900'>and</span> styling</span>
              <span className="block text-red-400 mt-1">for all<span className='text-red-900'> genders</span></span>
            </h1>
            
            {/* Button */}
            <div className="pt-2">
              <button className="px-6 sm:px-8 py-3 sm:py-4 transition-all duration-300 hover:scale-105 shadow-lg bg-red-900 text-white text-base sm:text-lg abr font-light">
                Book Now
              </button>
            </div>
          </div>

          {/* Right side - Image */}
          <div className="w-full md:w-[45%] flex justify-center mt-8 md:mt-0">
            <img 
              src="/images/anjali.png" 
              alt="Hero section"
              className="w-full max-w-full class="bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-600 text-white" rounded-t-full md:max-w-full h-auto object-contain"
            
            />
          </div>
        </div>
      </div>

      {/* Simple Scroll Indicator */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 hidden md:block">
        <div className="flex flex-col items-center">
          <span className="text-xs text-red-900 mb-1">Scroll</span>
          <div className="w-5 h-8 border-2 border-red-900 rounded-full flex justify-center">
            <div className="w-1 h-2 bg-red-900 rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;