// src/components/Header.jsx
import React from 'react';
import { NavLink } from 'react-router-dom';
import { Layers, Download } from 'lucide-react';

const Header = () => {
  return (
    <header className="header">
      <NavLink to="/" className="header-logo">
        <div className="logo-icon">
          <Layers size={24} />
        </div>
        <div className="logo-text">
          <h1>TEXTILE-AI</h1>
        </div>
      </NavLink>

      <nav className="header-nav">
        <NavLink to="/feature-1">Fabric Inspection</NavLink>
        <NavLink to="/feature-2">Optimization Copilot</NavLink>
      </nav>

      <a 
        href="/app-release.apk" 
        download="Textile-AI-Studio.apk"
        className="header-download-btn"
      >
        <Download size={18} /> <span>Download App</span>
      </a>
    </header>
  );
};

export default Header;