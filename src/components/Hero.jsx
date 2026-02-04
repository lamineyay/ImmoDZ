import { Button, Text, Title } from "@mantine/core";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

export default function Hero() {
  const navigate = useNavigate();

  return (
    <section style={styles.hero} id="hero">
      <div style={styles.overlay}></div>
      <div style={styles.content}>
        {/* Titre avec animation */}
        <motion.div
          initial={{ opacity: 0, y: -50 }} // Commence invisible et décalé vers le haut
          animate={{ opacity: 1, y: 0 }} // Devient visible et revient à sa position
          transition={{ duration: 2, delay: 0.3 }} // Animation fluide avec un léger délai
        >
          <Title
            order={1}
            color="white"
            style={{
              marginBottom: "30px",
              paddingTop: "120px",
              fontFamily: "Montserrat, sans-serif",
            }}
          >
            Trouvez votre maison de rêve
          </Title>
        </motion.div>

        {/* Sous-titre avec animation */}
        <motion.div
          initial={{ opacity: 0, y: -50 }} // Commence invisible et décalé vers le haut
          animate={{ opacity: 1, y: 0 }} // Devient visible et revient à sa position
          transition={{ duration: 2, delay: 0.7 }} // Animation fluide avec un léger délai
        >
          <Text
            size="lg"
            color="white"
            style={{
              paddingBottom: "100px",
              fontFamily: "Montserrat, sans-serif",
            }}
          >
            Des maisons modernes et élégantes adaptées à votre style de vie
          </Text>
        </motion.div>

        {/* Bouton avec animation */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 2, delay: 0.9 }} 
        >
          <button
                type="button"
                className="btn btn-warning text-black btn-sm"
                style={{ fontFamily: "Inter, sans-serif" }}
                onClick={() => navigate("/proprietes")}
              >
                Voir les propriétés
              </button>
        </motion.div>
      </div>
    </section>
  );
}

// Styles
const styles = {
  hero: {
    position: "relative",
    width: "100%",
    height: "80vh", // Ajuste selon le besoin
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    textAlign: "center",
    margingBottom: "100px",
    marginTop : "30px"
  },
  overlay: {
    position: "absolute",
    top: 0,
    left: 0,
    width: "100%",
    height: "100%", 
  },
  content: {
    position: "relative",
    zIndex: 2,
    color: "white",
    maxWidth: "800px",
    paddingTop: "95px",
  },
};