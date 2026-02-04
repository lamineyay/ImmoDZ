import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { Button } from 'react-bootstrap';
import logo from '../assets/Logo.png';

export default function DynamicSidebar({ isOpen, onToggle }) {
  const navigate = useNavigate();

  const navLinkStyle = {
    color: "white",
    textDecoration: "none",
    padding: "8px 16px",
    display: "block",
    transition: "all 0.3s ease",
  };
  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    navigate('/home');
  };

  // Détection mode admin
  const isAdmin = localStorage.getItem('isAdmin') === 'true';
  const handleAdminLogout = () => {
    localStorage.removeItem('isAdmin');
    navigate('/dashboardAdmin/login');
  };

  return (
    <>
      {/* Bouton hamburger toujours visible sauf si sidebar ouvert */}
      <Button
        variant="link"
        className="position-fixed top-0 start-0 m-3 text-white"
        onClick={() => {
          if (!isOpen) onToggle(); // N'ouvre que si fermé
        }}
        style={{ 
          zIndex: 3000,
          position: "fixed",
          top: "1.5rem",
          left: "1.5rem",
          width: 48,
          height: 48,
          display: isOpen ? 'none' : 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
          cursor: "pointer",
          transition: "all 0.3s ease-in-out",
          opacity: 1,
          pointerEvents: "auto"
        }}
      >
        {/* Remplacement de l'icône Bootstrap par une icône SVG native */}
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" fill="#F4B400" viewBox="0 0 16 16">
          <rect width="16" height="2" y="2" rx="1"/>
          <rect width="16" height="2" y="7" rx="1"/>
          <rect width="16" height="2" y="12" rx="1"/>
        </svg>
      </Button>

      {/* Sidebar */}
      <aside
        className={`position-fixed top-0 start-0 h-100 d-flex flex-column`}
        style={{
          width: isOpen ? "250px" : "0",
          backgroundColor: "#121826",
          color: "white",
          zIndex: 999,
          overflow: "hidden",
          transition: "all 0.3s ease-in-out",
          opacity: isOpen ? 1 : 0,
          visibility: isOpen ? "visible" : "hidden",
          transform: isOpen ? "translateX(0)" : "translateX(-100%)"
        }}
        onClick={onToggle} // Ferme le sidebar si on clique n'importe où sur le panneau
      >
        {/* Contenu scrollable */}
        <div 
          className="d-flex flex-column h-100"
          style={{
            overflowY: "auto",
            overflowX: "hidden",
            padding: "1rem",
            scrollbarWidth: "thin",
            scrollbarColor: "#F4B400 #121826"
          }}
        >
          {/* Avatar utilisateur si connecté */}
          {localStorage.getItem('isLoggedIn') === 'true' && (
            <div className="d-flex flex-column align-items-center mb-4">
              {/* Récupération des infos utilisateur depuis localStorage (exemple) */}
              {(() => {
                const user = JSON.parse(localStorage.getItem('user')) || {};
                const prenom = user.prenom || '';
                const nom = user.nom || '';
                return (
                  <>
                    {/* Plus d'avatar ni de cercle jaune ni d'initiales */}
                    <div style={{ color: '#fff', fontSize: 15, marginTop: 8, fontWeight: 500, textAlign: 'center' }}>
                      {prenom} {nom}
                    </div>
                  </>
                );
              })()}
            </div>
          )}

          {/* Logo cliquable */}
          <div className="mb-4 text-center" style={{ cursor: "pointer" }} onClick={() => navigate("/")}>
            <img src={logo} alt="Logo" style={{ width: "100px" }} />
          </div>

          {/* Navigation principale */}
         <nav className="mb-4">
           <ul className="nav flex-column gap-2">
             {isAdmin ? (
               <>
                 <li className="nav-item">
                   <NavLink to="/dashboardAdmin" className="nav-link" style={navLinkStyle}>
                     Tableau de bord
                   </NavLink>
                 </li>
                 <li className="nav-item">
                   <NavLink to="/proprietes" className="nav-link" style={navLinkStyle}>
                     Propriétés
                   </NavLink>
                 </li>
                 <li className="nav-item">
                   <NavLink to="/settings" className="nav-link" style={navLinkStyle}>
                     Paramètres
                   </NavLink>
                 </li>
               </>
             ) : (
               <>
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
                   <NavLink to="/proprietes" className="nav-link" style={navLinkStyle}>
                     Propriétés
                   </NavLink>
                 </li>
                 <li className="nav-item">
                   <NavLink to="/profile" className="nav-link" style={navLinkStyle}>
                     Profil
                   </NavLink>
                 </li>
                 <li className="nav-item">
                   <NavLink to="/settings" className="nav-link" style={navLinkStyle}>
                     Paramètres
                   </NavLink>
                 </li>
               </>
             )}
           </ul>
         </nav>
         <nav className="mt-auto">
           <ul className="nav flex-column gap-2">
             <li className="nav-item">
               {isAdmin ? (
                 <button 
                   onClick={handleAdminLogout}
                   className="nav-link border-0 bg-transparent text-white w-100 text-start"
                   style={{ padding: "8px 16px" }}
                 >
                   Se déconnecter
                 </button>
               ) : (
                 localStorage.getItem('isLoggedIn') === 'true' ? (
                   <button 
                     onClick={handleLogout}
                     className="nav-link border-0 bg-transparent text-white w-100 text-start"
                     style={{ padding: "8px 16px" }}
                   >
                     Déconnexion
                   </button>
                 ) : (
                   <NavLink to="/login" className="nav-link" style={navLinkStyle}>
                     Se connecter
                   </NavLink>
                 )
               )}
             </li>
           </ul>
         </nav>
        </div>
      </aside>

      {/* Overlay pour fermer le sidebar en cliquant à l'extérieur */}
      {isOpen && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100"
          style={{ backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 998 }}
          onClick={onToggle}
        />
      )}
    </>
  );
}