// src/App.jsx
import React from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Header from "./components/Header.jsx";
import HomePage from "./pages/HomePage.jsx";
import FeatureA from "./pages/FeatureA.jsx";
import FeatureB from "./pages/FeatureB.jsx";

const App = () => {
  const location = useLocation();

  return (
    <div className="app-shell">
      <Header />
      <main className="app-main">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<HomePage />} />
            <Route path="/feature-1" element={<FeatureA />} />
            <Route path="/feature-2" element={<FeatureB />} />
          </Routes>
        </AnimatePresence>
      </main>
    </div>
  );
};

export default App;