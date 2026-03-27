import React from "react";

const BeautyParlourPage = () => {
  const services = [
    "Hair Treatment",
    "Party Makeup",
    "Bridal Makeup",
    "Waxing",
    "Facial & Cleanup",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-white flex items-center justify-center p-4">
      {/* Card container matching the screenshot aesthetics */}
      <div className="max-w-4xl w-full bg-white/80 backdrop-blur-sm rounded-3xl shadow-2xl overflow-hidden border border-pink-100">
        <div className="grid md:grid-cols-2 gap-0">
          {/* Left side – Image or decorative element (kept minimal as per screenshot style) */}
          <div className="hidden md:block bg-cover bg-center relative" 
               style={{ backgroundImage: "url('https://images.unsplash.com/photo-1560066984-138412b9e4d4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80')" }}>
            <div className="absolute inset-0 bg-pink-200/20 backdrop-blur-[2px]"></div>
          </div>

          {/* Right side – Content exactly as described */}
          <div className="p-8 md:p-12 lg:p-14">
            {/* Heading section */}
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-gray-800 leading-tight">
              Professional <br />Beauty Parlour <br />
              <span className="text-pink-600 relative">
                for Women
                <svg className="absolute -bottom-2 left-0 w-16 h-2 text-pink-300" viewBox="0 0 100 20" preserveAspectRatio="none">
                  <path d="M0,10 Q20,0 40,10 T80,10" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round"/>
                </svg>
              </span>
            </h1>

            {/* Description line */}
            <p className="mt-6 text-gray-600 text-lg leading-relaxed">
              Discover our range of bespoke beauty and wellness services,
              designed to help you look and feel your best.
            </p>

            {/* Services list – exactly as in screenshot */}
            <ul className="mt-8 space-y-4">
              {services.map((service, index) => (
                <li key={index} className="flex items-center group">
                  <span className="w-2 h-2 bg-pink-400 rounded-full mr-4 group-hover:scale-150 transition-transform duration-200"></span>
                  <span className="text-gray-700 text-xl font-medium tracking-wide group-hover:text-pink-600 transition-colors">
                    {service}
                  </span>
                </li>
              ))}
            </ul>

            {/* Optional subtle button to match vibe (not in screenshot but adds modern touch) */}
            <div className="mt-10">
              <button className="px-8 py-3 bg-pink-600 text-white rounded-full shadow-md hover:bg-pink-700 transition-colors duration-300 font-medium tracking-wide hover:shadow-lg transform hover:-translate-y-0.5">
                Book Appointment
              </button>
              <p className="text-xs text-gray-400 mt-3 italic">* walk‑ins welcome</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BeautyParlourPage;