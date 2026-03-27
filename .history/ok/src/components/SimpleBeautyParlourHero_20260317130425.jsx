import React from "react";

const BeautyParlourPage = () => {
  const services = [
    { name: "Hair Treatment", emoji: "💇‍♀️" },
    { name: "Party Makeup", emoji: "✨" },
    { name: "Bridal Makeup", emoji: "👰" },
    { name: "Waxing", emoji: "🌸" },
    { name: "Facial & Cleanup", emoji: "🧖‍♀️" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-rose-50 to-white flex flex-col items-center justify-center p-6">
      {/* Heading at the top */}
      <h1 className="text-5xl md:text-6xl font-serif font-bold text-gray-800 text-center mb-4 new">
        Professional <br />Beauty Parlour{" "}
        <span className="text-pink-500 relative">
          for Women
          <svg
            className="absolute -bottom-3 left-0 w-full h-3 text-pink-300"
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
      <p className="text-gray-600 text-xl text-center max-w-2xl mb-12">
        Discover our range of bespoke beauty and wellness services, designed to
        help you look and feel your best.
      </p>

      {/* Services displayed in circles */}
      <div className="flex flex-wrap justify-center gap-10 md:gap-16">
        {services.map((service, index) => (
          <div key={index} className="flex flex-col items-center w-40">
            {/* Circular card */}
            <div className="w-40 h-40 rounded-full bg-white shadow-xl flex items-center justify-center border-4 border-pink-200 hover:border-pink-400 transition-colors duration-300 hover:shadow-2xl">
              <span className="text-5xl">{service.emoji}</span>
            </div>
            {/* Service name below circle */}
            <span className="mt-4 text-center text-gray-700 font-medium text-lg">
              {service.name}
            </span>
          </div>
        ))}
      </div>

      {/* Optional appointment button */}
      <div className="mt-16">
        <button className="px-10 py-4 bg-pink-500 text-white rounded-full text-lg shadow-lg hover:bg-pink-600 transition transform hover:-translate-y-1">
          Book Appointment
        </button>
        <p className="text-gray-400 text-sm mt-3 text-center">✨ walk‑ins welcome</p>
      </div>
    </div>
  );
};

export default BeautyParlourPage;