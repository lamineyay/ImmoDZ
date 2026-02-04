import React, { useState } from 'react';
import { Form, Button, Modal, Row, Col } from 'react-bootstrap';

export default function SearchAndFilter({ onSearch, onFilter }) {
  const [showFilterModal, setShowFilterModal] = useState(false);
  const [filterData, setFilterData] = useState({
    minPrice: '',
    maxPrice: '',
    location: '',
    onlyAvailable: false,
  });

  // Liste des wilayas d'Algérie
  const wilayas = [
    "Adrar", "Chlef", "Laghouat", "Oum El Bouaghi", "Batna", "Béjaïa", "Biskra", "Béchar", "Blida", "Bouira",
    "Tamanrasset", "Tébessa", "Tlemcen", "Tiaret", "Tizi Ouzou", "Alger", "Djelfa", "Jijel", "Sétif", "Saïda",
    "Skikda", "Sidi Bel Abbès", "Annaba", "Guelma", "Constantine", "Médéa", "Mostaganem", "M'Sila", "Mascara", "Ouargla",
    "Oran", "El Bayadh", "Illizi", "Bordj Bou Arréridj", "Boumerdès", "El Tarf", "Tindouf", "Tissemsilt", "El Oued", "Khenchela",
    "Souk Ahras", "Tipaza", "Mila", "Aïn Defla", "Naâma", "Aïn Témouchent", "Ghardaïa", "Relizane", "Timimoun", "Bordj Badji Mokhtar",
    "Ouled Djellal", "Béni Abbès", "In Salah", "In Guezzam", "Touggourt", "Djanet", "El M'Ghair", "El Meniaa"
  ];

  const handleFilterChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFilterData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleFilterSubmit = (e) => {
    e.preventDefault();
    onFilter(filterData);
    setShowFilterModal(false);
  };

  const handleResetFilters = () => {
    setFilterData({
      minPrice: '',
      maxPrice: '',
      location: '',
      onlyAvailable: false,
    });
    onFilter({
      minPrice: '',
      maxPrice: '',
      location: '',
      onlyAvailable: false,
    });
    setShowFilterModal(false);
  };

  return (
    <div className="d-flex align-items-center justify-content-between mb-4">
      <div className="d-flex align-items-center" style={{ flex: 1 }}>
        <Form.Control
          type="search"
          placeholder="Rechercher une propriété..."
          className="me-2"
          style={{ maxWidth: '400px', marginLeft: '300px' }}
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>
      <Button 
        variant="outline-warning" 
        onClick={() => setShowFilterModal(true)}
        className="ms-2"
        style={{marginRight: '300px'}}
      >
        Filtrer
      </Button>

      <Modal show={showFilterModal} onHide={() => setShowFilterModal(false)} centered>
        <Modal.Header closeButton>
          <Modal.Title>Filtrer les propriétés</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form onSubmit={handleFilterSubmit}>
            <Row>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Prix minimum (DA)</Form.Label>
                  <Form.Control
                    type="number"
                    name="minPrice"
                    value={filterData.minPrice}
                    onChange={handleFilterChange}
                  />
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group className="mb-3">
                  <Form.Label>Prix maximum (DA)</Form.Label>
                  <Form.Control
                    type="number"
                    name="maxPrice"
                    value={filterData.maxPrice}
                    onChange={handleFilterChange}
                  />
                </Form.Group>
              </Col>
            </Row>
            <Form.Group className="mb-3">
              <Form.Label>Wilaya</Form.Label>
              <Form.Select
                name="location"
                value={filterData.location}
                onChange={handleFilterChange}
              >
                <option value="">Sélectionner une wilaya</option>
                {wilayas.map((wilaya, index) => (
                  <option key={index} value={wilaya}>
                    {wilaya}
                  </option>
                ))}
              </Form.Select>
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Check
                type="checkbox"
                label="Afficher uniquement les propriétés disponibles"
                name="onlyAvailable"
                checked={filterData.onlyAvailable}
                onChange={handleFilterChange}
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowFilterModal(false)}>
            Annuler
          </Button>
          <Button variant="outline-warning" onClick={handleResetFilters}>
            Réinitialiser
          </Button>
          <Button variant="warning" onClick={handleFilterSubmit}>
            Appliquer les filtres
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}