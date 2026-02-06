import React, { useState } from 'react';
import {
  X, CreditCard, Calendar, Users, Plane, MapPin, Cloud, Loader, ShieldCheck, CheckCircle
} from 'lucide-react';

const PaymentModal = ({ payment, setPayment, searchData }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [upiId, setUpiId] = useState('');

  const handlePayment = () => {
    setIsLoading(true);
    setTimeout(() => {
      setIsLoading(false);
      setIsSuccess(true);
    }, 3000);
  };

  const handleClose = () => {
    setPayment({ show: false, listing: null, totalAmount: 0 });
    setIsSuccess(false);
  };

  if (!payment.show || !payment.listing) return null;

  // Success Screen
  if (isSuccess) {
    return (
      <div className="fixed inset-0 bg-gradient-to-br from-green-100 via-emerald-50 to-teal-100 flex justify-center items-center z-50 p-6">
        <style>{`
          @keyframes successPop {
            0% { transform: scale(0) rotate(-180deg); opacity: 0; }
            50% { transform: scale(1.1) rotate(10deg); }
            100% { transform: scale(1) rotate(0deg); opacity: 1; }
          }
          @keyframes confetti {
            0% { transform: translateY(0) rotate(0deg); opacity: 1; }
            100% { transform: translateY(100vh) rotate(720deg); opacity: 0; }
          }
          .success-icon { animation: successPop 0.6s cubic-bezier(0.68, -0.55, 0.265, 1.55); }
          .confetti { animation: confetti 3s ease-out forwards; }
        `}</style>

        {/* Confetti */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="confetti absolute w-3 h-3 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `-10%`,
                backgroundColor: ['#10b981', '#f59e0b', '#ec4899', '#3b82f6', '#8b5cf6'][i % 5],
                animationDelay: `${Math.random() * 2}s`,
              }}
            />
          ))}
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-12 max-w-md w-full text-center relative">
          <div className="success-icon mx-auto w-24 h-24 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center mb-6 shadow-lg">
            <CheckCircle className="w-16 h-16 text-white" strokeWidth={3} />
          </div>

          <h2 className="text-3xl font-bold text-gray-900 mb-3">Payment Successful! 🎉</h2>
          <p className="text-gray-600 mb-6">
            Your booking has been confirmed. Get ready for an amazing experience!
          </p>

          <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-6 mb-6 border-2 border-green-200">
            <div className="text-sm text-gray-600 mb-2">Booking Details</div>
            <div className="font-semibold text-lg text-gray-900 mb-2">{payment.listing.title || payment.listing.location}</div>
            <div className="text-sm text-gray-600 space-y-1">
              <div className="flex justify-between">
                <span>Check-in:</span>
                <span className="font-medium">{searchData.checkIn || '7 Nov'}</span>
              </div>
              <div className="flex justify-between">
                <span>Check-out:</span>
                <span className="font-medium">{searchData.checkOut || '9 Nov'}</span>
              </div>
              <div className="flex justify-between">
                <span>Guests:</span>
                <span className="font-medium">{searchData.guests || 1}</span>
              </div>
              <div className="flex justify-between border-t border-green-200 pt-2 mt-2">
                <span className="font-semibold">Total Paid:</span>
                <span className="font-bold text-green-600">₹{payment.totalAmount.toLocaleString()}</span>
              </div>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white py-4 rounded-xl font-bold text-lg hover:from-green-600 hover:to-emerald-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            Continue
          </button>

          <p className="text-xs text-gray-500 mt-4">
            A confirmation email has been sent to your registered email address
          </p>
        </div>
      </div>
    );
  }

  // Payment Screen
  return (
    <div
      className="fixed inset-0 bg-gradient-to-br from-sky-200 via-white to-pink-200 bg-opacity-90 flex justify-center items-center z-50 p-6 overflow-y-auto"
      onClick={() => !isLoading && handleClose()}
    >
      <style>{`
        @keyframes slideUp {
          from { opacity: 0; transform: translateY(40px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .modal-content {
          animation: slideUp 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
        }

        @keyframes planeFly1 {
          0% { transform: translateX(-10%) translateY(0) rotate(10deg); opacity: 0.2; }
          50% { opacity: 0.4; }
          100% { transform: translateX(120vw) translateY(-30px) rotate(15deg); opacity: 0; }
        }

        @keyframes planeFly2 {
          0% { transform: translateX(-20%) translateY(0) rotate(5deg); opacity: 0.2; }
          50% { opacity: 0.3; }
          100% { transform: translateX(120vw) translateY(50px) rotate(10deg); opacity: 0; }
        }

        @keyframes planeFly3 {
          0% { transform: translateX(-15%) translateY(0) rotate(8deg); opacity: 0.25; }
          50% { opacity: 0.35; }
          100% { transform: translateX(120vw) translateY(20px) rotate(12deg); opacity: 0; }
        }

        @keyframes cloudDrift1 {
          0% { transform: translateX(-10vw); opacity: 0.2; }
          100% { transform: translateX(120vw); opacity: 0.25; }
        }

        @keyframes cloudDrift2 {
          0% { transform: translateX(100vw); opacity: 0.3; }
          100% { transform: translateX(-120vw); opacity: 0.2; }
        }

        @keyframes cloudDrift3 {
          0% { transform: translateX(-20vw); opacity: 0.15; }
          100% { transform: translateX(120vw); opacity: 0.2; }
        }

        @keyframes bounceSlow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        @keyframes spinSlow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }

        .animate-plane1 { animation: planeFly1 15s linear infinite; }
        .animate-plane2 { animation: planeFly2 20s linear infinite; }
        .animate-plane3 { animation: planeFly3 25s linear infinite; }

        .animate-cloud1 { animation: cloudDrift1 60s linear infinite; }
        .animate-cloud2 { animation: cloudDrift2 80s linear infinite; }
        .animate-cloud3 { animation: cloudDrift3 90s linear infinite; }

        .animate-bounce-slow { animation: bounceSlow 3s ease-in-out infinite; }
        .animate-spin-slow { animation: spinSlow 20s linear infinite; }

        .pay-button {
          background: linear-gradient(90deg, #10b981, #059669, #10b981);
          background-size: 200% 100%;
          transition: all 0.3s ease;
        }
        .pay-button:hover {
          background-position: 100% 0;
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(16, 185, 129, 0.4);
        }

        .glow {
          box-shadow: 0 0 25px rgba(59,130,246,0.25);
        }
      `}</style>

      {/* Animated Travel Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <Plane className="plane absolute text-sky-600 opacity-30 animate-plane1" size={40} style={{ top: '10%', left: '-10%' }} />
        <Plane className="plane absolute text-sky-500 opacity-25 animate-plane2" size={50} style={{ top: '30%', left: '-15%' }} />
        <Plane className="plane absolute text-sky-400 opacity-20 animate-plane3" size={60} style={{ bottom: '25%', left: '-20%' }} />

        <Cloud className="cloud absolute text-gray-400 opacity-20 animate-cloud1" size={100} style={{ top: '5%', left: '10%' }} />
        <Cloud className="cloud absolute text-gray-300 opacity-25 animate-cloud2" size={120} style={{ top: '40%', right: '10%' }} />
        <Cloud className="cloud absolute text-gray-400 opacity-15 animate-cloud3" size={90} style={{ bottom: '15%', left: '30%' }} />

        <MapPin className="absolute text-pink-500 opacity-40 animate-bounce-slow" size={40} style={{ bottom: '10%', left: '20%' }} />
        <MapPin className="absolute text-pink-400 opacity-30 animate-bounce-slow" size={45} style={{ bottom: '15%', right: '25%' }} />

        <Loader className="absolute text-teal-500 opacity-20 animate-spin-slow" size={50} style={{ top: '20%', right: '35%' }} />
        <MapPin className="absolute text-yellow-400 opacity-25 animate-bounce" size={35} style={{ bottom: '5%', right: '10%' }} />
      </div>

      {/* Modal */}
      <div
        className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl flex flex-col md:flex-row overflow-hidden modal-content relative glow"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Left Side - Payment Form */}
        <div className="flex-1 p-8 space-y-8 border-r border-gray-100 max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Confirm and Pay</h2>
              <p className="text-gray-500 text-sm mt-1">Hi traveler 👋 Review your trip details before confirming.</p>
            </div>
            <button
              onClick={() => !isLoading && handleClose()}
              className="p-2 hover:bg-gray-100 rounded-full transition-all"
              disabled={isLoading}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Trip Info */}
          <div className="border rounded-lg p-4 bg-gray-50 shadow-sm">
            <h3 className="font-semibold mb-3 text-gray-700">Your Trip</h3>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Dates</span>
              <span>{searchData.checkIn || '7 Nov'} - {searchData.checkOut || '9 Nov'}</span>
            </div>
            <div className="flex justify-between text-sm mt-2">
              <span className="text-gray-600">Guests</span>
              <span>{searchData.guests || 1} guest</span>
            </div>
          </div>

          {/* Payment Method */}
          <div>
            <h3 className="font-semibold text-gray-700 mb-3">Pay with</h3>
            <select
              className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 mb-4 focus:border-green-500 focus:outline-none"
            >
              <option>UPI</option>
              <option>Credit / Debit Card</option>
              <option>Net Banking</option>
            </select>

            <div className="border rounded-lg p-4 bg-gray-50 space-y-3">
              <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
                <CreditCard size={18} className="text-green-500" />
                UPI ID
              </label>
              <input
                type="text"
                placeholder="yourname@bank"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                className="w-full border-2 border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-green-500"
                disabled={isLoading}
              />
            </div>
          </div>

          {/* Cancellation Policy */}
          <div>
            <h3 className="font-semibold text-gray-700 mb-2">Cancellation policy</h3>
            <p className="text-sm text-gray-600">
              Free cancellation before <b>2 Nov</b>. Cancel before check-in on <b>7 Nov</b> for a partial refund.
            </p>
          </div>

          {/* Ground Rules */}
          <div>
            <h3 className="font-semibold text-gray-700 mb-2">Ground rules</h3>
            <ul className="text-sm text-gray-600 list-disc pl-5 space-y-1">
              <li>Follow the house rules</li>
              <li>Treat your Host's home like your own</li>
              <li>Check-in after 2:00 PM</li>
              <li>No smoking or loud parties</li>
            </ul>
          </div>

          {/* Pay Button */}
          <button
            onClick={handlePayment}
            disabled={isLoading}
            className={`w-full py-3 rounded-lg font-semibold shadow-lg mt-4 ${isLoading ? 'bg-gray-400 cursor-not-allowed' : 'pay-button text-white'}`}
          >
            {isLoading ? (
              <div className="flex items-center justify-center gap-2">
                <Loader className="animate-spin" size={20} />
                Processing...
              </div>
            ) : (
              `Pay ₹${payment.totalAmount.toLocaleString()}`
            )}
          </button>

          <p className="text-xs text-gray-500 text-center mt-2 flex justify-center items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-green-500" />
            Your payment information is secure and encrypted
          </p>
        </div>

        {/* Right Side - Booking Summary */}
        <div className="w-full md:w-2/5 bg-gradient-to-b from-sky-50 to-pink-50 p-6 flex flex-col justify-between border-l border-gray-100">
          <div className="border rounded-xl bg-white shadow-md overflow-hidden">
            <img
              src={
                payment.listing.images?.[0] ||
                "https://a0.muscache.com/im/pictures/miso/Hosting-123456789/original.jpg"
              }
              alt={payment.listing.title || "Hotel"}
              className="w-full h-44 object-cover"
              onError={(e) => (e.target.src = "https://a0.muscache.com/im/pictures/miso/Hosting-123456789/original.jpg")}
            />
            <div className="p-4 space-y-2">
              <h3 className="font-semibold text-gray-900">{payment.listing.title || payment.listing.location || "Luxury Beachside Villa"}</h3>
              <p className="text-sm text-gray-600">{payment.listing.location || "Goa, India"}</p>
              <div className="flex items-center gap-1 text-yellow-500 text-sm mt-1">
                ⭐ {payment.listing.rating || '4.9'} ({payment.listing.reviews || 19} reviews)
              </div>
            </div>
          </div>

          <div className="border-t border-gray-300 mt-4 pt-4">
            <h4 className="font-semibold text-gray-800 mb-2">Price details</h4>
            <div className="flex justify-between text-sm text-gray-600">
              <span>2 nights x ₹{(payment.totalAmount / 2).toLocaleString()}</span>
              <span>₹{(payment.totalAmount - 600).toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600 mt-1">
              <span>Taxes</span>
              <span>₹599.88</span>
            </div>
            <div className="flex justify-between text-base font-semibold border-t border-gray-200 pt-3 mt-3">
              <span>Total (INR)</span>
              <span className="text-pink-600 text-lg">₹{payment.totalAmount.toLocaleString()}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentModal;