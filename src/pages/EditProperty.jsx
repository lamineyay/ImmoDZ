import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import UserAvatar from '../components/UserAvatar';
import DynamicSidebar from '../components/DynamicSidebar';

function EditProperty() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [property, setProperty] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    // Charger les données de la propriété avec l'id depuis le backend
    if (!id) return;
    fetch(`http://localhost:3001/annonce-details/${id}`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setProperty({
            title: data.details.titre || '',
            description: data.details.description || '',
            price: data.details.prix || 0,
            location: data.details.ville || ''
          });
        } else {
          setProperty({ title: '', description: '', price: 0, location: '' });
        }
      });
  }, [id]);

  // Gestion du formulaire d'édition
  const handleChange = (e) => {
    const { id, value } = e.target;
    setProperty(prev => ({ ...prev, [id]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!property) return;
    // Envoi des modifications au backend
    const response = await fetch(`http://localhost:3001/annonce/${id}/edit`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        titre: property.title,
        description: property.description,
        prix: property.price,
        ville: property.location
      })
    });
    const data = await response.json();
    if (data.success) {
      alert('Propriété modifiée avec succès !');
      navigate('/mes-properties');
    } else {
      alert(data.message || 'Erreur lors de la modification');
    }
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
        <h2 className='mt-5 mb-5'>Modifier la propriété {id}</h2>
        <div className="card" style={{ backgroundColor: '#181C23', color: '#fff', border: '1.5px solid #fff' }}>
          <div className="card-body">
            <form onSubmit={handleSubmit}>
              <div className="mb-3">
                <label htmlFor="title" className="form-label" style={labelStyle}>Titre</label>
                <input 
                  type="text" 
                  className="form-control" 
                  id="title" 
                  value={property?.title || ''} 
                  onChange={handleChange}
                  style={inputStyle}
                />
              </div>
              <div className="mb-3">
                <label htmlFor="description" className="form-label" style={labelStyle}>Description</label>
                <textarea 
                  className="form-control" 
                  id="description" 
                  rows="3"
                  value={property?.description || ''}
                  onChange={handleChange}
                  style={inputStyle}
                ></textarea>
              </div>
              <div className="mb-3">
                <label htmlFor="price" className="form-label" style={labelStyle}>Prix</label>
                <input 
                  type="number" 
                  className="form-control" 
                  id="price" 
                  value={property?.price || 0}
                  onChange={handleChange}
                  style={inputStyle}
                />
              </div>
         
              <button type="submit" className="btn btn-primary">Enregistrer</button>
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

export default EditProperty;