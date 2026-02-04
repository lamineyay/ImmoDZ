import React from "react";
import { motion } from "framer-motion";
import ServiceCard from "./ServiceCard";
import SectionWrapper from "./SectionWrapper";
import iconeVente from "../assets/Icone-vente.png";
import iconeAchat from "../assets/Icone-achat.png";
import iconeLocation from "../assets/Icone-location.png";
import iconeEstimation from "../assets/Icone-estimation.png";

const ServicesSection = () => {
    const services = [
        { icon: <img src={iconeVente} style={{ width: "40px" }} />, title: "Vendez votre bien en toute simplicité", description: "Mettez en avant votre propriété et trouvez rapidement des acheteurs sérieux. Profitez d’une visibilité optimale et d’un accompagnement tout au long du processus de vente.",titleStyle: { fontSize: "18px", fontWeight: "bold", textAlign: "center", minHeight: "50px" },
        descriptionStyle: { fontSize: "14px", lineHeight: "1.6", textAlign: "center", minHeight: "80px" } },
        { icon: <img src={iconeAchat} style={{ width: "40px" }} />, title: "Trouvez la propriété de vos rêves", description: "Découvrez une large sélection de biens immobiliers à vendre. Trouvez la maison, l’appartement ou le terrain parfait selon vos critères et réalisez votre projet d’achat en toute sérénité.",titleStyle: { fontSize: "18px", fontWeight: "bold", textAlign: "center", minHeight: "50px" },
        descriptionStyle: { fontSize: "14px", lineHeight: "1.6", textAlign: "center", minHeight: "80px" } },
        { icon: <img src={iconeLocation} style={{ width: "40px" }} />, title: "Louez facilement un bien adapté à vos besoins", description: "Que vous soyez propriétaire ou locataire, trouvez rapidement une offre adaptée. Explorez nos annonces de location et simplifiez vos démarches pour louer en toute confiance.", titleStyle: { fontSize: "18px", fontWeight: "bold", textAlign: "center", minHeight: "50px" },
        descriptionStyle: { fontSize: "14px", lineHeight: "1.6", textAlign: "center", minHeight: "80px", paddingBottom: "22px" } },
        { icon: <img src={iconeEstimation} style={{ width: "40px" }} />, title: "Obtenez une estimation fiable de votre bien", description: "Grâce à notre outil d’évaluation, estimez rapidement la valeur de votre maison ou appartement. Obtenez un prix juste basé sur le marché actuel.",titleStyle: { fontSize: "18px", fontWeight: "bold", textAlign: "center", minHeight: "50px" },
        descriptionStyle: { fontSize: "14px", lineHeight: "1.6", textAlign: "center", minHeight: "80px", paddingBottom: "45px" } },
    ];

    return (
        <SectionWrapper id="services">
            <motion.section 
                className="text-center py-4 bg-dark text-white"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
            >
                <motion.h4 
                    className="fw-semibold pb-4"
                    style={{ fontFamily: "Montserrat, sans-serif", fontSize: "20px" }}
                    variants={{ hidden: { opacity: 0, y: -50 }, visible: { opacity: 1, y: 0 } }}
                    transition={{ duration: 0.6 }}
                >
                    Des services pensés pour vous
                </motion.h4>

                <motion.p 
                    className="fw-light pb-4"
                    style={{ fontSize: "12px" }}
                    variants={{ hidden: { opacity: 0, y: -50 }, visible: { opacity: 1, y: 0 } }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                >
                    Nous vous accompagnons à chaque étape de votre projet immobilier, avec des services adaptés à vos besoins.
                </motion.p>

                <div className="container">
                    <div className="row g-4 align-items-stretch">
                        {services.map((service, index) => (
                            <ServiceCard key={index} {...service} index={index} />
                        ))}
                    </div>

                    <motion.a 
                        className="btn btn-warning mt-5"
                        href="#contact"
                        variants={{ hidden: { opacity: 0, y: 50 }, visible: { opacity: 1, y: 0 } }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                    >
                        Contactez-nous pour en savoir plus
                    </motion.a>
                </div>
            </motion.section>
        </SectionWrapper>
    );
};

export default ServicesSection;