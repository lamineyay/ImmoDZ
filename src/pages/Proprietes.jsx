import React, { useState, useEffect } from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import { useLocation, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import SearchAndFilter from '../components/SearchAndFilter';
import ProprieteCard from '../components/ProprieteCard';
import DynamicSidebar from '../components/DynamicSidebar';


export default function Proprietes() {
  const [proprietes, setProprietes] = useState([]);
  const [filteredProprietes, setFilteredProprietes] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [modalOpenId, setModalOpenId] = useState(null);
  const location = useLocation();
  const navigate = useNavigate();

  // NEW: State for venteList and locationList
  const [venteList, setVenteList] = useState([]);
  const [locationList, setLocationList] = useState([]);

  useEffect(() => {
    fetch('http://localhost:3001/annonces')
      .then(res => res.json())
      .then(data => {
        if (data.success) {
          setProprietes(data.annonces);
          setFilteredProprietes(data.annonces);
        }
      });
    
    // Fetch venteList
    fetch('http://localhost:3001/ventes')
      .then(res => res.json())
      .then(data => setVenteList(data));

    // Fetch locationList
    fetch('http://localhost:3001/locations')
      .then(res => res.json())
      .then(data => setLocationList(data));
  }, []);

  const handleSearch = (searchTerm) => {
    const filtered = proprietes.filter(propriete =>
      propriete.titre.toLowerCase().includes(searchTerm.toLowerCase()) ||
      `${propriete.ville}, ${propriete.Wilaya}`.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredProprietes(filtered);
  };

  const handleFilter = (filters) => {
    let filtered = proprietes;

    if (filters.minPrice) {
      filtered = filtered.filter(p => p.prix >= Number(filters.minPrice));
    }
    if (filters.maxPrice) {
      filtered = filtered.filter(p => p.prix <= Number(filters.maxPrice));
    }
    if (filters.location) {
      filtered = filtered.filter(p =>
        `${p.ville}, ${p.Wilaya}`.toLowerCase().includes(filters.location.toLowerCase())
      );
    }
    if (filters.onlyAvailable) {
      filtered = filtered.filter(
        p => p.VENDU === 0 && p.ALOUEE === 0
      );  
    }

    setFilteredProprietes(filtered);
  }

  // Detect ?open=ID in URL and open the modal for that property
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const openId = params.get('open');
    if (openId && filteredProprietes.length > 0) {
      const exists = filteredProprietes.some(p => String(p.ID_annonce) === String(openId));
      if (exists) setModalOpenId(openId);
      else setModalOpenId(null);
    } else {
      setModalOpenId(null);
    }
  }, [location.search, filteredProprietes]);

  // Callback to close modal and clean URL
  const handleCloseModal = () => {
    setModalOpenId(null);
    const params = new URLSearchParams(location.search);
    params.delete('open');
    navigate({ pathname: location.pathname, search: params.toString() });
  };

  return (
    <div>
      <DynamicSidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(o => !o)} />
      <div style={{ backgroundColor: "#121826", minHeight: "100vh", color: "white" }}>
        
        <Container fluid className="p-4">
          {/* En-tête avec barre de recherche */}
          <div className="d-flex align-items-center justify-content-between mb-4">
            <div className="flex-grow-1 mx-4">
              <SearchAndFilter onSearch={handleSearch} onFilter={handleFilter} />
            </div>
          </div>

          {/* Grille des propriétés */}
          <Row>
            {filteredProprietes.map(property => (
              <Col key={property.ID_annonce} md={6} lg={4} className="mb-4">
                <ProprieteCard
                  propriete={property}
                  venteList={venteList}
                  locationList={locationList}
                  forceOpenDetails={modalOpenId === String(property.ID_annonce)}
                  onCloseDetails={handleCloseModal}
                />
              </Col>
            ))}
          </Row>
        </Container>
      </div>
    </div>
  );
}