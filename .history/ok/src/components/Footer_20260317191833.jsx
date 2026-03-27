import React from "react";
import { Heart, Mail, Phone, MapPin, Instagram, Youtube, Facebook, Globe, Building2, Leaf, Trees, Sun, Flower2, Clock } from "lucide-react";

const ModernFooter = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gray-900 text-white pt-12 pb-8 exo overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url('/images/last.avif')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        {/* Dark Overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/80 to-black/90"></div>
      </div>

      {/* Main Content - Relative to appear above background */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content - 3 columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
          
          {/* Salon Logo & Info Section */}
          <div className="space-y-5">
            <div className="flex items-center space-x-4">
              <div className="h-20 w-20  rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg">
              <img src="/images/logo.png"className=" h-full w-full"/>
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white mb-1">Aativa Salon </h2>
                <span className="text-pink-300 text-sm font-semibold">Unisex</span>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              Premium beauty and wellness services in Delhi & Bengaluru. 
              Hair treatments, bridal makeup, facials, and more.
            </p>
            
            {/* Social Media Icons */}
            <div className="flex space-x-3 pt-2">
              <a 
                href="#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gray-800 hover:bg-[#E4405F] p-2.5 rounded-full transition-all duration-300 transform hover:scale-110"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a 
                href="#" 
                className="bg-gray-800 hover:bg-[#1877F2] p-2.5 rounded-full transition-all duration-300 transform hover:scale-110"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a 
                href="#" 
                className="bg-gray-800 hover:bg-[#FF0000] p-2.5 rounded-full transition-all duration-300 transform hover:scale-110"
                aria-label="YouTube"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Delhi Location */}
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-pink-500/20 hover:border-pink-500/40 transition-all duration-300">
            <div className="flex items-center mb-4">
              <div className="bg-[#82181A]/20 p-2 rounded-lg mr-3">
                <Building2 className="h-5 w-5 text-pink-300" />
              </div>
              <h3 className="text-lg font-bold text-white">New Delhi</h3>
            </div>
            
            <div className="space-y-3">
              {/* Address */}
              <div className="flex items-start">
                <MapPin className="h-4 w-4 mr-2 text-pink-400 mt-0.5 flex-shrink-0" />
                <span className="text-gray-300 text-sm">
                  B-89/B, above 24 seven, Block B, Kalkaji, New Delhi, Delhi 110019
                </span>
              </div>
              
              {/* Phone */}
              <div className="flex items-center">
                <Phone className="h-4 w-4 mr-2 text-pink-400 flex-shrink-0" />
                <a href="tel:+919876543210" className="text-gray-300 hover:text-pink-400 text-sm">
                  +91 98765 43210
                </a>
              </div>
              
              {/* Hours */}
              <div className="flex items-start">
                <Clock className="h-4 w-4 mr-2 text-pink-400 mt-0.5 flex-shrink-0" />
                <div className="text-gray-300 text-sm">
                  <span>Mon-Sun: 9:00 AM - 8:00 PM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bengaluru Location */}
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-pink-500/20 hover:border-pink-500/40 transition-all duration-300">
            <div className="flex items-center mb-4">
              <div className="bg-[#82181A]/20 p-2 rounded-lg mr-3">
                <Building2 className="h-5 w-5 text-pink-300" />
              </div>
              <h3 className="text-lg font-bold text-white">Bengaluru</h3>
            </div>
            
            <div className="space-y-3">
              {/* Address */}
              <div className="flex items-start">
                <MapPin className="h-4 w-4 mr-2 text-pink-400 mt-0.5 flex-shrink-0" />
                <span className="text-gray-300 text-sm">
                  Building no.1 ground floor, 3 Stage, Basaveshwar Nagar, Rajaji Nagar Industrial Town, Basaveshwar Nagar, Bengaluru, Karnataka 560079
                </span>
              </div>
              
              {/* Phone */}
              <div className="flex items-center">
                <Phone className="h-4 w-4 mr-2 text-pink-400 flex-shrink-0" />
                <a href="tel:+919876543211" className="text-gray-300 hover:text-pink-400 text-sm">
                  +91 98765 43211
                </a>
              </div>
              
              {/* Hours */}
              <div className="flex items-start">
                <Clock className="h-4 w-4 mr-2 text-pink-400 mt-0.5 flex-shrink-0" />
                <div className="text-gray-300 text-sm">
                  <span>Mon-Sun: 10:00 AM - 9:00 PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Google Reviews Section */}
        <div className="bg-white/5 backdrop-blur-sm rounded-xl p-6 mb-8 border border-pink-500/20">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center">
            <span className="text-pink-400 mr-2">⭐</span> Client Reviews
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Review 1 */}
            <div className="bg-black/30 rounded-lg p-4">
              <div className="flex items-center mb-2">
                <span className="font-semibold text-white">Priya Sharma</span>
                <span className="ml-2 text-yellow-500">★★★★★</span>
              </div>
              <p className="text-gray-300 text-sm">"Best bridal makeup in Delhi! Highly professional team."</p>
            </div>
            
            {/* Review 2 */}
            <div className="bg-black/30 rounded-lg p-4">
              <div className="flex items-center mb-2">
                <span className="font-semibold text-white">Anjali Desai</span>
                <span className="ml-2 text-yellow-500">★★★★★</span>
              </div>
              <p className="text-gray-300 text-sm">"Amazing service and very hygienic. Love their hair treatments!"</p>
            </div>
            
            {/* Review 3 */}
            <div className="bg-black/30 rounded-lg p-4">
              <div className="flex items-center mb-2">
                <span className="font-semibold text-white">Neha Gupta</span>
                <span className="ml-2 text-yellow-500">★★★★★</span>
              </div>
              <p className="text-gray-300 text-sm">"Great experience at the Bengaluru branch. Will visit again!"</p>
            </div>
          </div>
          <div className="mt-3 text-right">
            <a href="#" className="text-pink-400 text-sm hover:underline">View all reviews →</a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700/50 my-6"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-3 md:space-y-0">
          <div className="text-center md:text-left">
            <p className="text-gray-400 text-xs">
              © {currentYear} Beauty Parlour for Women. All rights reserved.
            </p>
          </div>
          
          <div className="flex items-center space-x-2 text-gray-400">
  <span className="text-xs">Design & Develop by</span>
  <Heart className="h-3 w-3 text-pink-500 animate-pulse" />
  <a 
    href="https://https://digitalexpressindia.com/" 
    target="_blank" 
    rel="noopener noreferrer"
    className="text-xs font-medium text-[#82181A] hover:underline"
  >
    Digital Express India
  </a>
</div>
          
          <div className="text-xs text-gray-400">
            <span>Delhi | Bengaluru</span>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/919810952217" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-[#25D366] text-white p-3.5 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 z-50"
        aria-label="Chat on WhatsApp"
      >
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.76.982.998-3.675-.236-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.9 6.994c-.004 5.45-4.438 9.88-9.888 9.88m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.333.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.333 11.893-11.893 0-3.18-1.24-6.162-3.495-8.411"/>
        </svg>
      </a>
    </footer>
  );
};

export default ModernFooter;