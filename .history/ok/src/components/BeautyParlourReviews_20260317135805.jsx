import React, { useState, useEffect } from 'react';
import { 
  Star, ChevronLeft, ChevronRight, Quote,
  User, MapPin, Calendar, Heart, ThumbsUp,
  Sparkles, Award, MessageCircle, Share2,
  Camera, Pause, Play, Scissors, Zap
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
      avatar: "/images/review-1.jpg",
      rating: 5,
      date: "March 2024",
      type: "Bridal Makeup",
      title: "Best Bridal Makeup Experience!",
      comment: "Meri shaadi ka makeup yahan karwaya tha. Bahut hi professional team hai. Makeup natural tha aur poore event tak fresh raha. Thank you team!",
      images: ["/images/bridal-1.jpg", "/images/bridal-2.jpg"],
      tags: ["Bridal", "Makeup", "Wedding"],
      helpful: 67,
      response: "Thank you Priya ji! Aapki shadi ka part banna humare liye samman ki baat thi. ❤️"
    },
    {
      id: 2,
      name: "Anjali Desai",
      location: "Greater Kailash, Delhi",
      avatar: "/images/review-2.jpg",
      rating: 5,
      date: "February 2024",
      type: "Party Makeup",
      title: "Amazing Party Look",
      comment: "New year party ke liye makeup karwaya. Sabne bohot compliment diya. Staff bahut friendly hai aur rates bhi reasonable hain.",
      images: ["/images/party-1.jpg", "/images/party-2.jpg"],
      tags: ["Party", "Makeup", "New Year"],
      helpful: 45
    },
    {
      id: 3,
      name: "Neha Gupta",
      location: "Basaveshwar Nagar, Bengaluru",
      avatar: "/images/review-3.jpg",
      rating: 5,
      date: "January 2024",
      type: "Hair Treatment",
      title: "Best Hair Spa in Town",
      comment: "Hair treatment bahut acha kiya yahan. Mere dry hairs mein bohot shine aaya. Staff bohot professional hai aur hygiene ka bhi dhyan rakhte hain.",
      images: ["/images/hair-1.jpg"],
      tags: ["Hair Spa", "Treatment"],
      helpful: 89,
      response: "Neha ji, aapki khushi humari sabse badi reward hai! ✨"
    },
    {
      id: 4,
      name: "Ritu Singh",
      location: "Indiranagar, Bengaluru",
      avatar: "/images/review-4.jpg",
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
      avatar: "/images/review-5.jpg",
      rating: 5,
      date: "November 2023",
      type: "Bridal Makeup",
      title: "Sister's Wedding Makeup",
      comment: "Meri behen ki shaadi ka makeup karwaya. Unki jhalak dekhke sab hairan reh gaye. Bohot natural aur elegant look diya. Thank you!",
      images: ["/images/bridal-3.jpg"],
      tags: ["Bridal", "Wedding", "Makeup"],
      helpful: 78,
      response: "Kavita ji, aapke family ka part banna humara saubhagya tha! 🌸"
    },
    {
      id: 6,
      name: "Meera Nair",
      location: "Koramangala, Bengaluru",
      avatar: "/images/review-6.jpg",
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
      avatar: "/images/review-7.jpg",
      rating: 5,
      date: "September 2023",
      type: "Party Makeup",
      title: "Best Makeup Artist in Delhi",
      comment: "Diwali party ke liye makeup karwaya. Bohot achha laga. Makeup 8 hours tak fresh raha. Highly skilled team!",
      images: ["/images/party-3.jpg"],
      tags: ["Party", "Diwali", "Makeup"],
      helpful: 92,
      response: "Sneha ji, aapki diwali aur bhi special ban gayi! Thank you! 🪔"
    },
    {
      id: 8,
      name: "Pooja Malhotra",
      location: "Rohini, Delhi",
      avatar: "/images/review-8.jpg",
      rating: 5,
      date: "August 2023",
      type: "Facial & Cleanup",
      title: "Affordable Luxury",
      comment: "Cleanup facial bahut affordable rate mein mila. Quality bohot achi hai. Staff bhi bohot friendly. New go-to parlour!",
      tags: ["Facial", "Cleanup", "Affordable"],
      helpful: 45
    }
  ];

  // Get visible count based on screen size
  const getVisibleCount = () => {
    if (typeof window !== 'undefined') {
      if (window.innerWidth >= 1024) return 3; // Laptop/Desktop
      if (window.innerWidth >= 768) return 2; // Tablet
      return 1; // Mobile
    }
    return 3;
  };

  const [visibleCount, setVisibleCount] = useState(3);

  // Handle resize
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

  // Auto-slider effect
  useEffect(() => {
    let interval;
    let timeoutId;

    const startAutoplay = () => {
      if (autoplay) {
        interval = setInterval(() => {
          setCurrentIndex((prev) => {
            const nextIndex = prev + visibleCount;
            if (nextIndex >= reviews.length) {
              return 0;
            }
            return nextIndex;
          });
        }, 5000);
      }
    };

    timeoutId = setTimeout(startAutoplay, 500);

    return () => {
      clearInterval(interval);
      clearTimeout(timeoutId);
    };
  }, [autoplay, visibleCount, reviews.length]);

  const nextSlide = () => {
    setAutoplay(false);
    setCurrentIndex((prev) => {
      const nextIndex = prev + visibleCount;
      if (nextIndex >= reviews.length) {
        return 0;
      }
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

  const handleTouchStart = (e) => {
    setTouchStart(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (touchStart - touchEnd > 75) {
      nextSlide();
    }
    if (touchStart - touchEnd < -75) {
      prevSlide();
    }
  };

  const getRatingStars = (rating) => {
    return [...Array(5)].map((_, index) => (
      <Star
        key={index}
        className={`h-4 w-4 ${
          index < rating ? 'text-pink-500 fill-current' : 'text-gray-300'
        }`}
      />
    ));
  };

  const goToSlide = (index) => {
    setAutoplay(false);
    setCurrentIndex(index * visibleCount);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-white to-rose-50">
      {/* Header */}
      <div className="relative bg-gradient-to-r from-[#82181A] to-rose-700 text-white py-12 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <Quote className="w-full h-full" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Floating icons */}
          <div className="flex justify-center gap-3 mb-6">
            <Sparkles className="h-8 w-8 text-yellow-300 animate-pulse" />
            <Scissors className="h-8 w-8 text-pink-200" />
            <Zap className="h-8 w-8 text-yellow-300" />
          </div>
          
          <h1 className="text-4xl md:text-5xl font-serif font-bold mb-4 new">
            What Our <span className="text-yellow-300">Clients Say</span>
          </h1>
          <p className="text-xl text-pink-100 max-w-3xl mx-auto new">
            Real reviews from our beautiful clients in Delhi & Bengaluru
          </p>
          
          {/* Rating Badge */}
          <div className="mt-6 inline-flex items-center bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">
            <div className="flex mr-2">
              {[1,2,3,4,5].map((i) => (
                <Star key={i} className="h-4 w-4 text-yellow-300 fill-current" />
              ))}
            </div>
            <span className="font-semibold">4.9 (500+ reviews)</span>
          </div>
        </div>
        
        {/* Wave Divider */}
        <div className="absolute bottom-0 left-0 w-full">
          <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 60L60 55C120 50 240 40 360 35C480 30 600 30 720 32.5C840 35 960 40 1080 42.5C1200 45 1320 45 1380 45L1440 45V60H1380C1320 60 1200 60 1080 60C960 60 840 60 720 60C600 60 480 60 360 60C240 60 120 60 60 60H0Z" fill="#FDF2F8"/>
          </svg>
        </div>
      </div>

      {/* Main Slider Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="relative">
          {/* Reviews Grid */}
          <div 
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
          >
            {reviews.slice(currentIndex, currentIndex + visibleCount).map((review) => (
              <div 
                key={review.id} 
                className="bg-white rounded-2xl shadow-xl overflow-hidden border border-pink-100 hover:shadow-2xl transition-all duration-300 hover:scale-105 animate-fadeIn"
                style={{
                  animation: 'fadeIn 0.5s ease-in-out'
                }}
              >
                <div className="p-6">
                  {/* Profile Header */}
                  <div className="flex items-center mb-4">
                    <div className="relative">
                      <div className="w-14 h-14 bg-gradient-to-br from-[#82181A] to-rose-500 rounded-full p-1">
                        <div className="w-full h-full bg-white rounded-full overflow-hidden flex items-center justify-center">
                          <User className="h-8 w-8 text-gray-400" />
                        </div>
                      </div>
                      <div className="absolute -bottom-1 -right-1 bg-pink-500 rounded-full p-1">
                        <Heart className="h-3 w-3 text-white" />
                      </div>
                    </div>
                    <div className="ml-3">
                      <h3 className="font-bold text-gray-800">{review.name}</h3>
                      <div className="flex items-center text-xs text-gray-500">
                        <MapPin className="h-3 w-3 mr-1" />
                        {review.location}
                      </div>
                    </div>
                    <div className="ml-auto">
                      <span className="bg-pink-100 text-[#82181A] px-2 py-1 rounded-full text-xs font-medium">
                        {review.type}
                      </span>
                    </div>
                  </div>

                  {/* Rating and Date */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex">
                      {getRatingStars(review.rating)}
                    </div>
                    <div className="flex items-center text-xs text-gray-500">
                      <Calendar className="h-3 w-3 mr-1" />
                      {review.date}
                    </div>
                  </div>

                  {/* Review Title */}
                  <h4 className="font-semibold text-gray-800 mb-2 line-clamp-1">
                    {review.title}
                  </h4>

                  {/* Review Comment */}
                  <p className="text-gray-600 text-sm mb-3 line-clamp-3 italic">
                    "{review.comment}"
                  </p>

                  {/* Images Preview */}
                  {review.images && (
                    <div className="flex gap-1 mb-3">
                      {review.images.slice(0, 3).map((img, idx) => (
                        <div key={idx} className="w-8 h-8 bg-pink-100 rounded flex items-center justify-center">
                          <Camera className="h-4 w-4 text-pink-500" />
                        </div>
                      ))}
                      {review.images.length > 3 && (
                        <div className="w-8 h-8 bg-pink-100 rounded flex items-center justify-center">
                          <span className="text-xs text-pink-600">+{review.images.length-3}</span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1 mb-3">
                    {review.tags?.map((tag, index) => (
                      <span key={index} className="bg-pink-50 text-[#82181A] px-2 py-0.5 rounded-full text-xs">
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Helpful and Reply */}
                  <div className="flex items-center justify-between pt-3 border-t border-pink-100">
                    <button className="flex items-center text-gray-500 hover:text-[#82181A] transition text-xs group">
                      <ThumbsUp className="h-4 w-4 mr-1 group-hover:scale-110 transition" />
                      <span>{review.helpful} found helpful</span>
                    </button>
                    
                    {review.response && (
                      <span className="text-xs text-pink-600 flex items-center">
                        <MessageCircle className="h-3 w-3 mr-1" />
                        Replied
                      </span>
                    )}
                    
                    <button className="text-gray-400 hover:text-pink-600">
                      <Share2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          {reviews.length > visibleCount && (
            <>
              <button
                onClick={prevSlide}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 bg-white rounded-full p-3 shadow-lg hover:bg-pink-50 transition z-10 hidden lg:block hover:scale-110 border border-pink-200"
              >
                <ChevronLeft className="h-6 w-6 text-[#82181A]" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 bg-white rounded-full p-3 shadow-lg hover:bg-pink-50 transition z-10 hidden lg:block hover:scale-110 border border-pink-200"
              >
                <ChevronRight className="h-6 w-6 text-[#82181A]" />
              </button>
            </>
          )}
        </div>

        {/* Dots Navigation */}
        <div className="flex justify-center mt-8 space-x-2">
          {Array.from({ length: Math.ceil(reviews.length / visibleCount) }).map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`transition-all ${
                Math.floor(currentIndex / visibleCount) === index
                  ? 'w-8 h-3 bg-[#82181A] rounded-full'
                  : 'w-3 h-3 bg-gray-300 rounded-full hover:bg-pink-400 hover:scale-110'
              }`}
            />
          ))}
        </div>

        {/* Counter */}
        <div className="flex justify-center mt-4">
          <span className="text-sm font-medium text-gray-600 bg-white px-3 py-1 rounded-full shadow border border-pink-100">
            Showing {currentIndex + 1} - {Math.min(currentIndex + visibleCount, reviews.length)} of {reviews.length} reviews
          </span>
        </div>
      </div>

      {/* Write Review CTA */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
        <div className="bg-gradient-to-r from-[#82181A] to-rose-600 rounded-2xl p-8 text-center shadow-xl">
          <h3 className="text-2xl font-bold text-white mb-3">Share Your Experience</h3>
          <p className="text-pink-100 mb-4">Have you visited us? We'd love to hear your feedback!</p>
          <button className="bg-white text-[#82181A] px-8 py-3 rounded-full font-semibold hover:shadow-xl transition transform hover:-translate-y-1">
            Write a Review
          </button>
        </div>
      </div>

      {/* Animation Keyframes */}
      <style jsx>{`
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
      `}</style>
    </div>
  );
};

export default BeautyParlourReviews;