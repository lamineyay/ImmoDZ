import React, { useRef } from "react";
import { Form, Button, Row, Col } from "react-bootstrap";
import { motion, useInView } from "framer-motion";

const ContactForm = () => {
  const ref = useRef(null); // Référence pour le formulaire
  const isInView = useInView(ref, { once: true, amount: 0.3 }); // Déclenche l'animation lorsque 30% du formulaire est visible

  return (
    <div ref={ref} className="text-center">
      {/* Titre avec animation */}
      <motion.h4
        className="fw-semibold pb-3 pt-4 text-center"
        style={{ fontFamily: "Montserrat, sans-serif" }}
        initial={{ opacity: 0, y: -50 }} // Commence invisible et décalé vers le haut
        animate={isInView ? { opacity: 1, y: 0 } : {}} // Anime uniquement si visible
        transition={{ duration: 1, ease: "easeOut" }} // Animation fluide
      >
        Contactez-nous
      </motion.h4>

      {/* Texte avec animation */}
      <motion.p
        className="fw-light pb-4"
        style={{ fontSize: "14px" }}
        initial={{ opacity: 0, y: -50 }} // Commence invisible et décalé vers le haut
        animate={isInView ? { opacity: 1, y: 0 } : {}} // Anime uniquement si visible
        transition={{ duration: 1, ease: "easeOut", delay: 0.2 }} // Légère différence de délai
      >
        Une question ? Un projet ? Écrivez-nous, nous vous répondrons rapidement !
      </motion.p>

      <Form className="mt-4">
        <Row className="mb-3">
          <Col md={6}>
            <Form.Group controlId="nom">
              <Form.Label style={{ textAlign: "left", display: "block", marginBottom: "15px" }}>Nom</Form.Label>
              <Form.Control type="text" placeholder="Entrez votre nom" />
            </Form.Group>
          </Col>
          <Col md={6}>
            <Form.Group controlId="prenom">
              <Form.Label style={{ textAlign: "left", display: "block", marginBottom: "15px" }}>Prénom</Form.Label>
              <Form.Control type="text" placeholder="Entrez votre prénom" />
            </Form.Group>
          </Col>
        </Row>

        <Form.Group controlId="email" className="mb-3">
          <Form.Label style={{ textAlign: "left", display: "block", marginBottom: "15px" }}>Email</Form.Label>
          <Form.Control type="email" placeholder="Entrez votre email" />
        </Form.Group>

        <Form.Group controlId="message" className="mb-3">
          <Form.Label style={{ textAlign: "left", display: "block", marginBottom: "15px" }}>Message</Form.Label>
          <Form.Control as="textarea" rows={4} placeholder="Votre message..." />
        </Form.Group>

        <Button variant="primary" type="submit" className="w-100 mt-3">
          Envoyer
        </Button>
      </Form>
    </div>
  );
};

export default ContactForm;