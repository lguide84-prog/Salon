import React from "react";
import { Heart, Mail, Phone, MapPin, Instagram, Youtube, Facebook, Globe, Building2, Leaf, Trees, Sun, Flower2 } from "lucide-react";

const ModernFooter = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-gray-900 text-white pt-12 pb-8 exo overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        loading="lazy" 
        style={{
          backgroundImage: `url('/images/n1.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed'
        }}
      >
        {/* Dark Overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/50 to-black/55"></div>
      </div>

      {/* Decorative Elements */}
     
      {/* Main Content - Relative to appear above background */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer Content - 4 columns */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-10 mb-10">
          
          {/* Soorveer Yuva Section */}
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <img 
                src="/images/logo.png" 
                loading="lazy" 
                alt="Ayushmanbhava Group Logo" 
                className="h-25 w-25 rounded-full "
              />
              <div>
                <h2 className="text-2xl font-bold exo text-white mb-1">Ayushmanbhava Ngo</h2>
              
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed max-w-md">
            Working on Organic India concept - Making Himachal Pradesh the 2nd Organic State, in association with HP Govt, NGOs, and Cow Shelters. We have 1000 acres of Agriculture Land Bank in Himachal Pradesh at various locations.
            </p>
            
            {/* Social Media Icons - Mobile Center */}
            <div className="pt-4 lg:hidden">
              <h3 className="text-white font-semibold mb-4 text-center">Follow Us</h3>
              <div className="flex justify-center space-x-6">
                <a 
                  href="https://www.instagram.com/gaddi_gems/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-gray-800/80 backdrop-blur-sm hover:bg-[#50C779] p-3 rounded-full transition-all duration-300 transform hover:scale-110 hover:shadow-lg"
                  aria-label="Instagram"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a 
                  href="https://www.facebook.com/gaddi.gems.3" 
                  className="bg-gray-800/80 backdrop-blur-sm hover:bg-[#1877F2] p-3 rounded-full transition-all duration-300 transform hover:scale-110 hover:shadow-lg"
                  aria-label="Facebook"
                >
                  <Facebook className="h-5 w-5" />
                </a>
                <a 
                  href="https://www.youtube.com/channel/UCAiJH7h6eadpYVH8oNWdVVg/" 
                  className="bg-gray-800/80 backdrop-blur-sm hover:bg-[#FF0000] p-3 rounded-full transition-all duration-300 transform hover:scale-110 hover:shadow-lg"
                  aria-label="YouTube"
                >
                  <Youtube className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6 text-[#50C779] border-l-4 border-[#50C779] pl-3">Quick Links</h3>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Our Programs'].map((item) => (
                <li key={item}>
                  <a 
                    href="#" 
                    className="text-gray-300 hover:text-[#50C779] transition-colors duration-300 hover:pl-2 flex items-center group"
                  >
                    <span className="w-2 h-2 bg-[#50C779] rounded-full opacity-0 group-hover:opacity-100 mr-3 transition-all duration-300"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Ayushmanbhava Group Section */}
          <div className="bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-[#50C779]/20 hover:border-[#50C779]/40 transition-all duration-300">
            <div className="flex items-center mb-4">
              <div className="bg-[#50C779]/20 p-2 rounded-lg mr-3">
                <Leaf className="h-6 w-6 text-[#50C779]" />
              </div>
              <h3 className="text-xl font-bold text-white">Ayushmanbhava Group</h3>
            </div>
            
            <p className="text-gray-300 text-sm mb-3">
              Working on <span className="text-[#50C779] font-semibold">Organic India concept</span> - Making Himachal Pradesh the 2nd Organic State
            </p>

            <div className="space-y-3 mb-4">
              <div className="flex items-start">
                <MapPin className="h-4 w-4 mr-2 text-[#50C779] mt-1 flex-shrink-0" />
                <span className="text-gray-300 text-xs">
                  <span className="font-semibold text-white">Head Office:</span> Goregaon (West), Mumbai
                </span>
              </div>
              
              <div className="flex items-start">
                <Building2 className="h-4 w-4 mr-2 text-[#50C779] mt-1 flex-shrink-0" />
                <span className="text-gray-300 text-xs">
                  <span className="font-semibold text-white">Branches:</span> Delhi-NCR, Surat, Jammu, Kurukshetra, Kasol
                </span>
              </div>

              <div className="flex items-start">
                <Trees className="h-4 w-4 mr-2 text-[#50C779] mt-1 flex-shrink-0" />
                <span className="text-gray-300 text-xs">
                  <span className="font-semibold text-white">Wellness Village:</span> Near Nangal Dam with Naturopathy, Cow Shelters, Meditation Centre
                </span>
              </div>

              <div className="flex items-start">
                <Sun className="h-4 w-4 mr-2 text-[#50C779] mt-1 flex-shrink-0" />
                <span className="text-gray-300 text-xs">
                  <span className="font-semibold text-white">Land Bank:</span> 1000+ acres in Himachal Pradesh
                </span>
              </div>
            </div>

            <div className="bg-[#50C779]/10 rounded-lg p-3 border border-[#50C779]/20">
              <p className="text-[#50C779] text-xs font-semibold mb-1">🌿 Tarun Anand</p>
              <div className="flex items-center text-gray-300 text-xs">
                <Phone className="h-3 w-3 mr-1" />
                <span className="mr-2">+91 9505971133</span>
                <span>| +91 7715011000</span>
              </div>
            </div>
          </div>

          {/* Contact Info & Social */}
          <div className="space-y-6">
            <h3 className="text-xl font-bold mb-6 text-[#50C779] border-l-4 border-[#50C779] pl-3">Contact Info</h3>
            
            {/* Soorveer Contact */}
            <div className="bg-white/5 backdrop-blur-sm rounded-lg p-4">
              <h4 className="font-semibold text-white mb-3 text-sm">Aayushmanbhava Group</h4>
              <div className="space-y-3">
                <div className="flex items-start">
                  <MapPin className="h-4 w-4 mr-2 text-[#50C779] mt-1 flex-shrink-0" />
                  <span className="text-gray-300 text-xs">
                   Head Office: Goregaon (West), Mumbai
                  </span>
                </div>
                <div className="flex items-center">
                  <Phone className="h-4 w-4 mr-2 text-[#50C779] flex-shrink-0" />
                  <a href="tel: +919505971133" className="text-gray-300 hover:text-[#50C779] text-xs">
                   +91 9505971133
+91 7715011000
                  </a>
                </div>
               
              </div>
            </div>

            {/* Social Media Icons - Desktop */}
            <div className="pt-2">
              <h3 className="text-white font-semibold mb-4">Follow Us</h3>
              <div className="flex space-x-3">
                <a 
                  href="#" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-gray-800/80 backdrop-blur-sm hover:bg-gradient-to-br hover:from-[#833AB4] hover:via-[#FD1D1D] hover:to-[#FCAF45] p-3 rounded-full transition-all duration-300 transform hover:scale-110 hover:shadow-lg group"
                  aria-label="Instagram"
                >
                  <Instagram className="h-4 w-4 group-hover:text-white" />
                </a>
                <a 
                  href="#" 
                  className="bg-gray-800/80 backdrop-blur-sm hover:bg-[#1877F2] p-3 rounded-full transition-all duration-300 transform hover:scale-110 hover:shadow-lg group"
                  aria-label="Facebook"
                >
                  <Facebook className="h-4 w-4 group-hover:text-white" />
                </a>
                <a 
                  href="#" 
                  className="bg-gray-800/80 backdrop-blur-sm hover:bg-[#FF0000] p-3 rounded-full transition-all duration-300 transform hover:scale-110 hover:shadow-lg group"
                  aria-label="YouTube"
                >
                  <Youtube className="h-4 w-4 group-hover:text-white" />
                </a>
              </div>
            </div>

            {/* Registration Badge */}
            <div className="bg-[#50C779]/10 backdrop-blur-sm rounded-lg p-3 border border-[#50C779]/20">
              <p className="text-gray-300 text-xs">
                <span className="text-[#50C779] font-semibold">✅ Registered:</span> PAN-India basis under all applicable Acts
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700/50 my-8"></div>

        {/* Bottom Footer */}
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-center md:text-left">
            <p className="text-gray-400 text-xs">
              © {currentYear}  Ayushmanbhava Group. All rights reserved.
            </p>
          </div>
          
          <div className="flex items-center space-x-2 text-gray-400">
            <span className="text-xs">Made with</span>
            <Heart className="h-4 w-4 text-red-500 animate-pulse" />
            <span className="text-xs">for a better tomorrow</span>
          </div>
          
          
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/919505971133" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:shadow-xl transform hover:scale-110 transition-all duration-300 z-50"
        aria-label="Chat on WhatsApp"
      >
        <svg className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.76.982.998-3.675-.236-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.9 6.994c-.004 5.45-4.438 9.88-9.888 9.88m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.333.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.333 11.893-11.893 0-3.18-1.24-6.162-3.495-8.411"/>
        </svg>
      </a>
    </footer>
  );
};

export default ModernFooter;