import React from "react";
import { motion } from "framer-motion";

const ServiceCard = ({ icon, title, description, titleStyle, descriptionStyle, index }) => {
    return (
        <motion.div 
            className="col-md-6 col-lg-3 d-flex"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
            whileHover={{ scale: 1.05 }}
        >
            <div
                className="card text-center p-4 border-0 shadow"
                style={{
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    alignItems: "center",
                    minHeight: "300px",
                    maxHeight: "500px",
                    width: "100%",
                    backgroundColor: "#fff",
                    borderRadius: "8px",
                }}
            >
                <div style={{ marginBottom: "15px" }}>{icon}</div>
                <h4 style={titleStyle}>{title}</h4>
                <p style={descriptionStyle}>{description}</p>
            </div>
        </motion.div>
    );
};

export default ServiceCard;