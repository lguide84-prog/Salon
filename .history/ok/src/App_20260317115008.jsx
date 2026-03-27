import React from 'react';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-[#FBF3E9] overflow-hidden">
     
      {/* Hero Content */}
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 h-screen flex items-center">
        <div className="flex flex-col md:flex-row items-center justify-between w-full gap-8 md:gap-12 lg:gap-16">
          
          {/* Left side - Hero Heading - 60vw on desktop, 50% on mobile */}
          <div className="w-full md:w-[60%] text-center md:text-left space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-medium new">
              <span className="block text-red-400 mb-2">Premium grooming</span>
              <span className="block text-red-400">
                and styling
              </span>
              <span className="block text-red-400 mt-2">for all genders</span>
            </h1>
            
            {/* Single Button */}
            <div className="pt-4">
              <button className="px-8 py-4 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl font-medium text-lg bg-black text-white">
               Book Now
              </button>
            </div>
          </div>

          {/* Right side - Hero Image - 40vw on desktop, 50% on mobile */}
          <div className="w-full md:w-[45%] h-full flex items-center justify-center">
            <div className="relative w-full h-full flex items-center justify-center">
              <div className="relative w-full">
                <img 
                  src="/images/kl1.png" 
                  alt="Hero section showcasing creative design workspace"
                  className="w-full h-auto object-cover"
                  style={{ maxHeight: '600px', width: '100%' }}
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator - optional */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 hidden md:block">
        <div className="flex flex-col items-center space-y-2">
          <span className="text-sm text-gray-500">Scroll to explore</span>
          <div className="w-5 h-10 border-2 border-gray-400 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-gray-400 rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </div>

      {/* Custom animations ke liye CSS */}
      <style jsx>{`
        @keyframes blob {
          0% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(30px, -50px) scale(1.1); }
          66% { transform: translate(-20px, 20px) scale(0.9); }
          100% { transform: translate(0px, 0px) scale(1); }
        }
        .animate-blob {
          animation: blob 7s infinite;
        }
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </section>
  );
};

export default HeroSection;