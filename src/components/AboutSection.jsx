import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import SectionWrapper from "./SectionWrapper";
import aboutImage from "../assets/Img-a-propos.jpg";

const AboutSection = () => {
  const ref = useRef(null); // Référence pour la section
  const isInView = useInView(ref, { once: true, amount: 0.2 }); // Déclenche l'animation dès que 20% de la section est visible

  return (
    <SectionWrapper id="about">
      <div ref={ref} className="row align-items-center py-4">
        {/* Colonne de gauche : Image */}
        <motion.div
          className="col-md-6 text-center"
          initial={{ opacity: 0, x: -100 }} // Commence hors de l'écran à gauche
          animate={isInView ? { opacity: 1, x: 0 } : {}} // Anime uniquement si visible
          transition={{ duration: 0.8, ease: "easeOut" }} // Transition fluide et rapide
        >
          <img
            src={aboutImage}
            alt="À propos de nous"
            className="img-fluid"
            style={{ width: "350px" }}
          />
        </motion.div>

        {/* Colonne de droite : Texte */}
        <motion.div
          className="col-md-6"
          initial={{ opacity: 0, x: 100 }} // Commence hors de l'écran à droite
          animate={isInView ? { opacity: 1, x: 0 } : {}} // Anime uniquement si visible
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }} // Légère différence de délai
        >
          <h4
            className="fw-semibold pb-4"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Qui sommes-nous ?
          </h4>
          <p className="fw-light pb-4" style={{ fontSize: "14px" }}>
            Nous facilitons la recherche et la mise en relation entre acheteurs
            et vendeurs en offrant une plateforme intuitive, sécurisée et
            efficace. Grâce à des annonces vérifiées et détaillées, ainsi qu’un
            accompagnement personnalisé, nous vous aidons à concrétiser vos
            projets immobiliers en toute sérénité.
          </p>
          <a href="/about" className="btn btn-warning btn-sm">
            En savoir plus
          </a>
        </motion.div>
      </div>
    </SectionWrapper>
  );
};

export default AboutSection;