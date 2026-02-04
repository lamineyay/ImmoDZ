import React from 'react';
import Logo from '../assets/logo.png';
import facebook from '../assets/facebook (1).svg';
import instagram from '../assets/Instagram_dark.svg';
import twitter from '../assets/X (formerly Twitter)_dark.svg';
import youtube from '../assets/youtube.svg';


const Footer = () => {
  return (
    <footer className="bg-dark text-white py-4">
      <div className="container">
        <div className="row">
          {/* Colonne À Propos */}
          <div className="col-md-4">
            <h6 className="fw-semibold  text-center" style={{ fontFamily: "Montserrat, sans-serif"}}>À Propos</h6>
            <div className="d-flex">
              <img src={Logo} alt="Logo" width="120" height="120" className="me-2" style={{marginLeft: "90px"}} />
            </div>
            <p className="mt-2 fw-light pb-3" style={{margeinleft: "60px", fontSize: "14px"}}>"Votre partenaire immobilier de confiance."</p>
          </div>
          
          {/* Colonne Liens Rapides */}
          <div className="col-md-4 text-center">
            <h6 className="fw-semibold pb-3 text-center" style={{ fontFamily: "Montserrat, sans-serif"}}>Liens Rapides</h6>
            <ul className="list-unstyled  fw-light pb-3">
              <li><a href="#services" className="text-white fw-light pb-3" style={{textDecoration: "none"}}>Services</a></li>
              <li><a href="#about" className="text-white" style={{textDecoration: "none"}}>À Propos</a></li>
              <li><a href="#testimonials" className="text-white" style={{textDecoration: "none"}}>Témoignages</a></li>
              <li><a href="#contact" className="text-white" style={{textDecoration: "none"}}>Contact</a></li>
            </ul>
          </div>
          
          {/* Colonne Réseaux Sociaux */}
          <div className="col-md-4">
            <h6 className="fw-semibold pb-3 text-center" style={{ fontFamily: "Montserrat, sans-serif"}}>Suivez-nous</h6>
            <div>
              <ul className="list-unstyled d-flex flex-column gap-3 align-items-center">
                <li><a href="#" className="text-white mb-2"><img src={facebook} alt="Facebook" width="30" height="30" /></a></li>
                <li><a href="#" className="text-white"><img src={twitter} alt="Twitter" width="30" height="30"/></a></li>
                <li><a href="#" className="text-white"><img src={instagram} alt="Instagram" width="30" height="30"/></a></li>
                <li><a href="#" className="text-white"><img src={youtube} alt="YouTube" width="30" height="30"/></a></li>
              </ul>
            </div>
          </div>
        </div>
        
        {/* Mention légale et Politique */}
        <div className="text-center mt-3 border-top pt-3">
          <p>
            © 2024 ImmoDz. Tous droits réservés. |
            <a href="#" className="text-white mx-1" data-bs-toggle="modal" data-bs-target="#mentionsLegales" style={{textDecoration: "none"}}>Mentions légales</a> |
            <a href="#" className="text-white mx-1" data-bs-toggle="modal" data-bs-target="#politiqueConfidentialite" style={{textDecoration: "none"}}>Politique de confidentialité</a>
          </p>
        </div>
      </div>
      
      {/* Modals */}
      <div className="modal fade" id="mentionsLegales" tabIndex="-1" aria-labelledby="mentionsLegalesLabel" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content" style={{ backgroundColor: "#181C23", color: "white", border: "1px solid white" }}>
            <div className="modal-header" style={{ borderBottom: "1px solid white" }}>
              <h5 className="modal-title" id="mentionsLegalesLabel">Mentions légales</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" style={{ filter: "invert(1)" }}></button>
            </div>
            <div className="modal-body">
              <p>Éditeur du site<br/>
              Nom du projet : ImmoDz<br/>
              Responsable de publication : Nom du responsable<br/>
              Adresse : 123 Rue Exemple, Ville, Pays<br/>
              Email : contact@immodz.com<br/>
              Téléphone : +213 XXXXXXXXXX <br/>
              <br/>
              Hébergement: <br/>
              Nom de l'hébergeur : Nom de l’hébergeur<br/>
              Adresse : Adresse de l’hébergeur<br/>
              Téléphone : Numéro de l’hébergeur <br/>
              <br/>
              Propriété intellectuelle :<br/>
              Le contenu de ce site (textes, images, logos, etc.) est protégé <br/>
              par le droit d’auteur et appartient à ImmoDz. <br/>
              Toute reproduction est interdite sans autorisation.<br/>
              <br/>
              Responsabilité :<br/>
              Nous nous efforçons d’assurer l’exactitude des informations sur ce site 
              mais nous ne garantissons pas leur exhaustivité ou leur mise à jour.
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="modal fade" id="politiqueConfidentialite" tabIndex="-1" aria-labelledby="politiqueConfidentialiteLabel" aria-hidden="true">
        <div className="modal-dialog">
          <div className="modal-content" style={{ backgroundColor: "#181C23", color: "white", border: "1px solid white" }}>
            <div className="modal-header" style={{ borderBottom: "1px solid white" }}>
              <h5 className="modal-title" id="politiqueConfidentialiteLabel">Politique de confidentialité</h5>
              <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" style={{ filter: "invert(1)" }}></button>
            </div>
            <div className="modal-body">
              <p>Collecte des données personnelles : <br/>
              Nous collectons des informations via notre formulaire de contact (nom, email, message)
              dans le but de répondre aux demandes des utilisateurs. <br/>
              <br/>
              Utilisation des données : <br/>
              Les données collectées sont utilisées uniquement pour traiter les demandes des utilisateurs et ne sont en aucun cas vendues ou partagées avec des tiers.<br/>
              <br/>
              Cookies : <br/>
              Nous utilisons des cookies pour améliorer l’expérience utilisateur. Vous pouvez les désactiver dans les paramètres de votre navigateur.<br/>
              <br/>
              Droits des utilisateurs : <br/>
              Conformément au RGPD, vous pouvez demander l’accès, la rectification ou la suppression de vos données en nous contactant à contact@immodz.com.<br/>
              <br/>
              Sécurité des données : <br/>
              Nous mettons en place des mesures de sécurité pour protéger vos données personnelles contre tout accès non autorisé.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;