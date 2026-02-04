import React from "react";

export default function PropertyCard({ image, title, description, price, status, descriptionStyle }) {
  const getBadgeColor = () => {
    switch (status) {
      case "Disponible":
        return "success";
      case "Venu":
        return "danger";
      case "En attente":
        return "warning";
      default:
        return "secondary";
    } 
  };

  return (
    <div className="card shadow-sm position-relative" style={{ minHeight: "400px", // Hauteur minimale
      maxHeight: "400px", // Hauteur maximale pour uniformité
      display: "flex",
      flexDirection: "column",}}>
      {/* Badge statut */}
      <span className={`badge bg-${getBadgeColor()} position-absolute top-0 end-0 m-2`}>
        {status}
      </span>

      <img src={image} className="card-img-top" alt={title} style={{ height: "150px", objectFit: "cover" }} />

      <div className="card-body text-center" style={{
          flex: "1", // Permet au contenu de s'étendre uniformément
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between", // Espace entre les sections
        }}>
        <h5 className="card-title">{title}</h5>
        <p className="card-text" style={{ fontSize: "14px", descriptionStyle }}>{description}</p>
        <p className="fw-bold">{price} DZD</p>

        <div className="d-flex justify-content-center gap-2">
          <button className="btn btn-outline-primary btn-sm">Voir</button>
          <button className="btn btn-outline-secondary btn-sm">Modifier</button>
          <button className="btn btn-outline-danger btn-sm">Supprimer</button>
        </div>
      </div>
    </div>
  );
}