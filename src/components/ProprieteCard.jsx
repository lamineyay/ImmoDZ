import React, { useState } from 'react';
import { Card, Button, Modal, Carousel } from 'react-bootstrap';
import DynamicSidebar from './DynamicSidebar';
import UserAvatar from './UserAvatar';

/**
 * ProprieteCard affiche une carte propriété avec badge de statut robuste :
 * - Si l'ID_annonce est dans venteList → "Vendu"
 * - Sinon si dans locationList → "Loué"
 * - Sinon → "Disponible"
 * 
 * @param {Object} props
 * @param {Object} props.propriete
 * @param {Array} props.venteList - Liste des ventes [{ID_annonce: ...}]
 * @param {Array} props. locationList - Liste des locations [{ID_annonce: ...}]
 */
export default function ProprieteCard({
  propriete,
  showEditButton,
  onEdit,
  onDelete,
  venteList = [],
  locationList = [],
  forceOpenDetails = false,
  onCloseDetails
}) {
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showOffreModal, setShowOffreModal] = useState(false);
  const [showSignalModal, setShowSignalModal] = useState(false);
  const [offreData, setOffreData] = useState({
    message: '',
    offre: propriete.prix
  });
  const [signalMotif, setSignalMotif] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [proprieteDetails, setProprieteDetails] = useState(null);

  const isAdmin = localStorage.getItem('isAdmin') === 'true';
  
  const handleShowDetails = async () => {
    setShowDetailsModal(true);
    try {
      const res = await fetch(`http://localhost:3001/annonce-details/${propriete.ID_annonce}`);
      const data = await res.json();
      if (data.success) {
        setProprieteDetails(data.details); // Vérifiez que `data.details` contient les images
      } else {
        setProprieteDetails(null);
      }
    } catch {
      setProprieteDetails(null);
    }
  };

  

  const isVendu = Array.isArray(venteList) && venteList.some(v => v.ID_annonce === propriete.ID_annonce);
  const isLoue = !isVendu && Array.isArray(locationList) && locationList.some(l => l.ID_annonce === propriete.ID_annonce);
  const endDate = propriete.date_fin_location ? new Date(propriete.date_fin_location) : null;
  let badge, badgeColor;
  if (isVendu) {
    badge = 'Vendu';
    badgeColor = '#e17055';
  } else if (isLoue) {
    badge = `Loué${endDate ? ", jusqu'au " + endDate.toLocaleDateString('fr-FR') : ''}`;
    badgeColor = '#00b894';
  } else {
    badge = 'Disponible';
    badgeColor = '#F4B400';
  }
  // ------------------------------------------------------------------------------

  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

  const inputStyle = {
    backgroundColor: "#181C23",
    color: "#fff",
    border: "1.5px solid #fff",
    borderRadius: 8,
  };
  const labelStyle = {
    color: "#fff",
    fontWeight: 500,
    fontFamily: "Montserrat, sans-serif"
  };

  const handleOffreChange = (e) => {
    const { name, value } = e.target;
    setOffreData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleOffreSubmit = async (e) => {
  e.preventDefault();
  const userId = localStorage.getItem('userId'); // récupère l’utilisateur connecté

  if (!userId) {
    alert("Vous devez être connecté pour faire une offre.");
    return;
  }

  try {
    const res = await fetch('http://localhost:3001/offre', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ID_utilisateur: userId,
        ID_annonce: propriete.ID_annonce,
        message: offreData.message,
        offre: offreData.offre
      })
    });

    const data = await res.json();

    if (data.success) {
      alert("Offre envoyée avec succès !");
      setShowOffreModal(false);
      setOffreData({ message: '', offre: propriete.prix });
    } else {
      alert(data.message || "Une erreur s’est produite.");
    }
  } catch (err) {
    console.error("Erreur envoi offre :", err);
    alert("Impossible d’envoyer l’offre. Veuillez réessayer plus tard.");
  }
};


  const handleSignalSubmit = async (e) => {
    if (e) e.preventDefault();
    await fetch(`http://localhost:3001/signalement`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ proprieteId: propriete.ID_annonce, motif: signalMotif })
    });
    setShowSignalModal(false);
    setSignalMotif("");
    alert('Signalement envoyé !');
  };

  // Mettre à jour le champ offre si la propriété change
  React.useEffect(() => {
    setOffreData(prev => ({ ...prev, offre: propriete.prix }));
  }, [propriete.prix]);

  // Ouvre la modale si forceOpenDetails passe à true
  React.useEffect(() => {
    if (forceOpenDetails) {
      if (!showDetailsModal) {
        handleShowDetails();
      }
    } else if (showDetailsModal) {
      setShowDetailsModal(false);
    }
    // eslint-disable-next-line
  }, [forceOpenDetails]);

  // Ferme la modale et notifie le parent si besoin
  const handleCloseDetailsModal = () => {
    setShowDetailsModal(false);
    if (onCloseDetails) onCloseDetails();
  };
 console.log("hey"+proprieteDetails);
  return (
    <>
      <DynamicSidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(o => !o)} />
      
      <div className="card shadow-sm position-relative" style={{
        width: '85%',
        maxWidth: 370,
        margin: '0 auto 12px auto',
        backgroundColor: "#181C23",
        color: "#fff",
        border: "1.5px solid #fff",
        minHeight: "400px",
        maxHeight: "400px",
        display: "flex",
        flexDirection: "column"
      }}>
        {/* Badge en haut à gauche */}
        <span style={{
          position: 'absolute',
          top: 12,
          left: 12,
          background: badgeColor,
          color: '#181C23',
          fontWeight: 'bold',
          borderRadius: 8,
          padding: '4px 14px',
          fontSize: 15,
          zIndex: 10
        }}>{badge}</span>
        <img
          src={`http://localhost:3001${propriete.lien_image}`}
          className="card-img-top"
          alt={propriete.titre}
          style={{ height: '200px', objectFit: 'cover', borderRadius: 12 }}
        />
        <div className="card-body text-center" style={{
          flex: "1",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between"
        }}>
          <h5 className="card-title">{propriete.titre}</h5>
          <div style={{ fontSize: "15px", marginBottom: 6 }}>
            <span>
              <i className="bi bi-geo-alt me-2"></i>
              {propriete.ville}, {propriete.Wilaya}
            </span>
            <span className="mx-2">|</span>
            <span>
              <strong className={propriete.Type_an && propriete.Type_an.toLowerCase() === "location" ? "text-info" : "text-success"}>
                {propriete.Type_an ? propriete.Type_an.charAt(0).toUpperCase() + propriete.Type_an.slice(1).toLowerCase() : "-"}
              </strong>
            </span>
          </div>
          <strong className="text-warning" style={{ fontSize: 18 }}>
            {propriete.prix?.toLocaleString()} DA
          </strong> 
          <div className="mt-auto d-flex gap-2 px-1">
            <Button 
              variant="outline-warning" 
              onClick={handleShowDetails}
            >
              Voir les détails
            </Button>
            {isLoggedIn && (
              <Button
                variant="warning"
                onClick={() => setShowOffreModal(true)}
              >
                Faire une offre
              </Button>
            )}
            {showEditButton && (
              <Button
                variant="outline-primary"
                onClick={() => onEdit(propriete.id)}
              >
                Modifier
              </Button>
            )}
            {/* Bouton signaler ou supprimer selon admin */}
            {isAdmin ? (
              <Button
                variant="outline-danger"
                size="sm"
                onClick={async () => {
                  if (window.confirm('Supprimer cette propriété ?')) {
                    await fetch('http://localhost:3001/admin/supprimer-annonce', {
                      method: 'POST',
                      headers: { 'Content-Type': 'application/json' },
                      body: JSON.stringify({ id: propriete.ID_annonce })
                    });
                    alert('Propriété supprimée');
                    // Optionnel: rafraîchir la liste côté parent si besoin
                    if (typeof onDelete === 'function') onDelete(propriete.ID_annonce);
                  }
                }}
              >
                Supprimer
              </Button>
            ) : (
              <Button variant="outline-danger" size="sm" onClick={() => setShowSignalModal(true)}>
                Signaler
              </Button>
            )}
          </div>
        </div>
      </div>

      {/* Modal des détails */}
      <Modal show={showDetailsModal} onHide={handleCloseDetailsModal} size="lg" centered>
        <Modal.Header closeButton style={{ backgroundColor: "#181C23", borderBottom: "1.5px solid #fff" }}>
          <Modal.Title style={{ color: "#fff" }}>{propriete.titre}</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ backgroundColor: "#181C23", color: "#fff", paddingRight: 20 }}>
          <Carousel>
            {[proprieteDetails?.lien_image, proprieteDetails?.lien_image2, proprieteDetails?.lien_image3]
              .filter(img => img && typeof img === "string" && img.trim() !== "")
              .map((img, idx) => (
                <Carousel.Item key={idx}>
                  <img
                    className="d-block w-100"
                    src={`http://localhost:3001${img}`}
                    alt={`Image ${idx + 1}`}
                    style={{ height: '400px', objectFit: 'cover' }}
                  />
                </Carousel.Item>
              ))}
          </Carousel>

          <div className="mt-3" style={{ maxHeight: "30vh", overflowY: "auto", paddingRight: 8 }}>
            <h5>Détails complets</h5>
            {/* Publié par déplacé à gauche */}
            <div className="mt-3 text-start" style={{ fontSize: 15 }}>
              Publié par :{' '}
              {proprieteDetails?.utilisateur_nom && proprieteDetails?.utilisateur_prenom && proprieteDetails?.utilisateur_id ? (
                <a
                  href={`/profile/${proprieteDetails.utilisateur_id}`}
                  style={{ color: '#F4B400', textDecoration: 'underline', fontWeight: 500 }}
                >
                  {proprieteDetails.utilisateur_nom} {proprieteDetails.utilisateur_prenom}
                </a>
              ) : (
                <span style={{ color: '#aaa' }}>-</span>
              )}
            </div>
            <ul style={{ listStyle: "none", padding: 0, fontSize: 16 }}>
              <li><strong>Type :</strong> {proprieteDetails?.type || '-'}</li>
              <li><strong>Superficie :</strong> {proprieteDetails?.superficie ? proprieteDetails.superficie + ' m²' : '-'}</li>
              <li><strong>Rue :</strong> {proprieteDetails?.rue || '-'}</li>
              <li><strong>Ville :</strong> {proprieteDetails?.ville || '-'}</li>
              <li><strong>Wilaya :</strong> {proprieteDetails?.Wilaya || '-'}</li>
              <li><strong>Prix :</strong> {proprieteDetails?.prix ? proprieteDetails.prix.toLocaleString() + ' DA' : '-'}</li>
              <li><strong>Description :</strong> {proprieteDetails?.description || '-'}</li>
            </ul>
            {/* Ajout : publié par */}  
            
          </div>
        </Modal.Body>
        <Modal.Footer style={{ backgroundColor: "#181C23", borderTop: "1.5px solid #fff" }}>
          <Button variant="secondary" onClick={handleCloseDetailsModal}>
            Fermer
          </Button>
          {isLoggedIn && (
            <Button variant="warning" onClick={() => {
              setShowDetailsModal(false);
              setShowOffreModal(true);
            }}>
              Faire une offre
            </Button>
          )}
        </Modal.Footer>
      </Modal>

      {/* Modal d'offre */}
      <Modal show={showOffreModal} onHide={() => setShowOffreModal(false)} centered>
        <Modal.Header closeButton style={{ backgroundColor: "#181C23", borderBottom: "1.5px solid #fff" }}>
          <Modal.Title style={{ color: "#fff" }}>Faire une offre</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ backgroundColor: "#181C23", color: "#fff" }}>
          <form onSubmit={handleOffreSubmit}>
            <div className="mb-3">
              <label className="form-label" style={labelStyle}>Offre (DA)</label>
              <input
                type="number"
                className="form-control"
                name="offre"
                value={offreData.offre}
                onChange={handleOffreChange}
                required
                style={inputStyle}
              />
            </div>
            <div className="mb-3">
              <label className="form-label" style={labelStyle}>Message</label>
              <textarea
                className="form-control"
                name="message"
                value={offreData.message}
                onChange={handleOffreChange}
                required
                style={inputStyle}
                rows={3}
              />
            </div>
          </form>
        </Modal.Body>
        <Modal.Footer style={{ backgroundColor: "#181C23", borderTop: "1.5px solid #fff" }}>
          <Button variant="secondary" onClick={() => setShowOffreModal(false)}>
            Annuler
          </Button>
          <Button variant="warning" onClick={handleOffreSubmit}>
            Envoyer l'offre
          </Button>
        </Modal.Footer>
      </Modal>

      {/* Modal signalement */}
      <Modal show={showSignalModal} onHide={() => setShowSignalModal(false)} centered>
        <Modal.Header closeButton style={{ backgroundColor: "#181C23", borderBottom: "1.5px solid #fff" }}>
          <Modal.Title style={{ color: "#fff" }}>Signaler cette propriété</Modal.Title>
        </Modal.Header>
        <Modal.Body style={{ backgroundColor: "#181C23", color: "#fff" }}>
          <form onSubmit={handleSignalSubmit}>
            <div className="mb-3">
              <label className="form-label" style={labelStyle}>Motif du signalement</label>
              <textarea
                className="form-control"
                name="motif"
                value={signalMotif}
                onChange={e => setSignalMotif(e.target.value)}
                required
                style={inputStyle}
                rows={3}
              />
            </div>
          </form>
        </Modal.Body>
        <Modal.Footer style={{ backgroundColor: "#181C23", borderTop: "1.5px solid #fff" }}>
          <Button variant="secondary" onClick={() => setShowSignalModal(false)}>
            Annuler
          </Button>
          <Button variant="danger" onClick={handleSignalSubmit} disabled={!signalMotif}>
            Envoyer le signalement
          </Button>
        </Modal.Footer>
      </Modal>
    </>
    
  );
}