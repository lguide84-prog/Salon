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
      <div className="max-w-4xl w-full bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Header with brand color */}
        <div className="bg-[#82181A] p-8 text-center">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white">
            Why Choose <span className="text-yellow-300">Us?</span>
          </h1>
          <div className="w-24 h-1 bg-yellow-300 mx-auto mt-4"></div>
        </div>

        {/* Reasons List */}
        <div className="p-8 md:p-12">
          <div className="space-y-6">
            {reasons.map((reason, index) => (
              <div 
                key={index} 
                className="flex items-start gap-5 group border-b border-gray-100 pb-6 last:border-0"
              >
                {/* Icon Circle */}
                <div className="flex-shrink-0 w-14 h-14 bg-[#82181A]/10 rounded-full flex items-center justify-center text-3xl group-hover:bg-[#82181A] group-hover:text-white transition-all duration-300">
                  {reason.icon}
                </div>
                
                {/* Reason Text */}
                <div className="flex-1 pt-2">
                  <p className="text-gray-800 text-lg md:text-xl font-medium">
                    {reason.title}
                  </p>
                </div>

                {/* Decorative dot */}
                <div className="flex-shrink-0 w-2 h-2 bg-[#82181A] rounded-full mt-4 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </div>
            ))}
          </div>

          {/* Simple Bottom CTA */}
          <div className="mt-10 text-center">
            <button className="bg-[#82181A] text-white px-8 py-3 rounded-full font-semibold hover:bg-red-800 transition shadow-lg">
              Book Appointment
            </button>
            <p className="text-gray-500 text-sm mt-3">✨ walk-ins welcome</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyChooseUsPage;