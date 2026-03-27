import React from 'react';

const BeautyParlourHero = () => {
  return (
    <section className="relative min-h-screen bg-white overflow-hidden">
      {/* Hero Content */}
      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8 min-h-screen flex items-center py-8 md:py-0">
        <div className="flex flex-col md:flex-row items-center justify-between w-full gap-8 md:gap-12 lg:gap-16">
          
          {/* Left side - Text Content */}
          <div className="w-full md:w-3/5 text-center md:text-left space-y-4 order-1">
            {/* Main Heading - Exact as given */}
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
              Professional Beauty Parlour for Women
            </h1>
            
            {/* Description - Exact as given */}
            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto md:mx-0">
              Discover our range of bespoke beauty and wellness services, designed to help you look and feel your best.
            </p>

            {/* Services List - Exact as given with bullet points */}
            <div className="space-y-2 pt-4">
              <div className="flex items-center space-x-2 text-gray-800">
                <span className="text-gray-800 font-medium">•</span>
                <span className="text-base">Hair Treatment</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-800">
                <span className="text-gray-800 font-medium">•</span>
                <span className="text-base">Party Makeup</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-800">
                <span className="text-gray-800 font-medium">•</span>
                <span className="text-base">Bridal Makeup</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-800">
                <span className="text-gray-800 font-medium">•</span>
                <span className="text-base">Waxing</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-800">
                <span className="text-gray-800 font-medium">•</span>
                <span className="text-base">Facial & Cleanup</span>
              </div>
            </div>
          </div>

          {/* Right side - Image */}
          <div className="w-full md:w-2/5 flex items-center justify-center order-2">
            <div className="relative w-full max-w-md md:max-w-none">
              <img 
                src="/api/placeholder/600/800" 
                alt="Professional Beauty Parlour for Women"
                className="w-full h-auto rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BeautyParlourHero;