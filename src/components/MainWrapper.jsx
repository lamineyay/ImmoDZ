import { motion } from "framer-motion";
import { useState, useEffect } from "react";
import Header from "./Header";
import Hero from "./Hero";
import background from "../assets/background.jpg"; // Import correct de l'image

export default function MainWrapper() {
  const [showIntro, setShowIntro] = useState(true); // État pour gérer l'intro

  useEffect(() => {
    // Masque l'intro après 4 secondes
    const timer = setTimeout(() => setShowIntro(false), 4000); // Prolongé à 4 secondes
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {/* Texte d'introduction "ImmoDz" */}
      {showIntro && (
        <motion.div
          style={styles.intro}
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 3, ease: "easeOut" }} // Disparaît progressivement sur 2 secondes
        >
          <motion.h1
            initial={{ scale: 1 }}
            animate={{ scale: 1.2 }}
            transition={{ duration: 3, ease: "easeOut" }} // Zoom progressif sur 2 secondes
            style={styles.introText}
          >
            ImmoDz
          </motion.h1>
        </motion.div>
      )}

      {/* Composant principal */}
      <motion.div
        style={styles.wrapper}
        initial={{ scale: showIntro ? 1.2 : 1.2, opacity: showIntro ? 0 : 1 }} // Commence invisible si intro visible
        animate={{ scale: 1, opacity: 1 }} // Revient à sa taille normale et devient visible
        transition={{
          duration: showIntro ? 3 : 0, // Animation fluide sur 2 secondes après l'intro
          ease: "easeOut",
        }}
      >
        <Header />
        <Hero />
      </motion.div>
    </>
  );
}

// Styles
const styles = {
  intro: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100vh",
    backgroundColor: "rgba(0, 0, 0, 0.9)", // Fond noir pas trop foncé
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10, // Toujours au-dessus
  },
  introText: {
    fontSize: "4rem",
    fontWeight: "bold",
    color: "white",
    fontFamily: "Montserrat, sans-serif",
  },
  wrapper: {
    width: "100%",
    minHeight: "100vh",
    backgroundImage: `url(${background})`, // Utilisation correcte de l'import
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    flexDirection: "column",
    zIndex: 1,
  },
};