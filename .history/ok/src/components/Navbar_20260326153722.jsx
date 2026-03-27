import React, { useState } from 'react';
import { Menu, X, Scissors, Calendar, Home, ChevronDown, Sparkles, Phone, MapPin, Users, Star, Crown } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [servicesDropdown, setServicesDropdown] = useState(false);

  const services = [
    { name: "Men", icon: "💇‍♂️", hash: "#men-services", description: "Styling & Grooming" },
    { name: "Women", icon: "💇‍♀️", hash: "#women-services", description: "Makeup & Beauty" }
  ];

  return (
    <nav className="bg-gradient-to-r from-amber-50 via-yellow-50 to-amber-50 sticky top-0 z-50 shadow-md border-b border-amber-200/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo Section */}
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="absolute -inset-1 bg-gradient-to-r from-amber-400 to-yellow-500 rounded-full blur-sm opacity-50"></div>
              <img src='/images/logo.png' className='h-20 w-20 rounded-full relative border-2 border-amber-400 shadow-lg' alt="Aativa Salon Logo"/>
            </div>
            <div>
              <h1 className="text-2xl font-serif font-bold bg-gradient-to-r from-amber-700 to-yellow-600 bg-clip-text text-transparent new">
                Aativa Salon
              </h1>
              <p className="text-xs text-amber-600 new font-medium">✨ Premium Unisex Salon ✨</p>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {/* Home Link */}
            <a href="/" className="flex items-center space-x-2 text-amber-800 hover:text-amber-600 transition font-medium group relative">
              <Home className="h-5 w-5 group-hover:scale-110 transition" />
              <span>Home</span>
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-amber-500 to-yellow-500 transition-all duration-300 group-hover:w-full"></span>
            </a>

            {/* Services Dropdown */}
            <div className="relative">
              <button
                onMouseEnter={() => setServicesDropdown(true)}
                onMouseLeave={() => setServicesDropdown(false)}
                className="flex items-center space-x-2 text-amber-800 hover:text-amber-600 transition font-medium group relative"
              >
                <Sparkles className="h-5 w-5 group-hover:scale-110 transition" />
                <span>Services</span>
                <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${servicesDropdown ? 'rotate-180 text-amber-600' : ''}`} />
              </button>

              {/* Dropdown Menu */}
              {servicesDropdown && (
                <div
                  onMouseEnter={() => setServicesDropdown(true)}
                  onMouseLeave={() => setServicesDropdown(false)}
                  className="absolute top-full left-0 mt-2 w-64 bg-white rounded-xl shadow-2xl border border-amber-200 py-2 animate-fadeIn"
                >
                  <div className="px-4 py-2 bg-gradient-to-r from-amber-50 to-yellow-50 border-b border-amber-200">
                    <p className="text-xs font-semibold text-amber-700 uppercase tracking-wide">Our Services</p>
                  </div>
                  {services.map((service, index) => (
                    <a
                      key={index}
                      href={service.hash}
                      className="flex items-center space-x-3 px-4 py-3 hover:bg-gradient-to-r hover:from-amber-50 hover:to-yellow-50 transition group"
                      onClick={() => setServicesDropdown(false)}
                    >
                      <span className="text-2xl group-hover:scale-110 transition">{service.icon}</span>
                      <div className="flex-1">
                        <div className="text-gray-700 group-hover:text-amber-700 font-medium">{service.name}</div>
                        <div className="text-xs text-gray-400">{service.description}</div>
                      </div>
                      <Star className="h-3 w-3 text-amber-400 opacity-0 group-hover:opacity-100 transition" />
                    </a>
                  ))}
                </div>
              )}
            </div>

            {/* Book Appointment Button */}
            <a
              href="https://wa.me/9810952217?text=I%20want%20to%20book%20appointment"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-500 text-white px-6 py-3 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-amber-500/30 group"
            >
              <Calendar className="h-5 w-5 group-hover:rotate-12 transition" />
              <span className="font-medium">Book Now</span>
            </a>

            {/* Contact Info */}
            <div className="hidden lg:flex items-center space-x-2 text-sm border-l border-amber-200 pl-4">
              <div className="flex items-center space-x-2 bg-amber-100/50 px-3 py-1.5 rounded-full">
                <Phone className="h-4 w-4 text-amber-600" />
                <a href="tel:+919810952217" className="text-amber-800 font-medium hover:text-amber-600 transition">
                  +91 9810952217
                </a>
              </div>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden bg-gradient-to-r from-amber-500 to-yellow-500 text-white p-2 rounded-lg shadow-lg transition transform hover:scale-105"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-sm border-t border-amber-200 animate-slideDown">
          <div className="px-4 py-3 space-y-3">
            {/* Home Link */}
            <a
              href="/"
              className="flex items-center space-x-3 px-4 py-3 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl text-amber-800 border border-amber-200"
              onClick={() => setIsOpen(false)}
            >
              <Home className="h-5 w-5 text-amber-600" />
              <span className="font-medium">Home</span>
            </a>

            {/* Services Section */}
            <div className="px-4 py-2">
              <p className="text-sm font-semibold text-amber-600 mb-3 flex items-center">
                <Sparkles className="h-4 w-4 mr-2 text-amber-500" />
                OUR PREMIUM SERVICES
              </p>
              <div className="grid grid-cols-2 gap-3">
                {services.map((service, index) => (
                  <a
                    key={index}
                    href={service.hash}
                    className="flex flex-col items-center space-y-1 p-3 bg-gradient-to-br from-amber-50 to-yellow-50 hover:from-amber-100 hover:to-yellow-100 rounded-xl transition border border-amber-200 text-center"
                    onClick={() => setIsOpen(false)}
                  >
                    <span className="text-2xl">{service.icon}</span>
                    <span className="text-sm font-semibold text-amber-800">{service.name}</span>
                    <span className="text-xs text-gray-500">{service.description}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Book Button */}
            <a
              href="https://wa.me/9810952217?text=I%20want%20to%20book%20appointment"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center space-x-2 bg-gradient-to-r from-amber-500 to-yellow-500 text-white px-4 py-3 rounded-xl hover:shadow-lg transition transform mx-4"
              onClick={() => setIsOpen(false)}
            >
              <Calendar className="h-5 w-5" />
              <span className="font-semibold">Book Appointment</span>
            </a>

            {/* Location Info */}
            <div className="flex items-center justify-center space-x-2 text-sm text-amber-700 py-2 border-t border-amber-200 mt-2 pt-3">
              <MapPin className="h-4 w-4 text-amber-600" />
              <span className="font-medium">Delhi | Bengaluru</span>
            </div>

            {/* Phone */}
            <div className="flex items-center justify-center space-x-2 text-sm pb-2">
              <Phone className="h-4 w-4 text-amber-600" />
              <a href="tel:+919810952217" className="text-amber-700 font-medium hover:text-amber-600">
                +91 9810952217
              </a>
            </div>

            {/* Premium Badge */}
            <div className="flex items-center justify-center gap-1 text-xs text-amber-500 pt-1 pb-2">
              <Crown className="h-3 w-3" />
              <span>Premium Quality Services</span>
              <Crown className="h-3 w-3" />
            </div>
          </div>
        </div>
      )}

      {/* Add animation keyframes */}
      <style>{`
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