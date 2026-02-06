import React, { useState } from "react";
import { Search, Globe, Menu, User } from "lucide-react";

const Header = ({
  scrolled,
  searchData,
  setShowSearchModal,
  showMenu,
  setShowMenu,
  activeCategory,
  setActiveCategory,
  categories,
}) => {
  const [showLanguageModal, setShowLanguageModal] = useState(false);

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        scrolled ? "bg-white shadow-md" : "bg-white"
      }`}
    >
      {/* Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div
            className="flex items-center cursor-pointer hover:opacity-80 transition"
            onClick={() => {
              setActiveCategory("all");
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <svg
              className="w-8 h-8 text-pink-500"
              viewBox="0 0 32 32"
              fill="currentColor"
            >
              <path d="M16 1c2 0 3.46.96 4.75 3.27L23.7 9.4l.3.5c.7 1.28 1.33 2.41 2.2 3.36a7.8 7.8 0 0 0 4.96 2.53l.17.04c.38.1.63.35.63.63 0 .25-.17.48-.46.6l-.17.05a7.9 7.9 0 0 0-5.16 2.65c-.85.93-1.47 2.05-2.15 3.32l-.3.5-2.94 5.15C19.46 30.04 18 31 16 31s-3.46-.96-4.75-3.27L8.3 22.6l-.3-.5c-.7-1.28-1.33-2.41-2.2-3.36a7.8 7.8 0 0 0-4.96-2.53l-.17-.04A.62.62 0 0 1 0 15.54c0-.25.17-.48.46-.6l.17-.05a7.9 7.9 0 0 0 5.16-2.65c.85-.93 1.47-2.05 2.15-3.32l.3-.5 2.94-5.15C12.54 1.96 14 1 16 1z" />
            </svg>
            <span className="ml-2 text-xl font-bold text-pink-500 hidden sm:block">
              airbnb
            </span>
          </div>

          {/* Desktop Search Bar */}
          <div
            onClick={() => setShowSearchModal(true)}
            className="hidden md:flex items-center border border-gray-300 rounded-full px-4 py-2 shadow-sm hover:shadow-md cursor-pointer transition-all"
          >
            <div className="border-r border-gray-300 pr-4">
              <div className="text-sm font-semibold">
                {searchData.location || "Anywhere"}
              </div>
            </div>
            <div className="border-r border-gray-300 px-4">
              <div className="text-sm font-semibold">
                {searchData.checkIn || "Any week"}
              </div>
            </div>
            <div className="pl-4 pr-2">
              <div className="text-sm text-gray-600">
                {searchData.guests > 1
                  ? `${searchData.guests} guests`
                  : "Add guests"}
              </div>
            </div>
            <button className="bg-pink-500 text-white p-2 rounded-full ml-2 hover:bg-pink-600 transition">
              <Search className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Search Button */}
          <button
            onClick={() => setShowSearchModal(true)}
            className="md:hidden flex items-center space-x-2 border border-gray-300 rounded-full px-4 py-2 shadow-sm"
          >
            <Search className="w-4 h-4" />
            <span className="text-sm">Search</span>
          </button>

          {/* Right Menu */}
          <div className="flex items-center space-x-2 sm:space-x-4">
            <button className="hidden lg:block text-sm font-semibold hover:bg-gray-100 px-4 py-2 rounded-full transition">
              Airbnb your home
            </button>

            <button
              onClick={() => setShowLanguageModal(true)}
              className="hover:bg-gray-100 p-2 rounded-full transition"
            >
              <Globe className="w-5 h-5" />
            </button>

            {/* Profile Dropdown */}
            <div className="relative">
              <button
                onClick={() => setShowMenu(!showMenu)}
                className="flex items-center space-x-2 border border-gray-300 rounded-full px-2 sm:px-3 py-2 hover:shadow-md transition"
              >
                <Menu className="w-4 h-4" />
                <User className="w-6 h-6 bg-gray-700 text-white rounded-full p-1" />
              </button>

              {showMenu && (
                <div className="absolute top-14 right-0 bg-white rounded-xl shadow-lg border w-56 py-2 z-50">
                  <button className="w-full text-left px-4 py-3 hover:bg-gray-50 text-sm font-semibold">
                    Sign up
                  </button>
                  <button className="w-full text-left px-4 py-3 hover:bg-gray-50 text-sm">
                    Log in
                  </button>
                  <div className="border-t my-2"></div>
                  <button className="w-full text-left px-4 py-3 hover:bg-gray-50 text-sm">
                    Airbnb your home
                  </button>
                  <button className="w-full text-left px-4 py-3 hover:bg-gray-50 text-sm">
                    Help Centre
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Categories */}
  {/* Categories Section */}
<div className="border-t border-gray-200">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
    <div className="flex justify-center items-center flex-wrap gap-6 ">
      {categories.map(cat => (
        <button
          key={cat.id}
          onClick={() => setActiveCategory(cat.id)}
          className={`flex flex-col items-center justify-center space-y-1 pb-2 border-b-2 transition-all ${
            activeCategory === cat.id
              ? 'border-black text-black font-semibold'
              : 'border-transparent text-gray-500 hover:text-black'
          }`}
        >
          <span className="text-2xl">{cat.icon}</span>
          <span className="text-sm">{cat.name}</span>
        </button>
      ))}
    </div>
  </div>
</div>


      {/* Language & Region Modal */}
      {showLanguageModal && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-[100]">
          <div className="bg-white rounded-2xl w-full max-w-2xl p-6 overflow-y-auto max-h-[80vh] shadow-2xl">
            <div className="flex justify-between items-center border-b pb-3 mb-4">
              <h2 className="text-lg font-semibold">Language and region</h2>
              <button
                onClick={() => setShowLanguageModal(false)}
                className="text-gray-600 hover:text-black"
              >
                ✕
              </button>
            </div>

            <div className="mb-6">
              <label className="flex items-center space-x-3 bg-gray-50 p-3 rounded-lg">
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-5 h-5 text-pink-500"
                />
                <span>
                  Automatically translate descriptions and reviews to English.
                </span>
              </label>
            </div>

            <div>
              <h3 className="text-md font-semibold mb-3">
                Suggested languages and regions
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
                <div>English (United Kingdom)</div>
                <div>English (United States)</div>
                <div>हिन्दी (भारत)</div>
                <div>ಕನ್ನಡ (ಭಾರತ)</div>
                <div>मराठी (भारत)</div>
              </div>

              <h3 className="text-md font-semibold mb-3">
                Choose a language and region
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                <div className="border rounded-lg px-3 py-2 cursor-pointer hover:bg-gray-50">
                  English (India)
                </div>
                <div>Bahasa Indonesia</div>
                <div>Deutsch (Deutschland)</div>
                <div>Dansk (Danmark)</div>
                <div>Español (España)</div>
                <div>Français (France)</div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
