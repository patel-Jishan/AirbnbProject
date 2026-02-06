import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import AirbnbLanding from "./components/AirbnbLanding";
import Login from "./components/Login";
import Signup from "./components/Signup";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <Router>
      <Routes>
        <Route 
          path="/login" 
          element={
            isLoggedIn ? 
            <Navigate to="/" replace /> : 
            <Login onLogin={() => setIsLoggedIn(true)} />
          } 
        />
        <Route 
          path="/signup" 
          element={
            isLoggedIn ? 
            <Navigate to="/" replace /> : 
            <Signup onLogin={() => setIsLoggedIn(true)} />
          } 
        />
        <Route 
          path="/" 
          element={
            isLoggedIn ? 
            <AirbnbLanding /> : 
            <Navigate to="/login" replace />
          } 
        />
      </Routes>
    </Router>
  );
}

export default App;