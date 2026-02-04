import React from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion"; // Import Framer Motion

const AuthSwitcher = ({ active }) => {
  const navigate = useNavigate(); // Hook pour la navigation

  const handleSwitch = (page) => {
    if (page === "login") {
      navigate("/login"); // Redirige vers la page Login
    } else if (page === "signup") {
      navigate("/signup"); // Redirige vers la page Sign-up
    }
  };

  return (
    <div
      className="d-flex border rounded-pill position-relative"
      style={{
        backgroundColor: "#181C23",
        borderColor: "white",
        overflow: "hidden",
        width: "fit-content",
      }}
    >
      {/* Animation de l'indicateur actif */}
      <motion.div
        className="position-absolute"
        style={{
          backgroundColor: "#FFC107", // Couleur de l'indicateur (jaune)
          borderRadius: "50px",
          height: "100%",
          width: "50%", // La moitié de la largeur du conteneur
        }}
        layout // Permet à Framer Motion de gérer automatiquement la position
        initial={false}
        animate={{ x: active === "login" ? 0 : "100%" }}
        transition={{ duration: 0.2, ease: "easeInOut" }}
      />

      {/* Bouton Connexion */}
      <button
        className={`btn px-3 py-1 fw-bold border-0 rounded-pill position-relative ${
          active === "login" ? "text-dark" : "text-white"
        }`}
        onClick={() => handleSwitch("login")}
        style={{ zIndex: 1, fontSize : "14px" }} // Assure que le texte reste au-dessus de l'indicateur
      >
        Connexion
      </button>

      {/* Bouton Inscription */}
      <button
        className={`btn px-3 py-1 fw-bold border-0 rounded-pill position-relative ${
          active === "signup" ? "text-dark" : "text-white"
        }`}
        onClick={() => handleSwitch("signup")}
        style={{ zIndex: 1, fontSize : "14px" }} // Assure que le texte reste au-dessus de l'indicateur
      >
        Inscription
      </button>
    </div>
  );
};

export default AuthSwitcher;