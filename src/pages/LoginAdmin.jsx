import React, { useState } from 'react';

export default function LoginAdmin() {
  const ADMIN_EMAIL = "admin@immodz.com";
  const ADMIN_PASSWORD = "admin123";
  const [adminEmail, setAdminEmail] = useState("");
  const [adminPassword, setAdminPassword] = useState("");
  const [loginError, setLoginError] = useState("");

  const handleAdminLogin = (e) => {
    e.preventDefault();
    if (adminEmail === ADMIN_EMAIL && adminPassword === ADMIN_PASSWORD) {
      localStorage.setItem("isAdmin", "true");
      setLoginError("");
      window.location.href = "/dashboardAdmin";
    } else {
      setLoginError("Identifiants admin invalides");
    }
  };

  return (
    <div style={{ backgroundColor: '#121826', minHeight: '100vh', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <form onSubmit={handleAdminLogin} style={{ background: '#181C23', padding: 32, borderRadius: 12, minWidth: 320, boxShadow: '0 2px 12px #0008' }}>
        <h3 className="mb-4">Connexion Admin</h3>
        <div className="mb-3">
          <label className="form-label">Email</label>
          <input type="email" className="form-control" value={adminEmail} onChange={e => setAdminEmail(e.target.value)} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Mot de passe</label>
          <input type="password" className="form-control" value={adminPassword} onChange={e => setAdminPassword(e.target.value)} required />
        </div>
        {loginError && <div className="text-danger mb-3">{loginError}</div>}
        <button type="submit" className="btn btn-warning w-100">Se connecter</button>
      </form>
    </div>
  );
}
