import React from 'react';

const ImageWithHeading = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center p-4">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 lg:gap-16">
          
          {/* Left side - Heading Section */}
          <div className="flex-1 text-center md:text-left space-y-4 md:space-y-6">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight">
              <span className="block text-purple-600 mb-2">Creative Design</span>
              <span className="block text-gray-900">For Your</span>
              <span className="block text-blue-600">Digital Future</span>
            </h1>
            
            <p className="text-sm sm:text-base md:text-lg text-gray-600 max-w-lg mx-auto md:mx-0">
              Transform your ideas into stunning digital experiences with our innovative design solutions.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start pt-4">
              <button className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors duration-300 font-semibold text-sm sm:text-base">
                Get Started
              </button>
              <button className="px-6 py-3 border-2 border-purple-600 text-purple-600 rounded-lg hover:bg-purple-50 transition-colors duration-300 font-semibold text-sm sm:text-base">
                Learn More
              </button>
            </div>
          </div>

          {/* Right side - Image Section */}
          <div className="flex-1 w-full md:w-auto">
            <div className="relative w-full max-w-md mx-auto md:max-w-full">
              {/* Background decoration */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-purple-200 rounded-full opacity-50 blur-2xl"></div>
              <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-blue-200 rounded-full opacity-50 blur-2xl"></div>
              
              {/* Main Image */}
              <img 
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                alt="Creative Design Workspace"
                className="relative z-10 w-full h-auto rounded-2xl shadow-2xl object-cover aspect-[4/3] md:aspect-auto"
                loading="lazy"
              />
              
              {/* Optional overlay effect */}
              <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/10 to-blue-500/10 rounded-2xl z-20 pointer-events-none"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ImageWithHeading;