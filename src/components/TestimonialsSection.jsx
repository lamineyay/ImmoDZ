import React from "react";
import { Carousel } from "react-bootstrap";
import { FaUserCircle } from "react-icons/fa";
import SectionWrapper from "./SectionWrapper"; // Icône utilisateur

const testimonials = [
    {
    name: "Jean Dupont",
    company: "Tech Solutions",
    text: (<>Grâce à ImmoDz, j ai trouvé la maison parfaite en un temps record ! Le processus a été fluide,<br/> les annonces étaient détaillées et l équipe toujours disponible pour m'accompagner.<br/> Un service au top que je recommande à 100% !</>),
    },
    {
    name: "Marie Curie",
    company: "InnovateX",
    text: (<>J'ai pu dénicher des opportunités immobilières incroyables grâce à ImmoDz. <br/> Une plateforme bien pensée et une assistance précieuse à chaque étape. Bravo à toute l'équipe !</>),
    },
    {
    name: "Paul Martin",
    company: "Web Vision",
    text: "ImmoDz m'a permis de trouver un local parfait pour mon activité. Un vrai gain de temps et une équipe toujours à l'écoute !",
    },
];

const TestimonialsSection = () => {
    return (
        <SectionWrapper id="testimonials">
        <h4 className="fw-semibold pb-5 pt-4 text-center" style={{ fontFamily: "Montserrat, sans-serif"}}>Ce que nos clients disent de nous</h4>

        {/* Carousel Bootstrap */}
        <Carousel indicators={false} interval={3000}>
            {testimonials.map((testimonial, index) => (
            <Carousel.Item key={index}>
                <div className="text-center">
                <FaUserCircle size={50} className="mb-2" />
                <h5 className="pb-4">{testimonial.name}</h5>
                
                <blockquote className="blockquote fw-light pb-4" style={{fontSize: "14px"}}>
                    <p>"{testimonial.text}"</p>
                </blockquote>
                </div>
            </Carousel.Item>
            ))}
        </Carousel>
        </SectionWrapper>
    );
};

export default TestimonialsSection;