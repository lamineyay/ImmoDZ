import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Button, Table, Badge } from 'react-bootstrap';
import DynamicSidebar from '../components/DynamicSidebar';
import UserAvatar from '../components/UserAvatar';

export default function DashboardAdmin() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [signalements, setSignalements] = useState([]);

  useEffect(() => {
    // Charger uniquement les signalements
    fetch('http://localhost:3001/admin/signalements')
      .then(res => res.json())
      .then(data => setSignalements(data.signalements || []));
  }, []);

  return (
    <div style={{ backgroundColor: '#121826', minHeight: '100vh', color: 'white' }}>
      <DynamicSidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(o => !o)} />
      
      <Container className="pt-5 pb-5">
        <h2 className="mb-4 mt-3 pb-5">Dashboard Admin</h2>
        <h4>Propriétés signalées</h4>
        <Table striped bordered hover variant="dark">
          <thead>
            <tr>
              <th>ID Annonce</th>
              <th>Titre annonce</th>
              <th>Motif</th>
              <th>Utilisateur accusé</th>
              <th>Email de l'accusé</th>
              <th>Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {signalements.length === 0 && (
              <tr><td colSpan={7} className="text-center">Aucune propriété signalée</td></tr>
            )}
            {signalements.map(s => (
              <tr key={s.id}>
                <td>{s.proprieteId}</td>
                <td>{s.annonceTitre}</td>
                <td>{s.motif}</td>
                <td>
                  <a href={`/profile/${s.utilisateurId}`} style={{ color: '#F4B400', textDecoration: 'underline' }}>
                    {s.utilisateur}
                  </a>
                </td>
                <td>{s.utilisateurEmail}</td>
                <td>{new Date(s.date).toLocaleDateString('fr-FR')}</td>
                <td>
                  <Button size="sm" variant="info" onClick={() => {
                    // Redirige vers la page Proprietes avec la modal ouverte sur la propriété signalée
                    window.open(`/proprietes?open=${s.proprieteId}`, '_blank');
                  }}>
                    Voir détails
                  </Button>
                </td>
                <td className="d-flex gap-2">
                  <Button size="sm" variant="danger" onClick={async () => {
                    if(window.confirm('Supprimer cette propriété signalée ?')) {
                      await fetch('http://localhost:3001/admin/supprimer-annonce', {
                        method: 'POST',
                        headers: { 'Content-Type': 'application/json' },
                        body: JSON.stringify({ id: s.proprieteId })
                      });
                      setSignalements(prev => prev.filter(sig => sig.proprieteId !== s.proprieteId));
                    }
                  }}>Supprimer annonce</Button>
                  <Button size="sm" variant="secondary" onClick={async () => {
  if(window.confirm('Bannir cet utilisateur ?')) {
    await fetch(`http://localhost:3001/admin/banir-utilisateur/${s.utilisateurId}`, { method: 'POST' });
    setSignalements(prev => prev.filter(sig => sig.utilisateurId !== s.utilisateurId));
  }
}}>Banir utilisateur</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Container>
    </div>
  );
}
