import React from "react";

const BranchLocatorPage = () => {
  const branches = [
    {
      city: "New Delhi",
      fullAddress: "B-89/B, above 24 seven, Block B, Kalkaji, New Delhi, Delhi 110019",
      shortAddress: "Kalkaji, New Delhi",
      phone: "+91 11 2345 6789",
      email: "delhi@beautyparlour.com",
      timing: "9:00 AM - 8:00 PM",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3505.586636190635!2d77.258670514405!3d28.528498982456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce3e3c3c3c3c3%3A0x6b1f2c8f9a5e4d0!2sKalkaji%2C%20New%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin",
      landmark: "Above 24 Seven Store",
      color: "from-amber-500 to-orange-600",
      icon: "🏛️"
    },
    {
      city: "Bengaluru",
      fullAddress: "Building no.1 ground floor, 3 Stage, Basaveshwar Nagar, Rajaji Nagar Industrial Town, Basaveshwar Nagar, Bengaluru, Karnataka 560079",
      shortAddress: "Basaveshwar Nagar, Bengaluru",
      phone: "+91 80 4123 4567",
      email: "bangalore@beautyparlour.com",
      timing: "10:00 AM - 9:00 PM",
      mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.985602402203!2d77.538947314304!3d12.978619090853!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3e3e3e3e3e3e%3A0x6b1f2c8f9a5e4d0!2sBasaveshwar%20Nagar%2C%20Bengaluru%2C%20Karnataka!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin",
      landmark: "Near Rajaji Nagar Industrial Town",
      color: "from-blue-500 to-purple-600",
      icon: "🌿"
    }
  ];

  return (
    <div className="min-h-screen bg-[#FBF3E9]">
      {/* Decorative Header with pattern */}
      <div className="relative overflow-hidden  new py-5 px-4">
       
        
        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-red-900 mb-4 new">
            Our <span className="text-black">Branches</span>
          </h1>
          <p className="text-black text-lg md:text-xl max-w-2xl mx-auto">
            Visit us at our two beautiful locations. We're waiting to pamper you!
          </p>
        </div>
        
        {/* Wave divider */}
       
      </div>

    
    </div>
  );
};

export default BranchLocatorPage;