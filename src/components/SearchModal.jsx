import React from 'react';
import { X, MapPin, Calendar, Users } from 'lucide-react';

const SearchModal = ({ 
  showSearchModal, 
  setShowSearchModal, 
  searchData, 
  setSearchData, 
  setActiveCategory,
  filterListings 
}) => {
  if (!showSearchModal) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-start pt-20 z-50" onClick={() => setShowSearchModal(false)}>
      <div className="bg-white rounded-2xl p-8 w-full max-w-2xl mx-4 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-semibold">Search</h2>
          <button onClick={() => setShowSearchModal(false)} className="p-2 hover:bg-gray-100 rounded-full transition">
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold mb-2">Where</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search destinations"
                value={searchData.location}
                onChange={(e) => setSearchData({ ...searchData, location: e.target.value })}
                className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-pink-500 transition"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold mb-2">Check in</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="date"
                  value={searchData.checkIn}
                  onChange={(e) => setSearchData({ ...searchData, checkIn: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-pink-500 transition"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2">Check out</label>
              <div className="relative">
                <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="date"
                  value={searchData.checkOut}
                  onChange={(e) => setSearchData({ ...searchData, checkOut: e.target.value })}
                  className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-pink-500 transition"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold mb-2">Who</label>
            <div className="relative">
              <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="number"
                min="1"
                max="16"
                value={searchData.guests}
                onChange={(e) => setSearchData({ ...searchData, guests: parseInt(e.target.value) || 1 })}
                className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-pink-500 transition"
                placeholder="Add guests"
              />
            </div>
          </div>

          <div className="flex space-x-4 pt-4">
            <button
              onClick={() => {
                setSearchData({ location: '', checkIn: '', checkOut: '', guests: 1 });
                setActiveCategory('all');
                setShowSearchModal(false);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex-1 py-3 border-2 border-gray-300 rounded-lg font-semibold hover:bg-gray-50 transition"
            >
              Clear all
            </button>
            <button
              onClick={() => {
                setShowSearchModal(false);
                filterListings();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex-1 py-3 bg-pink-500 text-white rounded-lg font-semibold hover:bg-pink-600 transition"
            >
              Search
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchModal;