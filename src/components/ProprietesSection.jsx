import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { useNavigate } from "react-router-dom";
import SectionWrapper from "./SectionWrapper";
import ImgSec2 from "../assets/Img-Sec2.png";

export default function ProprietesSection() {
  const ref = useRef(null); // Référence pour la section
  const isInView = useInView(ref, { once: true }); // Détecte si la section est visible
  const navigate = useNavigate();

  return (
    <SectionWrapper id="Maisons">
      <div ref={ref} className="row align-items-center py-3">
        {/* Colonne Gauche */}
        <motion.div
          className="col-md-6 px-5"
          initial={{ opacity: 0, x: -100 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}} // Anime uniquement si visible
          transition={{ duration: 1}}
        >
          <h4
            className="fw-semibold pb-4"
            style={{ fontFamily: "Montserrat, sans-serif" }}
          >
            Trouvez votre propriété idéale
          </h4>
          <p className="fw-light pb-4" style={{ fontSize: "14px" }}>
            À la recherche de votre futur chez-vous ? Découvrez une sélection
            exclusive d’appartements modernes, de villas élégantes et bien plus
            encore. Trouvez la propriété qui vous correspond et faites le
            premier pas vers votre nouvelle vie !
          </p>
          <button className="btn btn-warning btn-sm" onClick={() => navigate("/proprietes")}>
            Explorer les propriétés
          </button>
        </motion.div>

        {/* Colonne Droite */}
        <motion.div
          className="col-md-6"
          initial={{ opacity: 0, x: 100 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}} // Anime uniquement si visible
          transition={{ duration: 1 }}
        >
          <div className="d-flex flex-wrap justify-content-center gap-3">
            <img
              src={ImgSec2}
              className="img-fluid"
              alt="Maison 1"
              style={{ width: "250px", height: "300px" }}
            />
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}