import { Menu, Avatar } from "@mantine/core";
import { useNavigate, NavLink } from "react-router-dom";
import { useState, useEffect } from "react";
import Logo from "../assets/logo.png";
import { IconUser, IconSettings, IconLogout } from '@tabler/icons-react';

export default function Header({ isLoggedIn, setIsLoggedIn }) {
  const navigate = useNavigate();
  const [userInitials, setUserInitials] = useState("");

  useEffect(() => {
    if (isLoggedIn) {
      // Simuler les initiales de l'utilisateur (à remplacer par les vraies données)
      setUserInitials("JD");
    }
  }, [isLoggedIn]);

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    setIsLoggedIn(false);
    navigate('/home');
  };

  return (
    <header className="bg-transparent position-absolute top-0 w-100" style={{ zIndex: 10 }}>
      <div className="container d-flex justify-content-between align-items-center py-3">
        <div className="d-flex">
          <img src={Logo} alt="Logo" width="90" height="90" className="me-2" />
        </div>

        {/* Navigation */}
        <nav>
          <ul className="nav">
            <li className="nav-item">
              <a href="#hero" className="nav-link text-white">
                Accueil
              </a>
            </li>
            <li className="nav-item">
              <a href="#about" className="nav-link text-white">
                À Propos
              </a>
            </li>
            <li className="nav-item">
              <NavLink to="/proprietes" className="nav-link text-white">
                Propriétés
              </NavLink>
            </li>
            <li className="nav-item">
              <a href="#services" className="nav-link text-white">
                Services
              </a>
            </li>
            <li className="nav-item">
              <a href="#contact" className="nav-link text-white">
                Contact
              </a>
            </li>
          </ul>
        </nav>

        {/* Boutons ou Menu Profil */}
        <div className="d-flex gap-2">
          {!isLoggedIn ? (
            <>
              <button
                type="button"
                className="btn btn-outline-warning text-white btn-sm"
                style={{ fontFamily: "Inter, sans-serif" }}
                onClick={() => navigate("/login")}
              >
                Connexion
              </button>
              <button
                type="button"
                className="btn btn-warning text-black btn-sm"
                style={{ fontFamily: "Inter, sans-serif" }}
                onClick={() => navigate("/signup")}
              >
                Inscription
              </button>
            </>
          ) : (
            <Menu shadow="md" width={200}>
              <Menu.Target>
                <Avatar
                  color="yellow"
                  radius="xl"
                  size="md"
                  style={{ cursor: 'pointer' }}
                >
                  {userInitials}
                </Avatar>
              </Menu.Target>

              <Menu.Dropdown>
                <Menu.Item
                  icon={<IconUser size={14} />}
                  onClick={() => navigate("/profil")}
                >
                  Mon Profil
                </Menu.Item>
                <Menu.Item
                  icon={<IconSettings size={14} />}
                  onClick={() => navigate("/parametres")}
                >
                  Paramètres
                </Menu.Item>
                <Menu.Divider />
                <Menu.Item
                  color="red"
                  icon={<IconLogout size={14} />}
                  onClick={handleLogout}
                >
                  Déconnexion
                </Menu.Item>
              </Menu.Dropdown>
            </Menu>
          )}
        </div>
      </div>
    </header>
  );
}