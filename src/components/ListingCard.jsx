import React from 'react';
import { ChevronLeft, ChevronRight, Heart, Star } from 'lucide-react';

const ListingCard = ({ 
  listing, 
  currentImageIndex, 
  handleImageNav, 
  favorites, 
  toggleFavorite, 
  setBooking 
}) => {
  const currentIndex = currentImageIndex[listing.id] || 0;

  return (
    <div className="group cursor-pointer">
      <div className="relative aspect-square rounded-xl overflow-hidden mb-3">
        <img
          src={listing.images[currentIndex]}
          alt={listing.location}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {listing.images.length > 1 && (
          <>
            <button
              onClick={(e) => handleImageNav(listing.id, 'prev', e)}
              className="absolute top-1/2 left-2 -translate-y-1/2 p-1.5 bg-white/90 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white hover:scale-110"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={(e) => handleImageNav(listing.id, 'next', e)}
              className="absolute top-1/2 right-2 -translate-y-1/2 p-1.5 bg-white/90 rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white hover:scale-110"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        )}

        <button
          onClick={(e) => toggleFavorite(listing.id, e)}
          className="absolute top-3 right-3 p-2 rounded-full hover:scale-110 transition-transform"
        >
          <Heart 
            className={`w-6 h-6 ${favorites.has(listing.id) ? 'fill-red-500 text-red-500' : 'fill-black/50 text-white'}`}
          />
        </button>

        {listing.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex space-x-1">
            {listing.images.map((_, idx) => (
              <div
                key={idx}
                className={`w-1.5 h-1.5 rounded-full transition-all ${
                  idx === currentIndex ? 'bg-white w-2' : 'bg-white/60'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      <div className="space-y-1">
        <div className="flex justify-between items-start">
          <h3 className="font-semibold text-gray-900 truncate">{listing.location}</h3>
          <div className="flex items-center space-x-1 flex-shrink-0">
            <Star className="w-4 h-4 fill-current" />
            <span className="text-sm font-semibold">{listing.rating}</span>
          </div>
        </div>
        <p className="text-gray-500 text-sm">{listing.distance}</p>
        <p className="text-gray-500 text-sm">{listing.dates}</p>
        <p className="text-gray-900 font-semibold">
          ₹{listing.price.toLocaleString()} <span className="font-normal text-gray-600">night</span>
        </p>
      </div>

      <button
        onClick={() => setBooking({ show: true, listing })}
        className="mt-3 w-full bg-pink-500 text-white py-2 rounded-lg font-semibold hover:bg-pink-600 transition-all opacity-0 group-hover:opacity-100"
      >
        Reserve
      </button>
    </div>
  );
};

export default ListingCard;