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
     { 
      name: "Facial & Cleanup", 
      image: "/images/la.jpg",
      alt: "Facial and cleanup service"
    },
  ];

  return (
    <div className="min-h-screen bg-[#FEFCE9] flex flex-col items-center justify-start p-4 sm:p-6" id="women-services">
      {/* Heading at the top - responsive text sizes */}
      <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-gray-800 text-center mb-3 sm:mb-4 mt-4 sm:mt-6 new" >
       Experience the  <br />art of luxury{" "}
        <span className="second relative inline-block">
         grooming 
          <svg
            className="absolute -bottom-2 sm:-bottom-3 left-0 w-full h-2 sm:h-3 second"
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

      {/* Subtitle / description - responsive text */}
      <p className="text-gray-600 text-base sm:text-md md:text-lg text-center max-w-2xl mb-8 sm:mb-10 md:mb-12 px-2 exo">
        Discover our range of bespoke beauty and wellness services, designed to
        help you look and feel your best.
      </p>

      {/* Services displayed in circles with images - responsive grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6 md:gap-8 lg:gap-10 place-items-center w-full max-w-6xl">
        {services.map((service, index) => (
          <div key={index} className="flex flex-col items-center w-full max-w-[160px]">
            {/* Circular card with image - responsive size */}
            <div className="w-30 h-30 xs:w-32 xs:h-32 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-full bg-white shadow-xl overflow-hidden border-4 border-[#e1a900]  transition-all duration-300 hover:shadow-2xl hover:scale-105">
              <img 
                src={service.image} 
                alt={service.alt}
                className="w-full h-full object-cover"
              />
            </div>
            {/* Service name below circle - responsive text */}
            <span className="mt-2 sm:mt-3 md:mt-4 text-center text-gray-700 font-medium text-sm sm:text-base md:text-lg exo">
              {service.name}
            </span>
          </div>
        ))}
      </div>

     
    </div>
  );
};

export default BeautyParlourPage;