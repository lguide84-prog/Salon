import React from "react";

const BeautyParlourPage = () => {
  const services = [
    { 
      name: "Hair Treatment", 
      image:"/images/la4.jpg",
      alt: "Hair treatment service"
    },
    { 
      name: "Party Makeup", 
      image: "/images/la3.jpg",
      alt: "Party makeup service"
    },
    { 
      name: "Bridal Makeup", 
      image: "/images/la2.jpg",
      alt: "Bridal makeup service"
    },
    { 
      name: "Waxing", 
      image: "/images/la1.jpg",
      alt: "Waxing service"
    },
    { 
      name: "Facial & Cleanup", 
      image: "/images/la.jpg",
      alt: "Facial and cleanup service"
    },
  ];

  return (
    <div className="min-h-screen bg-[#FBF3E9] flex flex-col md:flex-row">
      {/* Sidebar - visible on medium screens and above */}
      <div className="w-full md:w-64 lg:w-72 bg-[#82181A] text-white p-6 flex flex-col">
        {/* Logo / Brand */}
        <div className="mb-8">
          <h2 className="text-2xl font-serif font-bold">Beauty</h2>
          <p className="text-red-200 text-sm">Parlour for Women</p>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1">
          <ul className="space-y-4">
            <li className="hover:bg-red-700 p-2 rounded-lg transition cursor-pointer">
              <span className="flex items-center gap-3">
                <span>🏠</span> Home
              </span>
            </li>
            <li className="hover:bg-red-700 p-2 rounded-lg transition cursor-pointer">
              <span className="flex items-center gap-3">
                <span>💇‍♀️</span> Services
              </span>
            </li>
            <li className="hover:bg-red-700 p-2 rounded-lg transition cursor-pointer">
              <span className="flex items-center gap-3">
                <span>📅</span> Book Appointment
              </span>
            </li>
            <li className="hover:bg-red-700 p-2 rounded-lg transition cursor-pointer">
              <span className="flex items-center gap-3">
                <span>👤</span> About Us
              </span>
            </li>
            <li className="hover:bg-red-700 p-2 rounded-lg transition cursor-pointer">
              <span className="flex items-center gap-3">
                <span>📞</span> Contact
              </span>
            </li>
          </ul>
        </nav>

        {/* Sidebar Footer */}
        <div className="mt-auto pt-6 border-t border-red-700">
          <p className="text-sm text-red-200">Open: 9am - 8pm</p>
          <p className="text-sm text-red-200 mt-1">📞 +91 98765 43210</p>
        </div>
      </div>

      {/* Main Content - scrollable area */}
      <div className="flex-1 overflow-y-auto p-4 sm:p-6">
        {/* Heading at the top */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-gray-800 text-center mb-3 sm:mb-4 mt-2 sm:mt-4">
          Professional <br />Beauty Parlour{" "}
          <span className="text-[#82181A] relative inline-block">
            for Women
            <svg
              className="absolute -bottom-2 sm:-bottom-3 left-0 w-full h-2 sm:h-3 text-red-700"
              viewBox="0 0 200 20"
              preserveAspectRatio="none"
            >
              <path
                d="M0,10 Q30,0 60,10 T120,10 T180,10"
                stroke="currentColor"
                strokeWidth="4"
                fill="none"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h1>

        {/* Subtitle / description */}
        <p className="text-gray-600 text-base sm:text-lg md:text-xl text-center max-w-2xl mb-8 sm:mb-10 md:mb-12 px-2 mx-auto">
          Discover our range of bespoke beauty and wellness services, designed to
          help you look and feel your best.
        </p>

        {/* Services displayed in circles with images - responsive grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 md:gap-8 lg:gap-10 place-items-center w-full max-w-6xl mx-auto">
          {services.map((service, index) => (
            <div key={index} className="flex flex-col items-center w-full max-w-[160px]">
              {/* Circular card with image */}
              <div className="w-28 h-28 xs:w-32 xs:h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-full bg-white shadow-xl overflow-hidden border-4 border-[#82181A] hover:border-red-800 transition-all duration-300 hover:shadow-2xl hover:scale-105">
                <img 
                  src={service.image} 
                  alt={service.alt}
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Service name below circle */}
              <span className="mt-2 sm:mt-3 md:mt-4 text-center text-gray-700 font-medium text-sm sm:text-base md:text-lg">
                {service.name}
              </span>
            </div>
          ))}
        </div>

        {/* Appointment button */}
        <div className="mt-8 sm:mt-10 md:mt-12 lg:mt-16 mb-4 sm:mb-6 text-center">
          <button className="px-6 sm:px-8 md:px-10 py-2 sm:py-3 md:py-4 bg-[#82181A] text-white rounded-full text-sm sm:text-base md:text-lg shadow-lg hover:bg-red-800 transition transform hover:-translate-y-1">
            Book Appointment
          </button>
          <p className="text-gray-500 text-xs sm:text-sm mt-2 sm:mt-3">✨ walk‑ins welcome</p>
        </div>
      </div>
    </div>
  );
};

export default BeautyParlourPage;