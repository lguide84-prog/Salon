import React, { useState } from 'react';
import { Menu, X, Scissors, Calendar, Home, ChevronDown, Sparkles, Phone, MapPin, Users } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);

  const services = [
    { name: "Men", icon: "💇‍♂️", hash: "#men-services" },
    { name: "Women", icon: "💇‍♀️", hash: "#women-services" }
  ];

  return (
    <nav className="bg-[#FBF3E9] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo Section */}
          <div className="flex items-center space-x-3">
            <div className="">
             <img src='/images/logo.png' className='h-23 w-23' alt="Aativa Salon Logo"/>
            </div>
            <div>
              <h1 className="text-xl font-serif font-bold text-gray-800">Aativa Salon</h1>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {/* Home Link */}
            <a href="/" className="flex items-center space-x-2 text-gray-700 hover:text-[#82181A] transition font-medium group">
              <Home className="h-5 w-5 group-hover:scale-110 transition" />
              <span>Home</span>
            </a>

            {/* Services Dropdown */}
            <div className="relative">
              <button
                onMouseEnter={() => setServicesDropdown(true)}
                onMouseLeave={() => setServicesDropdown(false)}
                className="flex items-center space-x-2 text-gray-700 hover:text-[#82181A] transition font-medium group"
              >
                <Sparkles className="h-5 w-5 group-hover:scale-110 transition" />
                <span>Services</span>
                <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${servicesDropdown ? 'rotate-180' : ''}`} />
              </button>

              {/* Dropdown Menu */}
              {servicesDropdown && (
                <div
                  onMouseEnter={() => setServicesDropdown(true)}
                  onMouseLeave={() => setServicesDropdown(false)}
                  className="absolute top-full left-0 mt-2 w-56 bg-white rounded-xl shadow-2xl border border-pink-100 py-2 animate-fadeIn"
                >
                  {services.map((service, index) => (
                    <a
                      key={index}
                      href={service.hash}
                      className="flex items-center space-x-3 px-4 py-3 hover:bg-pink-50 transition group"
                      onClick={() => setServicesDropdown(false)}
                    >
                      <span className="text-2xl group-hover:scale-110 transition">{service.icon}</span>
                      <span className="text-gray-700 group-hover:text-[#82181A] font-medium">{service.name}</span>
                    </a>
                  ))}
                  
                  {/* Divider and View All Link */}
                  <div className="border-t border-pink-100 mt-2 pt-2 px-4">
                    <a href="/services" className="block text-center text-[#82181A] hover:text-red-700 font-medium py-2">
                      View All Services →
                    </a>
                  </div>
                </div>
              )}
            </div>

            {/* Book Appointment Button */}
            <a
              href="https://wa.me/9810952217?text=I%20want%20to%20book%20appointment"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 bg-[#82181A] text-white px-6 py-3 rounded-full hover:bg-red-800 transition transform hover:scale-105 shadow-lg"
            >
              <Calendar className="h-5 w-5" />
              <span className="font-medium">Book Now</span>
            </a>

            {/* Contact Info - Optional */}
          <div className="hidden lg:flex items-center space-x-2 text-sm text-gray-600 border-l border-gray-200 pl-4">
  <Phone className="h-4 w-4 text-[#82181A]" />
  <a href="tel:+919810952217" className="hover:underline">
    +91 9810952217
  </a>
</div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden bg-[#82181A] text-white p-2 rounded-lg hover:bg-red-800 transition"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-pink-100 animate-slideDown">
          <div className="px-4 py-3 space-y-3">
            {/* Home Link */}
            <a
              href="/"
              className="flex items-center space-x-3 px-4 py-3 bg-pink-50 rounded-xl text-gray-700"
              onClick={() => setIsOpen(false)}
            >
              <Home className="h-5 w-5 text-[#82181A]" />
              <span className="font-medium">Home</span>
            </a>

            {/* Services Section */}
            <div className="px-4 py-2">
              <p className="text-sm font-semibold text-gray-500 mb-2 flex items-center">
                <Sparkles className="h-4 w-4 mr-2 text-[#82181A]" />
                OUR SERVICES
              </p>
              <div className="grid grid-cols-2 gap-2">
                {services.map((service, index) => (
                  <a
                    key={index}
                    href={service.hash}
                    className="flex items-center space-x-2 p-3 hover:bg-pink-50 rounded-lg transition"
                    onClick={() => setIsOpen(false)}
                  >
                    <span className="text-xl">{service.icon}</span>
                    <span className="text-sm font-medium text-gray-700">{service.name}</span>
                  </a>
                ))}
              </div>
              
              {/* View All Services Link for Mobile */}
              <div className="mt-3 text-center">
                <a 
                  href="/services" 
                  className="inline-block text-sm text-[#82181A] hover:text-red-700 font-medium"
                  onClick={() => setIsOpen(false)}
                >
                  View All Services →
                </a>
              </div>
            </div>

            {/* Book Button */}
            <a
              href="https://wa.me/9810952217?text=I%20want%20to%20book%20appointment"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-2 bg-[#82181A] text-white px-4 py-3 rounded-xl hover:bg-red-800 transition mx-4"
              onClick={() => setIsOpen(false)}
            >
              <Calendar className="h-5 w-5" />
              <span className="font-medium">Book Appointment</span>
            </a>

            {/* Location Info */}
            <div className="flex items-center justify-center space-x-2 text-sm text-gray-600 py-2 border-t border-pink-100 mt-2">
              <MapPin className="h-4 w-4 text-[#82181A]" />
              <span>Delhi | Bengaluru</span>
            </div>

            {/* Phone */}
            <div className="flex items-center justify-center space-x-2 text-sm text-gray-600 pb-2">
              <Phone className="h-4 w-4 text-[#82181A]" />
              <span>+91 9810952217</span>
            </div>
          </div>
        </div>
      )}

      {/* Add animation keyframes */}
      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }
        
        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
      `}</style>
    </nav>
  );
};

export default Navbar;