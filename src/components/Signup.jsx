import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function Signup({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showWelcome, setShowWelcome] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setShowWelcome(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = async () => {
    if (!email || !password || !confirmPassword) {
      alert("Please fill in all fields");
      return;
    }
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const response = await fetch(
        "https://airbnb-data-e1108-default-rtdb.firebaseio.com/users.json",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            password,
            createdAt: new Date().toISOString(),
          }),
        }
      );

      if (response.ok) {
        alert("Signup successful!");
        onLogin();
        navigate("/");
      } else {
        alert("Something went wrong. Try again!");
      }
    } catch (error) {
      console.error("Firebase Error:", error);
      alert("Network error. Please try again later.");
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <div
        className={`absolute inset-0 bg-gradient-to-br from-emerald-500 via-teal-500 to-green-600 flex items-center justify-center transition-all duration-1000 ${
          showWelcome ? "opacity-100 scale-100" : "opacity-0 scale-110"
        }`}
        style={{ pointerEvents: showWelcome ? "auto" : "none" }}
      >
        <div className="text-center">
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-4 animate-pulse">
            Join
          </h1>
          <h2 className="text-7xl md:text-9xl font-bold text-white tracking-wider">
            Airbnb
          </h2>
          <div className="mt-8 flex justify-center gap-2">
            <div className="w-3 h-3 bg-white rounded-full animate-bounce"></div>
            <div
              className="w-3 h-3 bg-white rounded-full animate-bounce"
              style={{ animationDelay: "150ms" }}
            ></div>
            <div
              className="w-3 h-3 bg-white rounded-full animate-bounce"
              style={{ animationDelay: "300ms" }}
            ></div>
          </div>
        </div>
      </div>

      <div
        className={`min-h-screen bg-gray-50 flex items-center justify-center p-4 transition-all duration-1000 ${
          showWelcome ? "opacity-0 translate-y-8" : "opacity-100 translate-y-0"
        }`}
      >
        <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-md transform transition-all duration-500 hover:shadow-2xl">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-emerald-500 mb-2">Airbnb</h1>
            <h2 className="text-2xl font-semibold text-gray-800">Create Account</h2>
            <p className="text-gray-500 mt-2">Sign up to start your adventure</p>
          </div>

          <div className="flex flex-col gap-5">
            <div className="relative">
              <input
                type="email"
                placeholder="Email"
                className="w-full border-2 border-gray-200 p-3 rounded-lg focus:outline-none focus:border-emerald-500 transition-all duration-300 peer"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <div className="absolute bottom-0 left-0 h-0.5 bg-emerald-500 w-0 peer-focus:w-full transition-all duration-300"></div>
            </div>

            <div className="relative">
              <input
                type="password"
                placeholder="Password"
                className="w-full border-2 border-gray-200 p-3 rounded-lg focus:outline-none focus:border-emerald-500 transition-all duration-300 peer"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <div className="absolute bottom-0 left-0 h-0.5 bg-emerald-500 w-0 peer-focus:w-full transition-all duration-300"></div>
            </div>

            <div className="relative">
              <input
                type="password"
                placeholder="Confirm Password"
                className="w-full border-2 border-gray-200 p-3 rounded-lg focus:outline-none focus:border-emerald-500 transition-all duration-300 peer"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
              />
              <div className="absolute bottom-0 left-0 h-0.5 bg-emerald-500 w-0 peer-focus:w-full transition-all duration-300"></div>
            </div>

            <button
              onClick={handleSubmit}
              className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white py-3 rounded-lg font-semibold hover:from-emerald-600 hover:to-teal-600 transform hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Sign Up
            </button>
          </div>

          <div className="mt-6 flex items-center">
            <div className="flex-1 border-t border-gray-300"></div>
            <span className="px-4 text-sm text-gray-500">OR</span>
            <div className="flex-1 border-t border-gray-300"></div>
          </div>

          <p className="text-center mt-6 text-sm text-gray-600">
            Already have an account?{" "}
            <button
              onClick={() => navigate("/login")}
              className="text-emerald-500 font-semibold hover:underline transition-all bg-transparent border-none cursor-pointer"
            >
              Login
            </button>
          </p>

          <p className="text-center mt-4 text-xs text-gray-500">
            By signing up, you agree to our Terms of Service and Privacy Policy
          </p>
        </div>
      </div>
    </div>
  );
}