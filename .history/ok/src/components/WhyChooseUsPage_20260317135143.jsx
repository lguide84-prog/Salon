import React from "react";

const WhyChooseUsPage = () => {
  const reasons = [
    {
      title: "Extensive range of beauty and grooming services.",
      icon: "✨",
    },
    {
      title: "Experienced, professional beauticians and stylists.",
      icon: "💇‍♀️",
    },
    {
      title: "Central location serving major sectors and cities.",
      icon: "📍",
    },
    {
      title: "Commitment to quality, cleanliness, and affordability.",
      icon: "🌟",
    }
  ];

  return (
    <div className="min-h-screen bg-[#FBF3E9] flex items-center justify-center p-4 sm:p-6">
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-xl overflow-hidden">
        
        {/* Header */}
        <div className="bg-[#82181A] p-6 md:p-8 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
            Why Choose <span className="text-[#FFD700]">Us?</span>
          </h1>
          <div className="w-16 h-1 bg-[#FFD700] mx-auto mt-3"></div>
        </div>

        {/* Reasons List */}
        <div className="p-6 md:p-10">
          <div className="space-y-5">
            {reasons.map((reason, index) => (
              <div 
                key={index} 
                className="flex items-start gap-4 group"
              >
                {/* Icon */}
                <div className="flex-shrink-0 w-12 h-12 bg-[#82181A]/10 rounded-full flex items-center justify-center text-2xl group-hover:bg-[#82181A] group-hover:text-white transition-colors duration-300">
                  {reason.icon}
                </div>
                
                {/* Text */}
                <div className="flex-1 pt-2.5">
                  <p className="text-gray-700 text-base md:text-lg">
                    {reason.title}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Border */}
          <div className="border-t border-gray-200 my-8"></div>

          {/* CTA */}
          <div className="text-center">
            <button className="bg-[#82181A] text-white px-8 py-3 rounded-full font-medium hover:bg-[#6b1315] transition-colors shadow-md">
              Book Appointment
            </button>
            <p className="text-gray-500 text-sm mt-3">
              ✨ Walk-ins welcome
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyChooseUsPage;