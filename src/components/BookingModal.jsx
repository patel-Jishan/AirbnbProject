import React, { useEffect } from 'react';
import { X, Calendar, Users, Star, MapPin, Wifi, Tv, Wind, Waves, CheckCircle } from 'lucide-react';

const BookingModal = ({ booking, setBooking, searchData, setSearchData, setPayment }) => {
  if (!booking.show || !booking.listing) return null;

  let nights = 1;
  if (searchData.checkIn && searchData.checkOut) {
    const checkIn = new Date(searchData.checkIn);
    const checkOut = new Date(searchData.checkOut);
    const diffTime = Math.abs(checkOut - checkIn);
    nights = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    if (nights < 1) nights = 1;
  }

  const subtotal = booking.listing.price * nights;
  const serviceFee = Math.round(subtotal * 0.1);
  const total = subtotal + serviceFee;

  return (
    <>
      {/* Animated Background */}
      <div className="fixed inset-0 z-40 overflow-hidden pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 animate-gradient"></div>
        
        {/* Floating Orbs */}
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
        <div className="orb orb-4"></div>
        
        {/* Animated Waves */}
        <div className="wave wave-1"></div>
        <div className="wave wave-2"></div>
        <div className="wave wave-3"></div>
      </div>

      {/* Modal Container */}
      <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 overflow-y-auto animate-fadeIn">
        <div className="relative min-h-screen">
          {/* Header */}
          <div className="sticky top-0 bg-white/80 backdrop-blur-md z-10 px-6 py-4 flex justify-between items-center border-b border-gray-200 shadow-sm animate-slideDown">
            <button
              onClick={() => setBooking({ show: false, listing: null })}
              className="p-2 hover:bg-gray-100 rounded-full transition-all duration-300 hover:scale-110 hover:rotate-90 group"
            >
              <X className="w-5 h-5 group-hover:text-red-500 transition-colors" />
            </button>
            <div className="flex gap-2">
              <div className="w-2 h-2 rounded-full bg-red-400 animate-pulse"></div>
              <div className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse delay-100"></div>
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse delay-200"></div>
            </div>
          </div>

          {/* Main Content */}
          <div className="max-w-7xl mx-auto px-6 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              
              {/* Left Side - Property Details */}
              <div className="space-y-6 animate-slideInLeft">
                
                {/* Image Gallery */}
                <div className="grid grid-cols-2 gap-2 rounded-2xl overflow-hidden shadow-2xl">
                  <div className="col-span-2 row-span-2 relative overflow-hidden group">
                    <img
                      src={booking.listing.images[0]}
                      alt={booking.listing.location}
                      className="w-full h-80 object-cover transform group-hover:scale-110 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  </div>
                  {booking.listing.images.slice(1, 5).map((img, idx) => (
                    <div key={idx} className="relative overflow-hidden group">
                      <img
                        src={img}
                        alt={`View ${idx + 2}`}
                        className="w-full h-40 object-cover transform group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </div>
                  ))}
                </div>

                {/* Property Title */}
                <div className="animate-fadeInUp">
                  <h1 className="text-4xl font-bold mb-3 bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 bg-clip-text text-transparent">
                    {booking.listing.location}
                  </h1>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1 px-3 py-1 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-full">
                      <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                      <span className="font-bold text-gray-800">{booking.listing.rating}</span>
                      <span className="text-gray-600">({booking.listing.reviews})</span>
                    </div>
                    <span className="text-gray-400">•</span>
                    <div className="flex items-center gap-1 hover:text-blue-600 transition-colors cursor-pointer">
                      <MapPin className="w-4 h-4" />
                      <span className="underline font-medium">Majorda, India</span>
                    </div>
                  </div>
                </div>

                {/* Host Info */}
                <div className="border-t border-b border-gray-200 py-6 animate-fadeInUp delay-100">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg transform hover:scale-110 transition-transform duration-300">
                      C
                    </div>
                    <div>
                      <h3 className="font-semibold text-lg">Hosted by Candle</h3>
                      <p className="text-sm text-gray-500">Superhost • 5 years hosting</p>
                    </div>
                  </div>
                </div>

                {/* Room Features */}
                <div className="space-y-5 border-b border-gray-200 pb-6 animate-fadeInUp delay-200">
                  <div className="flex gap-4 p-4 rounded-xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-300 group">
                    <CheckCircle className="w-6 h-6 mt-1 text-green-500 group-hover:scale-110 transition-transform" />
                    <div>
                      <h4 className="font-semibold text-gray-800">Guest access</h4>
                      <p className="text-gray-600 text-sm">One of the most loved homes on Airbnb, according to guests</p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 rounded-xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-300 group">
                    <Calendar className="w-6 h-6 mt-1 text-blue-500 group-hover:scale-110 transition-transform" />
                    <div>
                      <h4 className="font-semibold text-gray-800">Self check-in</h4>
                      <p className="text-gray-600 text-sm">Check yourself in with the smart lock</p>
                    </div>
                  </div>
                  <div className="flex gap-4 p-4 rounded-xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-300 group">
                    <MapPin className="w-6 h-6 mt-1 text-purple-500 group-hover:scale-110 transition-transform" />
                    <div>
                      <h4 className="font-semibold text-gray-800">Great location</h4>
                      <p className="text-gray-600 text-sm">95% of recent guests gave the location a 5-star rating</p>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div className="border-b border-gray-200 pb-6 animate-fadeInUp delay-300">
                  <p className="text-gray-700 leading-relaxed">
                    This beach stay room is located right on Majorda beach. The lounge is visible in front of the property.
                  </p>
                  <p className="text-gray-700 leading-relaxed mt-4">
                    The room is designed keeping in mind budget travelers. The room has a double bed that sleeps 2 guests comfortably. There is a private attached bathroom.
                  </p>
                  <p className="text-gray-700 leading-relaxed mt-4">
                    The balcony of this room leads straight to the beach-a view that is very relaxing! Before you leave, do try the...
                  </p>
                  <button className="mt-3 font-semibold underline hover:text-blue-600 transition-colors flex items-center gap-1">
                    Show more <span className="text-lg">→</span>
                  </button>
                </div>

                {/* Amenities */}
                <div className="border-b border-gray-200 pb-6 animate-fadeInUp delay-400">
                  <h3 className="text-2xl font-bold mb-5 bg-gradient-to-r from-gray-900 to-blue-900 bg-clip-text text-transparent">
                    What this place offers
                  </h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex gap-3 items-center p-3 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-300">
                      <Waves className="w-5 h-5 text-blue-500" />
                      <span>Garden view</span>
                    </div>
                    <div className="flex gap-3 items-center p-3 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-300">
                      <Waves className="w-5 h-5 text-blue-500" />
                      <span>Lake view</span>
                    </div>
                    <div className="flex gap-3 items-center p-3 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-300">
                      <Wifi className="w-5 h-5 text-purple-500" />
                      <span>Fast wifi – 223 Mbps</span>
                    </div>
                    <div className="flex gap-3 items-center p-3 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-300">
                      <Wind className="w-5 h-5 text-green-500" />
                      <span>Kitchen</span>
                    </div>
                    <div className="flex gap-3 items-center p-3 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-300">
                      <Tv className="w-5 h-5 text-red-500" />
                      <span>TV</span>
                    </div>
                    <div className="flex gap-3 items-center p-3 rounded-lg hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 transition-all duration-300">
                      <Wind className="w-5 h-5 text-cyan-500" />
                      <span>Free washer</span>
                    </div>
                  </div>
                  <button className="mt-5 px-6 py-3 border-2 border-gray-800 rounded-xl font-semibold hover:bg-gray-800 hover:text-white transition-all duration-300 transform hover:scale-105">
                    Show all 24 amenities
                  </button>
                </div>
              </div>

              {/* Right Side - Booking Card */}
              <div className="animate-slideInRight">
                <div className="sticky top-24">
                  <div className="border-2 border-gray-200 rounded-2xl shadow-2xl p-6 bg-white/80 backdrop-blur-sm hover:shadow-3xl transition-all duration-500 transform hover:-translate-y-1">
                    {/* Price Header */}
                    <div className="flex items-baseline gap-2 mb-6">
                      <span className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        ₹{booking.listing.price}
                      </span>
                      <span className="text-gray-600">night</span>
                    </div>

                    {/* Booking Form */}
                    <div className="border-2 border-gray-300 rounded-xl overflow-hidden mb-5 hover:border-blue-500 transition-colors duration-300">
                      <div className="grid grid-cols-2 border-b-2 border-gray-300">
                        <div className="p-4 border-r-2 border-gray-300 hover:bg-blue-50 transition-colors">
                          <label className="block text-xs font-bold mb-2 text-gray-700">CHECK-IN</label>
                          <input
                            type="date"
                            value={searchData.checkIn}
                            onChange={(e) => setSearchData({ ...searchData, checkIn: e.target.value })}
                            className="w-full text-sm focus:outline-none bg-transparent"
                          />
                        </div>
                        <div className="p-4 hover:bg-blue-50 transition-colors">
                          <label className="block text-xs font-bold mb-2 text-gray-700">CHECKOUT</label>
                          <input
                            type="date"
                            value={searchData.checkOut}
                            onChange={(e) => setSearchData({ ...searchData, checkOut: e.target.value })}
                            className="w-full text-sm focus:outline-none bg-transparent"
                          />
                        </div>
                      </div>
                      <div className="p-4 hover:bg-blue-50 transition-colors">
                        <label className="block text-xs font-bold mb-2 text-gray-700">GUESTS</label>
                        <div className="flex items-center justify-between">
                          <input
                            type="number"
                            min="1"
                            max="16"
                            value={searchData.guests}
                            onChange={(e) => setSearchData({ ...searchData, guests: parseInt(e.target.value) })}
                            className="w-full text-sm focus:outline-none bg-transparent"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Reserve Button */}
                    <div>
                      <button
                        onClick={() => {
                          if (!searchData.checkIn || !searchData.checkOut) {
                            alert('Please select check-in and check-out dates');
                            return;
                          }
                          setPayment({ show: true, listing: booking.listing, totalAmount: total });
                          setBooking({ show: false, listing: null });
                        }}
                        className="w-full bg-gradient-to-r from-pink-500 via-red-500 to-orange-500 text-white py-4 rounded-xl font-bold text-lg hover:from-pink-600 hover:via-red-600 hover:to-orange-600 transition-all duration-300 mb-4 shadow-lg hover:shadow-2xl transform hover:scale-105 relative overflow-hidden group"
                      >
                        <span className="relative z-10">Reserve</span>
                        <div className="absolute inset-0 bg-white/20 transform translate-x-full group-hover:translate-x-0 transition-transform duration-500"></div>
                      </button>

                      <p className="text-center text-sm text-gray-600 mb-5 font-medium">You won't be charged yet</p>
                    </div>

                    {/* Price Breakdown */}
                    <div className="space-y-4 border-t-2 border-gray-200 pt-5">
                      <div className="flex justify-between items-center hover:bg-gray-50 p-2 rounded-lg transition-colors">
                        <span className="underline text-gray-700">₹{booking.listing.price} × {nights} nights</span>
                        <span className="font-semibold">₹{subtotal}</span>
                      </div>
                      <div className="flex justify-between items-center hover:bg-gray-50 p-2 rounded-lg transition-colors">
                        <span className="underline text-gray-700">Service fee</span>
                        <span className="font-semibold">₹{serviceFee}</span>
                      </div>
                      <div className="flex justify-between items-center font-bold text-lg border-t-2 border-gray-300 pt-4">
                        <span>Total</span>
                        <span className="bg-gradient-to-r from-green-600 to-blue-600 bg-clip-text text-transparent">₹{total}</span>
                      </div>
                    </div>
                  </div>

                  {/* Report Listing */}
                  <div className="text-center mt-6 animate-fadeInUp delay-500">
                    <button className="text-gray-600 hover:text-red-500 underline text-sm flex items-center gap-2 mx-auto transition-all duration-300 hover:scale-110">
                      <span>🚩</span> Report this listing
                    </button>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>

      <style jsx global>{`
        @keyframes gradient {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }

        .animate-gradient {
          background-size: 200% 200%;
          animation: gradient 15s ease infinite;
        }

        .orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(60px);
          opacity: 0.4;
          animation: float 20s ease-in-out infinite;
        }

        .orb-1 {
          width: 300px;
          height: 300px;
          background: linear-gradient(45deg, #4F46E5, #7C3AED);
          top: 10%;
          left: 10%;
          animation-delay: 0s;
        }

        .orb-2 {
          width: 400px;
          height: 400px;
          background: linear-gradient(45deg, #EC4899, #F59E0B);
          top: 50%;
          right: 10%;
          animation-delay: 5s;
        }

        .orb-3 {
          width: 350px;
          height: 350px;
          background: linear-gradient(45deg, #10B981, #3B82F6);
          bottom: 10%;
          left: 20%;
          animation-delay: 10s;
        }

        .orb-4 {
          width: 250px;
          height: 250px;
          background: linear-gradient(45deg, #F59E0B, #EF4444);
          top: 30%;
          right: 30%;
          animation-delay: 15s;
        }

        @keyframes float {
          0%, 100% { transform: translate(0, 0) scale(1); }
          25% { transform: translate(50px, -50px) scale(1.1); }
          50% { transform: translate(-30px, 30px) scale(0.9); }
          75% { transform: translate(30px, 50px) scale(1.05); }
        }

        .wave {
          position: absolute;
          bottom: 0;
          left: 0;
          width: 200%;
          height: 100px;
          background: linear-gradient(90deg, transparent, rgba(59, 130, 246, 0.1), transparent);
          animation: wave 15s linear infinite;
        }

        .wave-1 { animation-delay: 0s; opacity: 0.3; }
        .wave-2 { animation-delay: 5s; opacity: 0.2; }
        .wave-3 { animation-delay: 10s; opacity: 0.1; }

        @keyframes wave {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slideDown {
          from { transform: translateY(-100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        @keyframes slideInLeft {
          from { transform: translateX(-50px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }

        @keyframes slideInRight {
          from { transform: translateX(50px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }

        @keyframes fadeInUp {
          from { transform: translateY(20px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        .animate-fadeIn { animation: fadeIn 0.5s ease-out; }
        .animate-slideDown { animation: slideDown 0.6s ease-out; }
        .animate-slideInLeft { animation: slideInLeft 0.8s ease-out; }
        .animate-slideInRight { animation: slideInRight 0.8s ease-out; }
        .animate-fadeInUp { animation: fadeInUp 0.6s ease-out; }
        
        .delay-100 { animation-delay: 0.1s; }
        .delay-200 { animation-delay: 0.2s; }
        .delay-300 { animation-delay: 0.3s; }
        .delay-400 { animation-delay: 0.4s; }
        .delay-500 { animation-delay: 0.5s; }

        .shadow-3xl {
          box-shadow: 0 35px 60px -15px rgba(0, 0, 0, 0.3);
        }
      `}</style>
    </>
  );
};

export default BookingModal;