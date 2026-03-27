import React, { useState, useEffect } from 'react';
import { 
  Star, ChevronLeft, ChevronRight, Quote,
  User, MapPin, Calendar, Heart, ThumbsUp,
  Sparkles, Scissors, Zap, MessageCircle, Share2, Camera
} from 'lucide-react';

const BeautyParlourReviews = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoplay, setAutoplay] = useState(true);
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);

  const reviews = [
    {
      id: 1,
      name: "Priya Sharma",
      location: "Kalkaji, Delhi",
      rating: 5,
      date: "March 2024",
      type: "Bridal Makeup",
      title: "Best Bridal Makeup Experience!",
      comment: "Meri shaadi ka makeup yahan karwaya tha. Bahut hi professional team hai. Makeup natural tha aur poore event tak fresh raha. Thank you team!",
      images: ["/bridal-1", "/bridal-2"],
      tags: ["Bridal", "Makeup", "Wedding"],
      helpful: 67,
      response: "Thank you Priya ji! Aapki shadi ka part banna humare liye samman ki baat thi. ❤️"
    },
    {
      id: 2,
      name: "Anjali Desai",
      location: "Greater Kailash, Delhi",
      rating: 5,
      date: "February 2024",
      type: "Party Makeup",
      title: "Amazing Party Look",
      comment: "New year party ke liye makeup karwaya. Sabne bohot compliment diya. Staff bahut friendly hai aur rates bhi reasonable hain.",
      images: ["/party-1", "/party-2"],
      tags: ["Party", "Makeup", "New Year"],
      helpful: 45
    },
    {
      id: 3,
      name: "Neha Gupta",
      location: "Basaveshwar Nagar, Bengaluru",
      rating: 5,
      date: "January 2024",
      type: "Hair Treatment",
      title: "Best Hair Spa in Town",
      comment: "Hair treatment bahut acha kiya yahan. Mere dry hairs mein bohot shine aaya. Staff bohot professional hai aur hygiene ka bhi dhyan rakhte hain.",
      images: ["/hair-1"],
      tags: ["Hair Spa", "Treatment"],
      helpful: 89,
      response: "Neha ji, aapki khushi humari sabse badi reward hai! ✨"
    },
    {
      id: 4,
      name: "Ritu Singh",
      location: "Indiranagar, Bengaluru",
      rating: 5,
      date: "December 2023",
      type: "Facial",
      title: "Glowing Skin Facial",
      comment: "Facial bahut relaxing tha. Skin mein glow aa gaya. Products bhi premium use kiye. Definitely recommend!",
      tags: ["Facial", "Skincare"],
      helpful: 56
    },
    {
      id: 5,
      name: "Kavita Reddy",
      location: "Jayanagar, Bengaluru",
      rating: 5,
      date: "November 2023",
      type: "Bridal Makeup",
      title: "Sister's Wedding Makeup",
      comment: "Meri behen ki shaadi ka makeup karwaya. Unki jhalak dekhke sab hairan reh gaye. Bohot natural aur elegant look diya. Thank you!",
      images: ["/bridal-3"],
      tags: ["Bridal", "Wedding", "Makeup"],
      helpful: 78,
      response: "Kavita ji, aapke family ka part banna humara saubhagya tha! 🌸"
    },
    {
      id: 6,
      name: "Meera Nair",
      location: "Koramangala, Bengaluru",
      rating: 4,
      date: "October 2023",
      type: "Waxing",
      title: "Painless Waxing Experience",
      comment: "Waxing bahut clean thi aur pain bhi bohot kam tha. Staff bahut gentle hai. Definitely coming back!",
      tags: ["Waxing", "Hygiene"],
      helpful: 34
    },
    {
      id: 7,
      name: "Sneha Kapoor",
      location: "Saket, Delhi",
      rating: 5,
      date: "September 2023",
      type: "Party Makeup",
      title: "Best Makeup Artist in Delhi",
      comment: "Diwali party ke liye makeup karwaya. Bohot achha laga. Makeup 8 hours tak fresh raha. Highly skilled team!",
      images: ["/party-3"],
      tags: ["Party", "Diwali", "Makeup"],
      helpful: 92,
      response: "Sneha ji, aapki diwali aur bhi special ban gayi! Thank you! 🪔"
    },
    {
      id: 8,
      name: "Pooja Malhotra",
      location: "Rohini, Delhi",
      rating: 5,
      date: "August 2023",
      type: "Facial & Cleanup",
      title: "Affordable Luxury",
      comment: "Cleanup facial bahut affordable rate mein mila. Quality bohot achi hai. Staff bhi bohot friendly. New go-to parlour!",
      tags: ["Facial", "Cleanup", "Affordable"],
      helpful: 45
    }
  ];

  const getVisibleCount = () => {
    if (typeof window !== 'undefined') {
      if (window.innerWidth >= 1024) return 3;
      if (window.innerWidth >= 768) return 2;
      return 1;
    }
    return 3;
  };

  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      const newCount = getVisibleCount();
      setVisibleCount(newCount);
      setCurrentIndex(prev => Math.min(prev, Math.max(0, reviews.length - newCount)));
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [reviews.length]);

  useEffect(() => {
    let interval;
    if (autoplay) {
      interval = setInterval(() => {
        setCurrentIndex((prev) => {
          const nextIndex = prev + visibleCount;
          if (nextIndex >= reviews.length) return 0;
          return nextIndex;
        });
      }, 5000);
    }
    return () => clearInterval(interval);
  }, [autoplay, visibleCount, reviews.length]);

  const nextSlide = () => {
    setAutoplay(false);
    setCurrentIndex((prev) => {
      const nextIndex = prev + visibleCount;
      if (nextIndex >= reviews.length) return 0;
      return nextIndex;
    });
  };

  const prevSlide = () => {
    setAutoplay(false);
    setCurrentIndex((prev) => {
      const prevIndex = prev - visibleCount;
      if (prevIndex < 0) {
        const lastSetStart = Math.floor((reviews.length - 1) / visibleCount) * visibleCount;
        return lastSetStart;
      }
      return prevIndex;
    });
  };

  const handleTouchStart = (e) => setTouchStart(e.targetTouches[0].clientX);
  const handleTouchMove = (e) => setTouchEnd(e.targetTouches[0].clientX);
  const handleTouchEnd = () => {
    if (touchStart - touchEnd > 75) nextSlide();
    if (touchStart - touchEnd < -75) prevSlide();
  };

  const getRatingStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <Star
        key={index}
        className={`h-4 w-4 ${
          index < rating ? 'text-yellow-600 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  const goToSlide = (index) => {
    setAutoplay(false);
    setCurrentIndex(index * visibleCount);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-yellow-50">
      {/* Header with Gold Theme */}
      <div className="relative bg-gradient-to-r from-amber-700 to-yellow-600 text-white py-14 overflow-hidden shadow-lg">
        <div className="absolute inset-0 opacity-10">
          <Quote className="w-full h-full" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center gap-3 mb-6">
            <Sparkles className="h-9 w-9 text-yellow-200" />
            <Scissors className="h-9 w-9 text-yellow-200" />
            <Zap className="h-9 w-9 text-yellow-200" />
          </div>
          
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4 tracking-wide park">
            Loved <span className="border-b-4 border-yellow-300">by</span> clients
          </h1>
          <p className="text-xl text-amber-100 max-w-2xl mx-auto">
            Real stories from our gorgeous clients in Delhi & Bengaluru
          </p>
          
          <div className="mt-6 inline-flex items-center bg-white/20 backdrop-blur-sm px-5 py-2 rounded-full border border-yellow-400/50">
            <div className="flex mr-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} className="h-4 w-4 text-yellow-300 fill-current" />
              ))}
            </div>
            <span className="font-semibold">4.9 (500+ reviews)</span>
          </div>
        </div>
        
        <div className="absolute bottom-0 left-0 w-full">
          <svg viewBox="0 0 1440 48" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 48L60 44C120 40 240 32 360 29.3C480 26.7 600 29.3 720 32C840 34.7 960 37.3 1080 37.3C1200 37.3 1320 34.7 1380 33.3L1440 32V48H1380C1320 48 1200 48 1080 48C960 48 840 48 720 48C600 48 480 48 360 48C240 48 120 48 60 48H0Z" fill="#FFF7ED"/>
          </svg>
        </div>
      </div>

      {/* Main Slider Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="relative">
          <div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {reviews.slice(currentIndex, currentIndex + visibleCount).map((review) => (
              <div 
                key={review.id} 
                className="bg-white rounded-2xl shadow-xl overflow-hidden border border-amber-200/60 hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] animate-fadeIn"
              >
                <div className="p-6">
                  {/* Profile Header */}
                  <div className="flex items-center mb-4">
                    <div className="relative">
                      <div className="w-14 h-14 bg-gradient-to-br from-amber-600 to-yellow-500 rounded-full p-[2px]">
                        <div className="w-full h-full bg-white rounded-full overflow-hidden flex items-center justify-center">
                          <User className="h-7 w-7 text-amber-600" />
                        </div>
                      </div>
                      <div className="absolute -bottom-1 -right-1 bg-amber-500 rounded-full p-1 border-2 border-white">
                        <Heart className="h-2.5 w-2.5 text-white fill-white" />
                      </div>
                    </div>
                    <div className="ml-3">
                      <h3 className="font-bold text-gray-800 text-lg">{review.name}</h3>
                      <div className="flex items-center text-xs text-amber-700">
                        <MapPin className="h-3 w-3 mr-1" />
                        {review.location}
                      </div>
                    </div>
                    <div className="ml-auto">
                      <span className="bg-amber-100 text-amber-800 px-2.5 py-1 rounded-full text-xs font-bold border border-amber-300">
                        {review.type}
                      </span>
                    </div>
                  </div>

                  {/* Rating and Date */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex gap-0.5">
                      {getRatingStars(review.rating)}
                    </div>
                    <div className="flex items-center text-xs text-amber-600">
                      <Calendar className="h-3 w-3 mr-1" />
                      {review.date}
                    </div>
                  </div>

                  {/* Review Title */}
                  <h4 className="font-bold text-gray-800 mb-2 font-serif text-lg">
                    {review.title}
                  </h4>

                  {/* Review Comment */}
                  <p className="text-gray-700 text-sm mb-3 leading-relaxed italic">
                    "{review.comment}"
                  </p>

                  {/* Images Preview */}
                  {review.images && (
                    <div className="flex gap-1.5 mb-3">
                      {review.images.slice(0, 3).map((img, idx) => (
                        <div key={idx} className="w-8 h-8 bg-gradient-to-br from-amber-100 to-yellow-50 rounded-md flex items-center justify-center shadow-sm border border-amber-200">
                          <Camera className="h-4 w-4 text-amber-700" />
                        </div>
                      ))}
                      {review.images.length > 3 && (
                        <div className="w-8 h-8 bg-amber-50 rounded-md flex items-center justify-center text-xs font-bold text-amber-700 border border-amber-200">
                          +{review.images.length - 3}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-3">
                    {review.tags?.map((tag, index) => (
                      <span key={index} className="bg-amber-50 text-amber-800 px-2 py-0.5 rounded-full text-xs font-medium border border-amber-200/70">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Helpful and Reply */}
                  <div className="flex items-center justify-between pt-3 border-t border-amber-100">
                    <button className="flex items-center text-gray-500 hover:text-amber-700 transition text-xs group">
                      <ThumbsUp className="h-4 w-4 mr-1 group-hover:scale-110 transition" />
                      <span>{review.helpful} found helpful</span>
                    </button>
                    
                    {review.response && (
                      <span className="text-xs text-amber-700 flex items-center gap-1">
                        <MessageCircle className="h-3 w-3" />
                        Replied
                      </span>
                    )}
                    
                    <button className="text-gray-400 hover:text-amber-600">
                      <Share2 className="h-4 w-4" />
                    </button>
                  </div>

                  {/* Owner Response */}
                  {review.response && (
                    <div className="mt-3 bg-amber-50/60 p-2 rounded-lg text-xs text-amber-800 border-l-4 border-amber-400">
                      <span className="font-semibold">✨ Owner replied:</span> {review.response}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          {reviews.length > visibleCount && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-xl hover:bg-amber-50 transition z-10 hidden lg:flex border border-amber-300"
              >
                <ChevronLeft className="h-6 w-6 text-amber-700" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-xl hover:bg-amber-50 transition z-10 hidden lg:flex border border-amber-300"
              >
                <ChevronRight className="h-6 w-6 text-amber-700" />
              </button>
            </>
          )}
        </div>

        {/* Dots Navigation */}
        <div className="flex justify-center mt-8 gap-2">
          {Array.from({ length: Math.ceil(reviews.length / visibleCount) }).map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`transition-all ${
                Math.floor(currentIndex / visibleCount) === index
                  ? 'w-7 h-2.5 bg-amber-600 rounded-full'
                  : 'w-2.5 h-2.5 bg-amber-300 rounded-full hover:bg-amber-500 hover:scale-110'
              }`}
            />
          ))}
        </div>

        {/* Counter */}
        <div className="flex justify-center mt-5">
          <span className="text-sm font-medium text-amber-800 bg-white/70 px-4 py-1.5 rounded-full shadow-sm border border-amber-200">
            Showing {currentIndex + 1} - {Math.min(currentIndex + visibleCount, reviews.length)} of {reviews.length} radiant reviews
          </span>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.5s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default BeautyParlourReviews;