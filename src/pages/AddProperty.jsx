import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import UserAvatar from '../components/UserAvatar';
import DynamicSidebar from '../components/DynamicSidebar';

function AddProperty() {
  const navigate = useNavigate();
  const [transactionType, setTransactionType] = useState('vente');
  const [propertyType, setPropertyType] = useState('villa');
  const [locationPeriod, setLocationPeriod] = useState('nuit');
  const [images, setImages] = useState([]);

  // Ajoute les names pour chaque input pour la récupération facile
  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();

    formData.append('type', propertyType);
    formData.append('superficie', e.target.superficie.value);
    formData.append('rue', e.target.rue.value);
    formData.append('ville', e.target.ville.value);
    formData.append('code_postal', e.target.code_postal.value);
    formData.append('Wilaya', e.target.wilaya.value);
    formData.append('prix', e.target.price.value);
    formData.append('description', e.target.description.value);
    formData.append('titre', e.target.title.value);
    formData.append('type_annonce', transactionType);
    formData.append('date_pub', new Date().toISOString().slice(0, 10));
    formData.append('id_utilisateur', localStorage.getItem('userId'));

    // Ajoutez les images
    images.forEach((image) => {
      formData.append('images', image);
    });

    const response = await fetch('http://localhost:3001/add-property-annonce', {
      method: 'POST',
      body: formData,
    });

    const data = await response.json();
    if (data.success) {
      alert('Propriété ajoutée avec succès !');
      navigate('/properties');
    } else {
      alert(data.message || 'Erreur lors de l’ajout de la propriété.');
    }
  };

  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleImageChange = (e) => {
    const selectedImages = Array.from(e.target.files);
    const totalImages = images.length + selectedImages.length;

    if (totalImages > 3) {
      alert("Vous pouvez ajouter jusqu'à 3 images seulement.");
      return;
    }

    setImages((prevImages) => [...prevImages, ...selectedImages]);
  };

  const handleRemoveImage = (index) => {
    setImages((prevImages) => prevImages.filter((_, idx) => idx !== index));
  };

  // Styles pour les inputs et labels du formulaire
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

  return (
    <div>
    <DynamicSidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(o => !o)} />
    <div style={{ backgroundColor: '#121826', minHeight: '100vh', color: 'white' }}>
      {/* Avatar utilisateur en haut à droite */}
      <div style={{ position: 'absolute', top: 24, right: 32, zIndex: 20 }}>
        <UserAvatar size={56} />
      </div>
      <div className="container pt-5 pb-5">
        <h2 className='mb-5 mt-5'>Ajouter une propriété</h2>
        <div className="card" style={{ backgroundColor: '#181C23', color: '#fff', border: '1.5px solid #fff' }}>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="title" className="form-label" style={labelStyle}>Titre</label>
                <input type="text" className="form-control" id="title" name="title" required style={inputStyle} />
              </div>

              {/* Type de transaction */}
              <div className="mb-3">
                <label className="form-label me-3" style={labelStyle}>Type de transaction :</label>
                <div className="form-check form-check-inline">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="transactionType"
                    id="vente"
                    value="vente"
                    checked={transactionType === 'vente'}
                    onChange={() => setTransactionType('vente')}
                    style={inputStyle}
                  />
                  <label className="form-check-label" htmlFor="vente" style={labelStyle}>Vente</label>
                </div>
                <div className="form-check form-check-inline">
                  <input
                    className="form-check-input"
                    type="radio"
                    name="transactionType"
                    id="location"
                    value="location"
                    checked={transactionType === 'location'}
                    onChange={() => setTransactionType('location')}
                    style={inputStyle}
                  />
                  <label className="form-check-label" htmlFor="location" style={labelStyle}>Location</label>
                </div>
              </div>

              {/* Période de location */}
              {transactionType === 'location' && (
                <div className="mb-3">
                  <label htmlFor="locationPeriod" className="form-label" style={labelStyle}>Période de location</label>
                  <select
                    className="form-select"
                    id="locationPeriod"
                    value={locationPeriod}
                    onChange={e => setLocationPeriod(e.target.value)}
                    style={inputStyle}
                  >
                    <option value="nuit">Par nuit</option>
                    <option value="semaine">Par semaine</option>
                    <option value="mois">Par mois</option>
                    <option value="annee">Par année</option>
                  </select>
                </div>
              )}

              {/* Type de bien */}
              <div className="mb-3">
                <label htmlFor="propertyType" className="form-label" style={labelStyle}>Type de bien</label>
                <select
                  className="form-select"
                  id="propertyType"
                  name="propertyType"
                  value={propertyType}
                  onChange={e => setPropertyType(e.target.value)}
                  style={inputStyle}
                >
                  <option value="villa">Villa</option>
                  <option value="appartement">Appartement</option>
                  <option value="maison">Maison</option>
                  <option value="studio">Studio</option>
                  <option value="garage">Garage</option>
                </select>
              </div>

              {/* Superficie */}
              <div className="mb-3">
                <label htmlFor="superficie" className="form-label" style={labelStyle}>Superficie (m²)</label>
                <input type="number" className="form-control" id="superficie" name="superficie" required style={inputStyle} />
              </div>

              {/* Wilaya */}
              <div className="mb-3">
                <label htmlFor="wilaya" className="form-label" style={labelStyle}>Wilaya</label>
                <input type="text" className="form-control" id="wilaya" name="wilaya" required style={inputStyle} />
              </div>

              {/* Rue */}
              <div className="mb-3">
                <label htmlFor="rue" className="form-label" style={labelStyle}>Rue</label>
                <input type="text" className="form-control" id="rue" name="rue" required style={inputStyle} />
              </div>

              {/* Ville */}
              <div className="mb-3">
                <label htmlFor="ville" className="form-label" style={labelStyle}>Ville</label>
                <input type="text" className="form-control" id="ville" name="ville" required style={inputStyle} />
              </div>

              {/* Code postal */}
              <div className="mb-3">
                <label htmlFor="code_postal" className="form-label" style={labelStyle}>Code postal</label>
                <input type="text" className="form-control" id="code_postal" name="code_postal" required style={inputStyle} />
              </div>

              {/* Description */}
              <div className="mb-3">
                <label htmlFor="description" className="form-label" style={labelStyle}>Description</label>
                <textarea className="form-control" id="description" name="description" rows="3" required style={inputStyle}></textarea>
              </div>

              {/* Prix */}
              <div className="mb-3">
                <label htmlFor="price" className="form-label" style={labelStyle}>Prix</label>
                <input
                  type="number"
                  className="form-control"
                  id="price"
                  name="price"
                  required
                  style={inputStyle}
                  placeholder={
                    transactionType === 'location'
                      ? `Prix ${locationPeriod === 'nuit'
                          ? 'par nuit'
                          : locationPeriod === 'semaine'
                          ? 'par semaine'
                          : locationPeriod === 'mois'
                          ? 'par mois'
                          : 'par année'
                        }`
                      : 'Prix'
                  }
                />
              </div>

              {/* Upload d'images */}
              <div className="mb-3">
                <label htmlFor="images" className="form-label" style={labelStyle}>Images de la propriété</label>
                <input
                  type="file"
                  className="form-control"
                  id="images"
                  name="images"
                  multiple
                  accept="image/*"
                  onChange={handleImageChange}
                  style={inputStyle}
                />
                {images.length > 0 && (
                  <div style={{ marginTop: 8 }}>
                    {images.map((img, idx) => (
                      <div key={idx} style={{ marginBottom: 8 }}>
                        <span style={{ fontSize: 13, color: '#888' }}>{img.name}</span>
                        <button
                          type="button"
                          className="btn btn-danger btn-sm ms-2"
                          onClick={() => handleRemoveImage(idx)}
                        >
                          Supprimer
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <button type="submit" className="btn btn-primary">Ajouter</button>
              <button
                type="button"
                className="btn btn-secondary ms-2"
                onClick={() => navigate('/properties')}
              >
                Annuler
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}

export default AddProperty;