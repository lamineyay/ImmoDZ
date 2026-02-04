import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import DynamicSidebar from '../components/DynamicSidebar';


export default function Profile() {
  const navigate = useNavigate();
  const { id: paramId } = useParams(); // <-- Ajout pour profil public
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({ total: 0, vendues: 0, loue : 0 ,attente: 0 });
  const [previewUrl, setPreviewUrl] = useState(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [userRating, setUserRating] = useState(0);
  const [averageRating, setAverageRating] = useState(null);
  const [ratingCount, setRatingCount] = useState(0);
  const [ratingSubmitted, setRatingSubmitted] = useState(false);
  const [annonces, setAnnonces] = useState([]);
  const [venteList, setVenteList] = useState([]);
  const [locationList, setLocationList] = useState([]);

const userId = localStorage.getItem('userId') || '';
const profileId = paramId || userId;
const isOwnProfile = userId && profileId === userId;

  useEffect(() => {
    if (!profileId) return;

    // Infos utilisateur
    fetch(`http://localhost:3001/user/${profileId}`)
      .then(res => res.json())
      .then(data => {
        if (data.success) setUser(data.user);
      });

    // Stats propriétés
    fetch(`http://localhost:3001/user/${profileId}/stats`)
      .then(res => res.json())
      .then(data => {
        if (data.success) setStats(data.stats);
      });

    // Annonces de l'utilisateur
    fetch(`http://localhost:3001/user/${profileId}/annonces`)
      .then(res => res.json())
      .then(data => {
        if (data.success) setAnnonces(data.annonces);
      });

    // Liste des ventes
    fetch(`http://localhost:3001/user/${profileId}/ventes`)
      .then(res => res.json())
      .then(data => {
        if (data.success) setVenteList(data.ventes);
      });

    // Liste des locations
    fetch(`http://localhost:3001/user/${profileId}/locations`)
      .then(res => res.json())
      .then(data => {
        if (data.success) setLocationList(data.locations);
      });
  }, [profileId]);

  // Charger la note moyenne de l'utilisateur
  useEffect(() => {
    if (!user) return;
    fetch(`http://localhost:3001/user/${user.id || profileId}/ratings`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setAverageRating(data.average);
          setRatingCount(data.count);
        }
      });
  }, [user, profileId]);

  // Gestion de l'upload d'image de profil
  const handleImageChange = async (e) => {
    const file = e.target.files[0];
    if (file) {
      setPreviewUrl(URL.createObjectURL(file));
      // Upload immédiat
      const formData = new FormData();
      formData.append('profileImage', file);
      const response = await fetch(`http://localhost:3001/user/${userId}/upload-profile-image`, {
        method: 'POST',
        body: formData
      });
      const data = await response.json();
      if (data.success) {
        // Libère l'ancienne URL de prévisualisation si elle existe
        if (previewUrl) {
          URL.revokeObjectURL(previewUrl);
        }
        setUser({ ...user, photo: data.photo });
        setPreviewUrl(null);
        alert('Photo de profil mise à jour !');
      } else {
        alert('Erreur lors de l\'upload de la photo.');
      }
    }
  };

  // Pour soumettre une note
  const handleRating = async (rating) => {
    if (profileId === userId) {
      alert("Vous ne pouvez pas vous noter vous-même.");
      return;
    }
    setUserRating(rating);
    await fetch(`http://localhost:3001/user/${profileId}/rate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ userId: userId, rating })
    });
    setRatingSubmitted(true);
    // Recharger la moyenne
    fetch(`http://localhost:3001/user/${profileId}/ratings`)
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setAverageRating(data.average);
          setRatingCount(data.count);
        }
      });
  };

  return (
    <div style={{ backgroundColor: '#121826', minHeight: '100vh', color: '#fff' }}>
      <DynamicSidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(o => !o)} />
      {/* Carte utilisateur */}
      <div className="container py-5 pt-5" style={{ marginLeft:  '100px', transition: 'margin-left 0.3s ease' }}>
        <div className="card shadow-sm mb-4" style={{ backgroundColor: '#181C23', color: '#fff', border: '1.5px solid #fff' }}>
          <div className="card-body mt-2">
            <div className="d-flex align-items-center">
              <div className="flex-shrink-0 position-relative">
                {user && user.photo ? (
                  <img
                    src={previewUrl || `http://localhost:3001/${user.photo}`}
                    alt="Photo de profil"
                    className="rounded-circle"
                    style={{ width: '150px', height: '150px', objectFit: 'cover' }}
                  />
                ) : (
                  <div
                    className="rounded-circle bg-warning d-flex align-items-center justify-content-center"
                    style={{ width: '150px', height: '150px', fontSize: '4rem', color: '#fff', fontWeight: 'bold', objectFit: 'cover', userSelect: 'none', border: '2px solid #F4B400' }}
                  >
                    {user && user.prenom ? user.prenom.charAt(0).toUpperCase() : '?'}
                  </div>
                )}
                {/* Upload image seulement pour son propre profil */}
                {isOwnProfile && (
                  <input
                    type="file"
                    accept="image/*"
                    style={{ position: 'absolute', left: 0, top: 0, width: '100%', height: '100%', opacity: 0, cursor: 'pointer' }}
                    title="Changer la photo de profil"
                    onChange={handleImageChange}
                  />
                )}
              </div>
              <div className="flex-grow-1 ms-4">
                     
                <h2 className="mb-3">{user ? `${user.nom} ${user.prenom}` : "..."}</h2>
                                  {user?.num_tel && (
                    <p style={{ fontSize: 16, marginBottom: 8 }}>
                      <i className="bi bi-telephone me-2"></i>
                      {user.num_tel}
                    </p>
                  )}
                {/* Système de notation */}
                <div className="mb-2">
                  <span style={{ fontWeight: 500, marginRight: 8 }}>Note&nbsp;:</span>
                  {ratingCount > 0 && averageRating !== null && !isNaN(Number(averageRating)) ? (
                    <>
                      <span style={{ color: '#FFD700', fontWeight: 700, fontSize: 22 }}>
                        {Number(averageRating).toFixed(1)} / 5
                      </span>
                      <span style={{ color: '#aaa', marginLeft: 8 }}>({ratingCount} avis)</span>
                    </>
                  ) : (
                    <span style={{ color: '#FFD700' }}>Pas encore de note</span>
                  )}
                </div>
                {/* Notation par les visiteurs (si pas déjà noté) */}
                {!isOwnProfile && !ratingSubmitted && (
                  <div className="mb-3">
                    {[1,2,3,4,5].map(star => (
                      <span
                        key={star}
                        style={{
                          cursor: 'pointer',
                          color: userRating >= star ? '#FFD700' : '#888',
                          fontSize: 28,
                          marginRight: 2
                        }}
                        onClick={() => handleRating(star)}
                        onMouseEnter={() => setUserRating(star)}
                        onMouseLeave={() => setUserRating(0)}
                      >★</span>
                    ))}
                  </div>
                )}
                {!isOwnProfile && ratingSubmitted && (
                  <div className="mb-3 text-success">Merci pour votre note !</div>
                )}
                {/* Boutons Mes propriétés, Ajouter une propriété : seulement pour son propre profil */}
                {isOwnProfile && (
                  <div className="mt-3">
                    <button className="btn btn-primary" onClick={() => window.location.href ='/mes-proprietes'}>
                      <i className="bi bi-house-door me-2"></i>
                      Mes propriétés
                      {stats.total > 0 && (
                        <span className="badge bg-light text-dark ms-2">{stats.total}</span>
                      )}
                    </button>
                    <button className="btn btn-outline-primary" onClick={() => navigate('/ajouter-propriete')}>
                      <i className="bi bi-plus-circle me-2"></i>
                      Ajouter une propriété
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
        {/* Stats utilisateur */}
        <div className="card shadow-sm mb-4 pb-3" style={{ backgroundColor: '#181C23', color: '#fff', border: '1.5px solid #fff' }}>
          <div className="card-body">
            <h5 className="card-title mb-4" style={{ color: '#fff' }}>Statistiques</h5>
            <div className="row text-center">
              <div className="col">
                <h2 className="mb-0" style={{ fontSize: '2.5rem', color: '#fff' }}>{stats.total}</h2>
                <p className="mb-0" style={{ color: '#fff' }}>Propriétés totales</p>
              </div>
              <div className="col">
                <h2 className="mb-0" style={{ fontSize: '2.5rem', color: '#fff' }}>{stats.vendues}</h2>
                <p className="mb-0" style={{ color: '#fff' }}>Propriétés vendues</p>
              </div>
              <div className="col">
                <h2 className="mb-0" style={{ fontSize: '2.5rem', color: '#fff' }}>{stats.loue}</h2>
                <p className="mb-0" style={{ color: '#fff' }}>Propriétés louée </p>
              </div>
              <div className="col">
                <h2 className="mb-0" style={{ fontSize: '2.5rem', color: '#fff' }}>{stats.attente}</h2>
                <p className="mb-0" style={{ color: '#fff' }}>En attente</p>
              </div>
            </div>
          </div>
        </div>
        {/* Mes propriétés - tableau */}
        <div className="card shadow-sm" style={{ backgroundColor: '#181C23', color: '#fff', border: '1.5px solid #fff' }}>
          <div className="card-body">
            <h5 className="card-title mb-4" style={{ color: '#fff' }}>Mes propriétés</h5>
            {stats.total > 0 ? (
              <table className="table table-striped" style={{ color: '#181C23' }}>
                <thead>
                  <tr style={{ color: '#181C23' }}>
                    <th scope="col">Titre</th>
                    <th scope="col">Statut</th>
                    <th scope="col" className="text-center">Prix</th>
                    <th scope="col" className="text-center">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {annonces.map((annonce) => {
                    // LOGIQUE BADGE ROBUSTE
                    const isVendu = Array.isArray(venteList) && venteList.some(v => String(v.ID_annonce) === String(annonce.ID_annonce));
                    const isLoue = !isVendu && Array.isArray(locationList) && locationList.some(l => String(l.ID_annonce) === String(annonce.ID_annonce));
                    let badge, badgeClass;
                    if (isVendu) {
                      badge = 'Vendu';
                      badgeClass = 'bg-success';
                    } else if (isLoue) {
                      badge = 'Loué';
                      badgeClass = 'bg-info text-dark';
                    } else {
                      badge = 'En attente';
                      badgeClass = 'bg-warning text-dark';
                    }
                    return (
                      <tr key={annonce.ID_annonce}>
                        <td>{annonce.titre}</td>
                        <td>
                          <span className={`badge ${badgeClass}`}>{badge}</span>
                        </td>
                        <td className="text-center">{annonce.prix ? annonce.prix.toLocaleString() + ' DA' : '-'}</td>
                        <td className="text-center">
                          <button
                            className="btn btn-outline-primary btn-sm"
                            onClick={() => {
                              // Redirige vers la page MesProperties avec l'ID de la propriété dans l'URL (query param)
                              navigate(`/mes-properties?open=${annonce.ID_annonce}`);
                            }}
                          >
                            Voir
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            ) : (
              <p className="text-center py-4" style={{ color: '#fff' }}>
                Aucune propriété trouvée. Commencez par en ajouter une !
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}