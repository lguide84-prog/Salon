import React from "react";
import { Heart, Mail, Phone, MapPin, Instagram, Youtube, Facebook, Globe, Building2, Leaf, Trees, Sun, Flower2, Clock, Star } from "lucide-react";

const ModernFooter = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gradient-to-br from-amber-900 via-amber-800 to-yellow-900 text-white pt-12 pb-8 overflow-hidden">
      {/* Decorative Gold Pattern Overlay */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-full h-full" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 5 L35 15 L45 15 L38 23 L41 33 L30 28 L19 33 L22 23 L15 15 L25 15 Z' fill='%23FFD700' fill-opacity='0.3'/%3E%3C/svg%3E")`,
          backgroundSize: '40px'
        }}></div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content - 3 columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
          
          {/* Salon Logo & Info Section */}
          <div className="space-y-5">
            <div className="flex items-center space-x-4">
              <div className="h-20 w-20 rounded-full bg-gradient-to-br from-amber-400 to-yellow-600 flex items-center justify-center text-white text-2xl font-bold shadow-lg border-2 border-amber-300">
                <img src="/images/logo.png" className="h-full w-full rounded-full object-cover" alt="Aativa Salon" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white mb-1 font-serif">Aativa Salon</h2>
                <span className="text-amber-300 text-sm font-semibold tracking-wide">✨ Unisex Premium Salon ✨</span>
              </div>
            </div>
            <p className="text-amber-100 text-sm leading-relaxed">
              Premium beauty and wellness services in Delhi & Bengaluru. 
              Hair treatments, bridal makeup, facials, and more with golden touch excellence.
            </p>
            
            {/* Social Media Icons - Gold Theme */}
            <div className="flex space-x-3 pt-2">
              <a 
                href="#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-amber-800/50 hover:bg-gradient-to-r hover:from-amber-500 hover:to-yellow-500 p-2.5 rounded-full transition-all duration-300 transform hover:scale-110 border border-amber-400/30"
                aria-label="Instagram"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a 
                href="#" 
                className="bg-amber-800/50 hover:bg-gradient-to-r hover:from-amber-500 hover:to-yellow-500 p-2.5 rounded-full transition-all duration-300 transform hover:scale-110 border border-amber-400/30"
                aria-label="Facebook"
              >
                <Facebook className="h-4 w-4" />
              </a>
              <a 
                href="#" 
                className="bg-amber-800/50 hover:bg-gradient-to-r hover:from-amber-500 hover:to-yellow-500 p-2.5 rounded-full transition-all duration-300 transform hover:scale-110 border border-amber-400/30"
                aria-label="YouTube"
              >
                <Youtube className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Delhi Location - Gold Accent */}
          <div className="bg-gradient-to-br from-amber-800/30 to-amber-900/30 backdrop-blur-sm rounded-xl p-5 border border-amber-500/30 hover:border-amber-400/60 transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/10">
            <div className="flex items-center mb-4">
              <div className="bg-gradient-to-br from-amber-500 to-yellow-600 p-2 rounded-lg mr-3 shadow-md">
                <Building2 className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-lg font-bold text-white font-serif">New Delhi</h3>
            </div>
            
            <div className="space-y-3">
              {/* Address */}
              <div className="flex items-start">
                <MapPin className="h-4 w-4 mr-2 text-amber-400 mt-0.5 flex-shrink-0" />
                <span className="text-amber-100 text-sm">
                  B-89/B, above 24 seven, Block B, Kalkaji, New Delhi, Delhi 110019
                </span>
              </div>
              
              {/* Phone */}
              <div className="flex items-center">
                <Phone className="h-4 w-4 mr-2 text-amber-400 flex-shrink-0" />
                <a href="tel:+919810952217" className="text-amber-100 hover:text-amber-300 text-sm transition">
                  +91 9810952217
                </a>
              </div>
              
              {/* Hours */}
              <div className="flex items-start">
                <Clock className="h-4 w-4 mr-2 text-amber-400 mt-0.5 flex-shrink-0" />
                <div className="text-amber-100 text-sm">
                  <span>Mon-Sun: 9:00 AM - 8:00 PM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bengaluru Location - Gold Accent */}
          <div className="bg-gradient-to-br from-amber-800/30 to-amber-900/30 backdrop-blur-sm rounded-xl p-5 border border-amber-500/30 hover:border-amber-400/60 transition-all duration-300 hover:shadow-lg hover:shadow-amber-500/10">
            <div className="flex items-center mb-4">
              <div className="bg-gradient-to-br from-amber-500 to-yellow-600 p-2 rounded-lg mr-3 shadow-md">
                <Building2 className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-lg font-bold text-white font-serif">Bengaluru</h3>
            </div>
            
            <div className="space-y-3">
              {/* Address */}
              <div className="flex items-start">
                <MapPin className="h-4 w-4 mr-2 text-amber-400 mt-0.5 flex-shrink-0" />
                <span className="text-amber-100 text-sm">
                  Building no.1 ground floor, 3 Stage, Basaveshwar Nagar, Rajaji Nagar Industrial Town, Basaveshwar Nagar, Bengaluru, Karnataka 560079
                </span>
              </div>
              
              {/* Phone */}
              <div className="flex items-center">
                <Phone className="h-4 w-4 mr-2 text-amber-400 flex-shrink-0" />
                <a href="tel:+919810952217" className="text-amber-100 hover:text-amber-300 text-sm transition">
                  +91 9810952217
                </a>
              </div>
              
              {/* Hours */}
              <div className="flex items-start">
                <Clock className="h-4 w-4 mr-2 text-amber-400 mt-0.5 flex-shrink-0" />
                <div className="text-amber-100 text-sm">
                  <span>Mon-Sun: 10:00 AM - 9:00 PM</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Google Reviews Section - Gold Theme */}
        <div className="bg-gradient-to-br from-amber-800/20 to-amber-900/20 backdrop-blur-sm rounded-xl p-6 mb-8 border border-amber-500/30">
          <h3 className="text-lg font-bold text-white mb-4 flex items-center font-serif">
            <Star className="h-5 w-5 text-amber-400 mr-2 fill-current" />
            <span>Client Golden Reviews</span>
            <Star className="h-5 w-5 text-amber-400 ml-2 fill-current" />
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Review 1 */}
            <div className="bg-black/20 rounded-lg p-4 border border-amber-500/20 hover:border-amber-400/40 transition-all">
              <div className="flex items-center mb-2">
                <span className="font-semibold text-white">Priya Sharma</span>
                <div className="ml-2 flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3 w-3 text-amber-400 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-amber-100 text-sm">"Best bridal makeup in Delhi! Highly professional team with golden touch."</p>
            </div>
            
            {/* Review 2 */}
            <div className="bg-black/20 rounded-lg p-4 border border-amber-500/20 hover:border-amber-400/40 transition-all">
              <div className="flex items-center mb-2">
                <span className="font-semibold text-white">Anjali Desai</span>
                <div className="ml-2 flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3 w-3 text-amber-400 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-amber-100 text-sm">"Amazing service and very hygienic. Love their premium hair treatments!"</p>
            </div>
            
            {/* Review 3 */}
            <div className="bg-black/20 rounded-lg p-4 border border-amber-500/20 hover:border-amber-400/40 transition-all">
              <div className="flex items-center mb-2">
                <span className="font-semibold text-white">Neha Gupta</span>
                <div className="ml-2 flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3 w-3 text-amber-400 fill-current" />
                  ))}
                </div>
              </div>
              <p className="text-amber-100 text-sm">"Great experience at the Bengaluru branch. Will definitely visit again!"</p>
            </div>
          </div>
          <div className="mt-3 text-right">
            <a href="#" className="text-amber-400 text-sm hover:text-amber-300 transition hover:underline inline-flex items-center">
              View all reviews →
            </a>
          </div>
        </div>

        {/* Divider with Gold Gradient */}
        <div className="h-px bg-gradient-to-r from-transparent via-amber-500 to-transparent my-6"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-3 md:space-y-0">
          <div className="text-center md:text-left">
            <p className="text-amber-200 text-xs">
              © {currentYear} Aativa Salon - Premium Unisex Salon. All rights reserved.
            </p>
          </div>
          
          <div className="flex items-center space-x-2 text-amber-200">
            <span className="text-xs">Design & Develop by</span>
            <Heart className="h-3 w-3 text-amber-400 animate-pulse fill-current" />
            <a 
              href="https://digitalexpressindia.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-xs font-medium text-amber-400 hover:text-amber-300 transition hover:underline"
            >
              Digital Express India
            </a>
          </div>
          
          <div className="text-xs text-amber-200">
            <span>✨ Delhi | Bengaluru ✨</span>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Button - Gold Accent */}
      <a 
        href="https://wa.me/919810952217" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-gradient-to-r from-green-500 to-green-600 text-white p-3.5 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 z-50 border-2 border-amber-400/50"
        aria-label="Chat on WhatsApp"
      >
        <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.76.982.998-3.675-.236-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.9 6.994c-.004 5.45-4.438 9.88-9.888 9.88m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.333.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.333 11.893-11.893 0-3.18-1.24-6.162-3.495-8.411"/>
        </svg>
      </a>

      {/* Optional: Add subtle animation keyframes */}
      <style>{`
        @keyframes subtleGlow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.6; }
        }
        .animate-glow {
          animation: subtleGlow 2s ease-in-out infinite;
        }
      `}</style>
    </footer>
  );
};

export default ModernFooter;