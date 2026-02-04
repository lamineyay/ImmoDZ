import React, { useState } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { Button } from 'react-bootstrap';
import logo from '../assets/Logo.png';
import DynamicSidebar from './DynamicSidebar';
import UserAvatar from '../components/UserAvatar';

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    navigate('/home');
  };

  const navLinkStyle = {
    color: "white",
    textDecoration: "none",
    padding: "8px 16px",
    display: "block",
    transition: "all 0.3s ease",
  };

  // Remplacer Sidebar par DynamicSidebar dans toutes les pages
  // pages/Dashboard.jsx
  if (location.pathname === '/dashboard') {
    return <DynamicSidebar isOpen={isOpen} onToggle={() => setIsOpen(!isOpen)} />;
  }
  // pages/MesProperties.jsx
  if (location.pathname === '/mes-properties') {
    return <DynamicSidebar isOpen={isOpen} onToggle={() => setIsOpen(!isOpen)} />;
  }
  // pages/AddProperty.jsx
  if (location.pathname === '/add-property') {
    return <DynamicSidebar isOpen={isOpen} onToggle={() => setIsOpen(!isOpen)} />;
  }
  // pages/EditProperty.jsx
  if (location.pathname === '/edit-property') {
    return <DynamicSidebar isOpen={isOpen} onToggle={() => setIsOpen(!isOpen)} />;
  }
  // pages/Profile.jsx
  if (location.pathname === '/profile') {
    return <DynamicSidebar isOpen={isOpen} onToggle={() => setIsOpen(!isOpen)} />;
  }
  // pages/Settings.jsx
  if (location.pathname === '/settings') {
    return <DynamicSidebar isOpen={isOpen} onToggle={() => setIsOpen(!isOpen)} />;
  }

  return (
    <aside
      style={{
        width: "250px",
        height: "100vh",
        backgroundColor: "#121826",
        padding: "20px",
        position: "fixed",
        left: 0,
        top: 0,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Logo */}
      <div className="text-center mb-4">
        <img
          src={logo}
          alt="Logo"
          width={90}
          height={90}
          style={{ cursor: "pointer" }}
          onClick={() => navigate("/dashboard")}
        />
      </div>

      {/* User Avatar */}
      <div className="text-center mb-4">
        <UserAvatar size={56} />
      </div>

      {/* Navigation principale */}
      <nav className="mb-4">
        <ul className="nav flex-column gap-2">
          <li className="nav-item">
            <NavLink to="/dashboard" className="nav-link" style={navLinkStyle}>
              Tableau de bord
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/mes-properties" className="nav-link" style={navLinkStyle}>
              Mes propriétés
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/properties" className="nav-link" style={navLinkStyle}>
              Propriétés
            </NavLink>
          </li>
          <li className="nav-item">
            <NavLink to="/profile" className="nav-link" style={navLinkStyle}>
              Profil
            </NavLink>
          </li>
        </ul>
      </nav>

      {/* Navigation secondaire */}
      <nav className="mt-auto">
        <ul className="nav flex-column gap-2">
          <li className="nav-item">
            <NavLink to="/settings" className="nav-link" style={navLinkStyle}>
              Paramètres
            </NavLink>
          </li>
          <li className="nav-item">
            <button 
              onClick={handleLogout}
              className="nav-link border-0 bg-transparent text-white w-100 text-start"
              style={{ padding: "8px 16px" }}
            >
              Déconnexion
            </button>
          </li>
        </ul>
      </nav>
    </aside>
  );
}