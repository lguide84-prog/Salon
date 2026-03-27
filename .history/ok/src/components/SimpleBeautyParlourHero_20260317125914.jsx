import React from 'react';

const SimpleBeautyParlourHero = () => {
  return (
    <section className="min-h-screen bg-pink-50 flex items-center">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row items-center gap-8">
          
          {/* Text Content */}
          <div className="w-full md:w-3/5 text-center md:text-left space-y-6">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif">
              <span className="block text-pink-600">Professional Beauty</span>
              <span className="block text-gray-800">Parlour for</span>
              <span className="block text-rose-500">Women</span>
            </h1>
            
            <p className="text-gray-600 max-w-lg mx-auto md:mx-0">
              Discover our range of bespoke beauty and wellness services, designed to help you look and feel your best.
            </p>

            {/* Services List */}
            <div className="grid grid-cols-2 gap-2 max-w-md mx-auto md:mx-0">
              <span className="text-gray-700">✨ Hair Treatment</span>
              <span className="text-gray-700">✨ Party Makeup</span>
              <span className="text-gray-700">✨ Bridal Makeup</span>
              <span className="text-gray-700">✨ Waxing</span>
              <span className="text-gray-700 col-span-2">✨ Facial & Cleanup</span>
            </div>

            <button className="mt-4 px-8 py-3 bg-pink-500 text-white rounded-full hover:bg-pink-600 transition">
              Book Appointment
            </button>
          </div>

          {/* Image */}
          <div className="w-full md:w-2/5">
            <img 
              src="https://images.unsplash.com/photo-1560750588-73207b1ef5b8?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
              alt="Beauty Parlour"
              className="w-full h-auto rounded-2xl shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default SimpleBeautyParlourHero;