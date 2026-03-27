import React from 'react';
import { Sparkles, Award, Users, Star, Heart, Scissors, Flower2, Calendar, Clock, CheckCircle, Crown } from 'lucide-react';

const AboutUs = () => {
  const features = [
    { icon: Users, title: "Expert Artists", description: "Highly trained professionals with years of experience" },
    { icon: Award, title: "Premium Products", description: "Using only top-quality international brands" },
    { icon: Sparkles, title: "Hygiene First", description: "Strict sterilization and cleanliness protocols" },
    { icon: Heart, title: "Client Satisfaction", description: "100% satisfaction guaranteed with every service" }
  ];

  return (
    <section className="relative py-20 bg-gradient-to-br from-amber-50 via-yellow-50 to-orange-50 overflow-hidden">
      {/* Decorative Gold Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 right-10 w-72 h-72 bg-amber-300/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl"></div>
        
        {/* Gold Sparkle Pattern */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 5 L35 15 L45 15 L38 23 L41 33 L30 28 L19 33 L22 23 L15 15 L25 15 Z' fill='%23D4AF37'/%3E%3C/svg%3E")`,
          backgroundSize: '40px'
        }}></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          
          {/* Left Side - Image with Gold Frame */}
          <div className="w-full lg:w-1/2">
            <div className="relative group">
              {/* Gold Glow Effect */}
              <div className="absolute -inset-4 bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-400 rounded-2xl blur-2xl opacity-40 group-hover:opacity-60 transition duration-500"></div>
              
              {/* Main Image Container */}
              <div className="relative bg-gradient-to-br from-amber-400 via-yellow-500 to-amber-600 rounded-2xl p-1 shadow-2xl">
                <div className="bg-white rounded-xl overflow-hidden">
                  <img 
                    src="/images/about-image.jpg" 
                    alt="Aativa Salon - About Us"
                    className="w-full h-auto object-cover rounded-xl transform transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </div>
              
              {/* Decorative Gold Elements */}
              <div className="absolute -top-5 -right-5 w-16 h-16 bg-gradient-to-br from-amber-400 to-yellow-500 rounded-full flex items-center justify-center shadow-xl animate-pulse">
                <Crown className="h-8 w-8 text-white" />
              </div>
              <div className="absolute -bottom-5 -left-5 w-12 h-12 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-full flex items-center justify-center shadow-lg">
                <Star className="h-6 w-6 text-white fill-current" />
              </div>
              
              {/* Experience Badge */}
              <div className="absolute bottom-8 right-8 bg-white/95 backdrop-blur-sm rounded-lg px-4 py-2 shadow-lg border border-amber-200">
                <div className="text-center">
                  <span className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent">10+</span>
                  <p className="text-xs text-gray-600">Years of Excellence</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Content */}
          <div className="w-full lg:w-1/2 space-y-6">
            {/* Section Badge */}
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-100 to-yellow-100 px-4 py-2 rounded-full border border-amber-300">
              <Sparkles className="h-4 w-4 text-amber-600" />
              <span className="text-sm font-semibold text-amber-700 uppercase tracking-wide">About Aativa Salon</span>
            </div>

            {/* Main Title */}
            <h2 className="text-4xl md:text-5xl font-bold font-serif leading-tight">
              <span className="bg-gradient-to-r from-amber-600 via-yellow-500 to-amber-600 bg-clip-text text-transparent">
                Where Luxury
              </span>
              <br />
              <span className="bg-gradient-to-r from-yellow-500 via-amber-500 to-yellow-600 bg-clip-text text-transparent">
                Meets Beauty
              </span>
            </h2>

            {/* Description Paragraphs */}
            <div className="space-y-4 text-gray-700">
              <p className="leading-relaxed">
               Ms. Anjali Arora, the visionary behind AATIVA SALON, is a
celebrated name in the beauty and wellness industry.
With over a decade of experience, she has built a brand
that stands for elegance, excellence, and
empowerment. Anjali's philosophy focuses on delivering
consistent quality, creating unforgettable experiences,
and empowering individuals. She now aims to extend
her vision through franchising, inviting passionate
entrepreneurs to bring luxury salon experiences to new
neighborhoods.
              </p>
              <p className="leading-relaxed">
                With over a decade of experience in the beauty industry, our team of expert artists stays 
                updated with the latest trends and techniques. We use only premium, internationally certified 
                products to ensure the best results for our clients. From bridal makeup to hair treatments, 
                facials to grooming, we offer a comprehensive range of services tailored to your unique needs.
              </p>
              <p className="leading-relaxed">
                Our commitment to hygiene, quality, and customer satisfaction sets us apart. Every service 
                is delivered with meticulous attention to detail, ensuring you leave our salon feeling refreshed, 
                rejuvenated, and radiant.
              </p>
            </div>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-3 group">
                  <div className="bg-gradient-to-br from-amber-100 to-yellow-100 p-2 rounded-lg group-hover:scale-110 transition-transform duration-300">
                    <feature.icon className="h-5 w-5 text-amber-600" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800 group-hover:text-amber-700 transition">
                      {feature.title}
                    </h4>
                    <p className="text-sm text-gray-500">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Stats Section */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-amber-200">
              <div className="text-center">
                <div className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent">5000+</div>
                <p className="text-xs text-gray-500">Happy Clients</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent">10+</div>
                <p className="text-xs text-gray-500">Years Experience</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold bg-gradient-to-r from-amber-600 to-yellow-600 bg-clip-text text-transparent">4.9</div>
                <p className="text-xs text-gray-500">Google Rating</p>
              </div>
            </div>

            {/* CTA Button */}
            <div className="pt-4">
              <button className="group px-8 py-3.5 bg-gradient-to-r from-amber-500 via-yellow-500 to-amber-500 text-white font-semibold rounded-full shadow-lg hover:shadow-2xl hover:shadow-amber-500/30 transition-all duration-300 transform hover:scale-105 flex items-center gap-2">
                <span>Discover Our Services</span>
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gold Wave */}
      <div className="absolute bottom-0 left-0 w-full">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M0 60L60 55C120 50 240 40 360 35C480 30 600 30 720 32.5C840 35 960 40 1080 42.5C1200 45 1320 45 1380 45L1440 45V60H1380C1320 60 1200 60 1080 60C960 60 840 60 720 60C600 60 480 60 360 60C240 60 120 60 60 60H0Z" fill="#FEF3C7" fillOpacity="0.6"/>
        </svg>
      </div>

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default AboutUs;