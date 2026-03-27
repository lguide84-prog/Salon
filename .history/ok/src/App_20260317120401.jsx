import React from 'react';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen bg-[#FBF3E9] overflow-hidden">
     
      {/* Hero Content */}
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 min-h-screen flex items-center">
        <div className="flex flex-col md:flex-row items-center justify-between w-full gap-8 md:gap-12 lg:gap-16 py-8 md:py-0">
          
          {/* Left side - Hero Heading */}
          <div className="w-full md:w-[55%] lg:w-[60%] text-center md:text-left space-y-4 md:space-y-6">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl 2xl:text-7xl font-medium">
              <span className="block text-red-400 mb-1 md:mb-2">Premium grooming</span>
              <span className="block text-red-400">
                and styling
              </span>
              <span className="block text-red-400 mt-1 md:mt-2">for all genders</span>
            </h1>
            
            {/* Single Button */}
            <div className="pt-2 md:pt-4">
              <button className="px-6 sm:px-8 py-3 sm:py-4 transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl font-medium text-base sm:text-lg bg-red-400 text-white rounded-md">
               Book Now
              </button>
            </div>
          </div>

          {/* Right side - Hero Image */}
          <div className="w-full md:w-[45%] lg:w-[45%] flex items-center justify-center mt-8 md:mt-0">
            <div className="relative w-full max-w-md md:max-w-none flex items-center justify-center">
              <div className="relative w-full">
                <img 
                  src="/images/kl1.png" 
                  alt="Hero section showcasing creative design workspace"
                  className="w-full h-[100vh] max-h-[400px] sm:max-h-[500px] md:max-h-[600px] lg:max-h-[900px] object-contain md:object-cover"
                  loading="eager"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator - optional */}
      <div className="absolute bottom-4 md:bottom-8 left-1/2 transform -translate-x-1/2 hidden md:block">
        <div className="flex flex-col items-center space-y-2">
          <span className="text-xs md:text-sm text-gray-500">Scroll to explore</span>
          <div className="w-4 h-8 md:w-5 md:h-10 border-2 border-gray-400 rounded-full flex justify-center">
            <div className="w-1 h-2 md:w-1 md:h-3 bg-gray-400 rounded-full mt-2 animate-bounce"></div>
          </div>
        </div>
      </div>

      {/* Responsive adjustments for very small devices */}
      <style jsx>{`
        @media (max-width: 380px) {
          .container {
            padding-left: 1rem;
            padding-right: 1rem;
          }
          h1 {
            font-size: 1.875rem;
          }
          button {
            padding: 0.625rem 1.25rem;
            font-size: 0.875rem;
          }
        }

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