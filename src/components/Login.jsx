import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import welcomeAudio from "../../audio/voice.mp3";



export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showWelcome, setShowWelcome] = useState(true);
  const navigate = useNavigate();

  const firebaseURL = "https://airbnb-data-e1108-default-rtdb.firebaseio.com/logins.json";

  useEffect(() => {
    const timer = setTimeout(() => setShowWelcome(false), 3000);
    return () => clearTimeout(timer);
  }, []);

  const playWelcomeAudio = () => {
  const audio = new Audio(welcomeAudio);
  audio.play().catch((err) => console.log("Audio play failed:", err));
};


  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!email || !password) {
      alert("Please enter email and password");
      return;
    }


    try {
      const response = await fetch(firebaseURL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email,
          password,
          timestamp: new Date().toISOString(),
        }),
      });

     if (response.ok) {
  alert("Login successful! Data stored in Firebase.");
  playWelcomeAudio(); // 🔊 Play audio once
  onLogin();
  navigate("/");
}
 else {
        alert("Failed to store data in Firebase.");
      }
    } catch (error) {
      console.error("Firebase Error:", error);
      alert("Error connecting to Firebase.");
    }
  };

  return (
    <div className="relative min-h-screen overflow-hidden">
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        @keyframes drift {
          0% { transform: translateX(-100px) translateY(0); }
          100% { transform: translateX(calc(100vw + 100px)) translateY(-50px); }
        }
        @keyframes plane {
          0% { transform: translateX(-100px) translateY(0) rotate(-5deg); }
          100% { transform: translateX(calc(100vw + 100px)) translateY(-100px) rotate(-5deg); }
        }
        @keyframes float-slow {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-30px) translateX(20px); }
        }
        .animate-float { animation: float 3s ease-in-out infinite; }
        .animate-drift { animation: drift 25s linear infinite; }
        .animate-drift-slow { animation: drift 35s linear infinite; }
        .animate-plane { animation: plane 20s linear infinite; }
        .animate-float-slow { animation: float-slow 6s ease-in-out infinite; }
        
        .glass-box {
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid rgba(255, 255, 255, 0.3);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
        }
          
          
      `}
      
      </style>
         {/* Customer Good Reviews Animation */}
{/* Customer Good Reviews Marquee */}
<div className="absolute bottom-4 left-0 w-full z-20">
  <marquee
    behavior="scroll"
    direction="left"
    scrollamount="6"
    className="text-white text-lg font-medium tracking-wide"
  >
    🌟 “Best travel booking experience ever!” — Sarah | 
    🌍 “Beautiful interface and smooth login process.” — Daniel | 
    ✈️ “Airbnb feels magical, I love the animations!” — Priya | 
    🏖️ “Secure and simple, 10/10 UI!” — Ahmed | 
    🏡 “Feels like home every time I log in.” — Emily |
    💫 “Stunning design and easy to use.” — Carlos
  </marquee>
</div>



      <div
        className={`absolute inset-0 bg-gradient-to-br from-pink-500 via-red-500 to-pink-600 flex items-center justify-center transition-all duration-1000 ${
          showWelcome ? "opacity-100 scale-100" : "opacity-0 scale-110"
        }`}
        style={{ pointerEvents: showWelcome ? "auto" : "none" }}
      >
        <div className="absolute inset-0 overflow-hidden">
          <div className="animate-drift opacity-60" style={{ position: 'absolute', top: '10%', left: '-100px' }}>
            <div className="text-white text-6xl">☁️</div>
          </div>
          <div className="animate-drift-slow opacity-50" style={{ position: 'absolute', top: '30%', left: '-100px', animationDelay: '5s' }}>
            <div className="text-white text-7xl">☁️</div>
          </div>
          <div className="animate-drift opacity-40" style={{ position: 'absolute', top: '60%', left: '-100px', animationDelay: '10s' }}>
            <div className="text-white text-5xl">☁️</div>
          </div>
          
          <div className="animate-plane" style={{ position: 'absolute', top: '20%', left: '-100px', animationDelay: '3s' }}>
            <div className="text-4xl">✈️</div>
          </div>
          <div className="animate-plane" style={{ position: 'absolute', top: '50%', left: '-100px', animationDelay: '12s' }}>
            <div className="text-3xl">✈️</div>
          </div>

          <div className="absolute top-1/4 left-10 animate-float-slow opacity-30">
            <div className="text-5xl">🗼</div>
          </div>
          <div className="absolute top-1/3 right-20 animate-float opacity-20" style={{ animationDelay: '1s' }}>
            <div className="text-6xl">🏖️</div>
          </div>
          <div className="absolute bottom-1/4 left-1/4 animate-float-slow opacity-25" style={{ animationDelay: '2s' }}>
            <div className="text-5xl">🏔️</div>
          </div>
          <div className="absolute top-1/2 right-1/4 animate-float opacity-30" style={{ animationDelay: '3s' }}>
            <div className="text-4xl">🏝️</div>
          </div>
          <div className="absolute bottom-1/3 right-10 animate-float-slow opacity-20" style={{ animationDelay: '4s' }}>
            <div className="text-5xl">🗽</div>
          </div>
        </div>

        <div className="text-center relative z-10">
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-4 animate-pulse">
            Welcome to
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
        className={`min-h-screen relative flex items-center justify-center p-4 transition-all duration-1000 ${
          showWelcome ? "opacity-0 translate-y-8" : "opacity-100 translate-y-0"
        }`}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400">
          <div className="animate-drift opacity-60" style={{ position: 'absolute', top: '10%', left: '-100px' }}>
            <div className="text-white text-6xl">☁️</div>
          </div>
          <div className="animate-drift-slow opacity-50" style={{ position: 'absolute', top: '30%', left: '-100px', animationDelay: '5s' }}>
            <div className="text-white text-7xl">☁️</div>
          </div>
          <div className="animate-drift opacity-40" style={{ position: 'absolute', top: '60%', left: '-100px', animationDelay: '10s' }}>
            <div className="text-white text-5xl">☁️</div>
          </div>
          
          <div className="animate-plane" style={{ position: 'absolute', top: '20%', left: '-100px', animationDelay: '3s' }}>
            <div className="text-4xl">✈️</div>
          </div>
          <div className="animate-plane" style={{ position: 'absolute', top: '50%', left: '-100px', animationDelay: '12s' }}>
            <div className="text-3xl">✈️</div>
          </div>

          <div className="absolute top-1/4 left-10 animate-float-slow opacity-30">
            <div className="text-5xl">🗼</div>
          </div>
          <div className="absolute top-1/3 right-20 animate-float opacity-20" style={{ animationDelay: '1s' }}>
            <div className="text-6xl">🏖️</div>
          </div>
          <div className="absolute bottom-1/4 left-1/4 animate-float-slow opacity-25" style={{ animationDelay: '2s' }}>
            <div className="text-5xl">🏔️</div>
          </div>
          <div className="absolute top-1/2 right-1/4 animate-float opacity-30" style={{ animationDelay: '3s' }}>
            <div className="text-4xl">🏝️</div>
          </div>
          <div className="absolute bottom-1/3 right-10 animate-float-slow opacity-20" style={{ animationDelay: '4s' }}>
            <div className="text-5xl">🗽</div>
          </div>
        </div>
        
        <div className="glass-box p-8 rounded-2xl w-full max-w-md transform transition-all duration-500 hover:shadow-2xl relative z-10">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-white mb-2">Airbnb</h1>
            <h2 className="text-2xl font-semibold text-white">Welcome Back</h2>
            <p className="text-white/90 mt-2">Login to continue your journey</p>
          </div>

          <div className="flex flex-col gap-5">
            <div className="relative">
              <input
                type="email"
                placeholder="Email(jis@gmail.com)"
                className="w-full border-2 border-gray-200 p-3 rounded-lg focus:outline-none focus:border-pink-500 transition-all duration-300 peer"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <div className="absolute bottom-0 left-0 h-0.5 bg-pink-500 w-0 peer-focus:w-full transition-all duration-300"></div>
            </div>

            <div className="relative">
              <input
                type="password"
                placeholder="Password(sfsf)"
                className="w-full border-2 border-gray-200 p-3 rounded-lg focus:outline-none focus:border-pink-500 transition-all duration-300 peer"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <div className="absolute bottom-0 left-0 h-0.5 bg-pink-500 w-0 peer-focus:w-full transition-all duration-300"></div>
            </div>

            <button
              onClick={handleSubmit}
              className="bg-gradient-to-r from-pink-500 to-red-500 text-white py-3 rounded-lg font-semibold hover:from-pink-600 hover:to-red-600 transform hover:scale-105 active:scale-95 transition-all duration-200 shadow-lg hover:shadow-xl"
            >
              Login
            </button>
          </div>

          <div className="mt-6 text-center">
            <button className="text-sm text-white hover:underline transition-all bg-transparent border-none cursor-pointer">
              Forgot Password?
            </button>
          </div>

          <div className="mt-6 flex items-center">
            <div className="flex-1 border-t border-white/40"></div>
            <span className="px-4 text-sm text-white/90">OR</span>
            <div className="flex-1 border-t border-white/40"></div>
          </div>

          <p className="text-center mt-6 text-sm text-white/90">
            Don't have an account?{" "}
            <button
              onClick={() => navigate("/signup")}
              className="text-white font-semibold hover:underline transition-all bg-transparent border-none cursor-pointer"
            >
              Sign up
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}