import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import DynamicSidebar from '../components/DynamicSidebar';
import { DatePicker } from '@mantine/dates';
import '@mantine/dates/styles.css';


function Properties() {
  const navigate = useNavigate();
  const location = useLocation();
  const [properties, setProperties] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [calendarOpen, setCalendarOpen] = useState(null); // ID_annonce ou null
  const [selectedStartDate, setSelectedStartDate] = useState(null);
  const [selectedEndDate, setSelectedEndDate] = useState(null); 
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [modalProperty, setModalProperty] = useState(null);

  useEffect(() => { 
    const userId = localStorage.getItem('userId');
    if (!userId) return;
    fetch(`http://localhost:3001/user/${userId}/annonces`)
      .then(res => res.json())
      .then(data => {
        if (data.success) setProperties(data.annonces);
      });
  }, []);

  // Ouvre la modal si ?open=ID est présent dans l'URL
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const openId = params.get('open');
    if (openId) {
      const prop = properties.find(p => String(p.ID_annonce) === String(openId));
      if (prop) {
        setModalProperty(prop);
        setShowDetailsModal(true);
      }
    }
  }, [location.search, properties]);
  
  return (
    <div style={{ backgroundColor: '#121826', minHeight: '100vh', color: 'white' }}>
      <DynamicSidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(o => !o)} />
      {/* Avatar utilisateur en haut à droite */}
      
      <div className="container pt-5 pb-5" >
        <div className="d-flex justify-content-between align-items-center mb-4 pb-4 pt-5">
          <h2 className='mt-4'>Mes Propriétés</h2>
          <button 
            className="btn btn-primary mt-4"
            onClick={() => navigate('/properties/add')}
          >
            Ajouter une propriété
          </button>
        </div>
        <div className="row row-cols-1 row-cols-md-2 row-cols-lg-3 g-4">
          {properties.map((property) => {
            // Détermination du badge et des actions
            let badge = null;
            let badgeColor = '';
            // Nouvelle logique basée sur les booléens vente/location
            if (property.location === 1) {
              // Si location==1, propriété louée
              const endDate = property.date_fin_location ? new Date(property.date_fin_location) : null;
              badge = `Loué${endDate ? ", jusqu'au " + endDate.toLocaleDateString('fr-FR') : ''}`;
              badgeColor = '#00b894';
            } else if (property.vente === 1) {
              badge = 'Vendu';
              badgeColor = '#e17055';
            } else {
              badge = 'Disponible';
              badgeColor = '#F4B400';
            }
            return (
              <div key={property.ID_annonce} className="col">
                <div className="card h-100" style={{ background: '#181C23', color: 'white', border: '1.5px solid #fff', position: 'relative' }}>
                  {/* Badge en haut de la carte */}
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
                    src={property.lien_image ? `http://localhost:3001${property.lien_image}` : 'https://via.placeholder.com/300x200'} 
                    className="card-img-top" 
                    alt={property.titre}
                    style={{ height: '200px', objectFit: 'cover', borderRadius: 12 }}
                  />
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{property.titre}</h5>
                    <p className="card-text">{property.description}</p>
                    <p className="card-text">
                      <small className="text-muted">
                        {property.ville}, {property.Wilaya}
                      </small>
                    </p>
                    <p className="card-text fw-bold">{property.prix} DA</p>
                    <div className="d-flex gap-2 mt-auto">
                      {/* Boutons contextuels */}
                      {property.type_annonce && property.location !== 1 && (
                        property.type_annonce.toLowerCase().trim() === 'location' ? (
                          <>
                            <button 
                              className="btn btn-outline-success"
                              onClick={() => setCalendarOpen(property.ID_annonce)}
                            >
                              Marquer comme loué
                            </button>
                            {calendarOpen === property.ID_annonce && (
                              <div style={{ position: 'absolute', zIndex: 100, background: '#222', padding: 16, borderRadius: 12, top: 60, left: 0, right: 0, margin: 'auto', width: 320 }}>
                                <div className="mb-2">
                                  <label style={{ color: '#fff', fontWeight: 500 }}>Date de début de location</label>
                                  <DatePicker
                                    value={selectedStartDate}
                                    onChange={setSelectedStartDate}
                                    minDate={new Date()}
                                    locale="fr"
                                    placeholder="Sélectionner la date de début"
                                  />
                                </div>
                                <div className="mb-2">
                                  <label style={{ color: '#fff', fontWeight: 500 }}>Date de fin de location</label>
                                  <DatePicker
                                    value={selectedEndDate}
                                    onChange={setSelectedEndDate}
                                    minDate={selectedStartDate || new Date()}
                                    locale="fr"
                                    placeholder="Sélectionner la date de fin"
                                  />
                                </div>
                                <div className="d-flex justify-content-end mt-2 gap-2">
                                  <button className="btn btn-secondary" onClick={() => { setCalendarOpen(null); setSelectedStartDate(null); setSelectedEndDate(null); }}>Annuler</button>
                                  <button
                                    className="btn btn-success"
                                    disabled={!selectedStartDate || !selectedEndDate}
                                    onClick={async (e) => {
                                      e.preventDefault();
                                      if (!selectedStartDate || !selectedEndDate) return;
                                      let startDateObj = selectedStartDate instanceof Date ? selectedStartDate : new Date(selectedStartDate);
                                      let endDateObj = selectedEndDate instanceof Date ? selectedEndDate : new Date(selectedEndDate);
                                      if (isNaN(startDateObj.getTime()) || isNaN(endDateObj.getTime()) || endDateObj < startDateObj) {
                                        alert("Dates invalides");
                                        return;
                                      }
                                      const startStr = startDateObj.toISOString().slice(0, 10);
                                      const endStr = endDateObj.toISOString().slice(0, 10);
                                      try {
                                        const response = await fetch(`http://localhost:3001/annonce/${property.ID_annonce}/louer`, {
                                          method: 'POST',
                                          headers: { 'Content-Type': 'application/json' },
                                          body: JSON.stringify({ date_debut_location: startStr, date_fin_location: endStr })
                                        });
                                        if (!response.ok) {
                                          throw new Error('Erreur lors de la validation');
                                        }
                                        setCalendarOpen(null);
                                        setSelectedStartDate(null);
                                        setSelectedEndDate(null);
                                        // Rafraîchir la liste depuis le backend pour avoir l'état à jour
                                        const userId = localStorage.getItem('userId');
                                        if (userId) {
                                          fetch(`http://localhost:3001/user/${userId}/annonces`)
                                            .then(res => res.json())
                                            .then(data => {
                                              if (data.success) setProperties(data.annonces);
                                            });
                                        }
                                      } catch {
                                        alert("Erreur lors de la validation de la location.");
                                      }
                                    }}
                                  >Valider</button>
                                </div>
                              </div>
                            )}
                          </>
                        ) : null
                      )}
                      {property.type_annonce && property.vente !== 1 && (
                        property.type_annonce.toLowerCase().trim() === 'vente' ? (
                          <button 
                            className="btn btn-outline-warning"
                            onClick={async () => {
                              await fetch(`http://localhost:3001/annonce/${property.ID_annonce}/vendre`, {
                                method: 'POST',
                                headers: { 'Content-Type': 'application/json' },
                                body: JSON.stringify({
                                  prix: property.prix
                                })
                              });
                              window.location.reload();
                            }}
                          >
                            Marquer comme vendu
                          </button>
                        ) : null
                      )}
                      <button className="btn btn-outline-danger"
                      onClick={async () => {
                          if (window.confirm("Voulez-vous vraiment supprimer cette annonce ?")) {
                            await fetch(`http://localhost:3001/annonce/${property.ID_annonce}`, {
                              method: 'DELETE'
                            });
                            setProperties(prev => prev.filter(p => p.ID_annonce !== property.ID_annonce));
                          }
                        }}
                      >
                        Supprimer
                      </button>
                      <button 
                        className="btn btn-outline-primary"
                        onClick={() => navigate(`/properties/edit/${property.ID_annonce}`)}
                      >
                        Modifier
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {/* Modal détails propriété */}
      {showDetailsModal && modalProperty && (
        <div className="modal show fade" style={{ display: 'block', background: 'rgba(0,0,0,0.5)' }} tabIndex="-1">
          <div className="modal-dialog modal-lg modal-dialog-centered">
            <div className="modal-content" style={{ background: '#181C23', color: '#fff' }}>
              <div className="modal-header">
                <h5 className="modal-title">{modalProperty.titre}</h5>
                <button type="button" className="btn-close" onClick={() => { setShowDetailsModal(false); setModalProperty(null); navigate('/mes-proprietes'); }}></button>
              </div>
              <div className="modal-body">
                <img src={modalProperty.lien_image ? `http://localhost:3001${modalProperty.lien_image}` : 'https://via.placeholder.com/300x200'} alt={modalProperty.titre} style={{ width: '100%', borderRadius: 8, marginBottom: 16 }} />
                <p><strong>Description :</strong> {modalProperty.description}</p>
                <p><strong>Ville :</strong> {modalProperty.ville}, {modalProperty.Wilaya}</p>
                <p><strong>Prix :</strong> {modalProperty.prix} DA</p>
              </div>
              <div className="modal-footer">
                <button className="btn btn-secondary" onClick={() => { setShowDetailsModal(false); setModalProperty(null); navigate('/mes-proprietes'); }}>Fermer</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Properties;