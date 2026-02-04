import React from 'react';
import { useState } from 'react';
import DynamicSidebar from '../components/DynamicSidebar';


function Settings() {
const [sidebarOpen, setSidebarOpen] = useState(false);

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
    <div style={{ backgroundColor: '#121826', minHeight: '100vh', color: 'white' }}>
      
      <DynamicSidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(o => !o)} />
      <div className="container pt-5 pb-5 ">
        <h2 className='mb-4 mt-5'>Paramètres</h2>
        <div className="card" style={{ backgroundColor: '#181C23', color: '#fff', border: '1.5px solid #fff' }}>
          <div className="card-body">
            <form>
              <h5 className="mb-4" style={labelStyle}>Préférences de notification</h5>
              <div className="mb-3 form-check">
                <input type="checkbox" className="form-check-input" id="emailNotif" style={inputStyle} />
                <label className="form-check-label" htmlFor="emailNotif" style={labelStyle}>
                  Recevoir des notifications par email
                </label>
              </div>
              <div className="mb-3 form-check">
                <input type="checkbox" className="form-check-input" id="smsNotif" style={inputStyle} />
                <label className="form-check-label" htmlFor="smsNotif" style={labelStyle}>
                  Recevoir des notifications par SMS
                </label>
              </div>
              <h5 className="mb-4 mt-5" style={labelStyle}>Sécurité</h5>
              <div className="mb-3">
                <label htmlFor="currentPassword" className="form-label" style={labelStyle}>Mot de passe actuel</label>
                <input type="password" className="form-control" id="currentPassword" style={inputStyle} />
              </div>
              <div className="mb-3">
                <label htmlFor="newPassword" className="form-label" style={labelStyle}>Nouveau mot de passe</label>
                <input type="password" className="form-control" id="newPassword" style={inputStyle} />
              </div>
              <div className="mb-3">
                <label htmlFor="confirmPassword" className="form-label" style={labelStyle}>Confirmer le mot de passe</label>
                <input type="password" className="form-control" id="confirmPassword" style={inputStyle} />
              </div>
              <button type="submit" className="btn btn-primary">Enregistrer les modifications</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Settings;