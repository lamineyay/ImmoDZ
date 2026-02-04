import React, { useEffect, useState } from 'react';
// Ajout pour l'avatar utilisateur
import { Avatar } from '@mantine/core';
import DynamicSidebar from '../components/DynamicSidebar';

function Dashboard() {
  const [stats, setStats] = useState({ total: 0, vendues: 0, loue : 0 ,attente: 0 });
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [activities, setActivities] = useState([]);
  // Avatar utilisateur (photo ou initiales)
  
    

  useEffect(() => {
    const userId = localStorage.getItem('userId');
    if (!userId) return;
    fetch(`http://localhost:3001/user/${userId}/stats`)
      .then(res => res.json())
      .then(data => {
        if (data.success) setStats(data.stats);
      });
  }, []);

  useEffect(() => {
    const userId = localStorage.getItem('userId');
    if (!userId) return;
    fetch(`http://localhost:3001/user/${userId}/recents`)
      .then(res => res.json())
      .then(data => {
        if (data.success) setActivities(data.activities);
      });
  }, []);

  // Styles pour les inputs et labels du formulaire (pour usage dans des formulaires du dashboard)
 

  return (
    <div style={{ backgroundColor: '#121826', minHeight: '100vh', color: 'white' }}>
     <DynamicSidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(o => !o)} />
    <div className="container">
      {/* Avatar utilisateur en haut à droite */}
      

      <div className="row pt-5" style={{marginLeft: '70px'}} >
        <div className="col-11">
          <h1 className="mb-4 mt-5 mb-5">Tableau de bord</h1>
          <div className="card mb-4" style={{ backgroundColor: '#181C23', color: '#fff', border: '1.5px solid #fff' }}>
            <div className="card-body">
              <h5 className="card-title">Vue d'ensemble</h5>
              <div className="row mt-4">
                <div className="col-md-3">
                  <div className="card bg-primary text-white" style={{ backgroundColor: '#1a237e', border: '1.5px solid #fff' }}>
                    <div className="card-body">
                      <h6 className="card-title">Propriétés totales</h6>
                      <h2 className="card-text">{stats.total}</h2>
                    </div>
                  </div>
                </div>
                <div className="col-md-3">
                  <div className="card bg-success text-white" style={{ backgroundColor: '#14e911', border: '1.5px solid #fff' }}>
                    <div className="card-body">
                      <h6 className="card-title">Propriétés vendues</h6>
                      <h2 className="card-text">{stats.vendues}</h2>
                    </div>
                  </div>
                </div>
                <div className="col-md-3">
                  <div className="card bg-success text-white" style={{ backgroundColor: '#1b5e20', border: '1.5px solid #fff' }}>
                    <div className="card-body">
                      <h6 className="card-title">Propriétés louées</h6>
                      <h2 className="card-text">{stats.loue}</h2>
                    </div>
                  </div>
                </div>
                <div className="col-md-3">
                  <div className="card bg-info text-white" style={{ backgroundColor: '#01579b', border: '1.5px solid #fff' }}>
                    <div className="card-body">
                      <h6 className="card-title">Propriétés en attente</h6>
                      <h2 className="card-text">{stats.attente}</h2>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-5">
                <h5>Activités récentes</h5>
                <div className="list-group mt-3">
                  {activities.length === 0 && (
                    <div className="list-group-item" style={{ backgroundColor: '#181C23', color: '#fff', border: '1.5px solid #fff' }}>
                      Aucune activité récente.
                    </div>
                  )}
                  {activities.map((act, idx) => (
                    <div key={idx} className="list-group-item" style={{ backgroundColor: '#181C23', color: '#fff', border: '1.5px solid #fff' }}>
                      <div className="d-flex w-100 justify-content-between">
                        <h6 className="mb-1">
                          {act.type === 'ajout' && 'Nouvelle propriété ajoutée'}
                          {act.type === 'vente' && 'Propriété vendue'}
                          {act.type === 'location' && 'Propriété louée'}
                        </h6>
                        <small>{new Date(act.date).toLocaleDateString()}</small>
                      </div>
                      <p className="mb-1">{act.titre}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
  );
}

export default Dashboard;
// Pour appliquer ces styles, ajoutez style={inputStyle} sur les <input>, <select>, <textarea> et style={labelStyle} sur les <label> dans tous les formulaires du dashboard.