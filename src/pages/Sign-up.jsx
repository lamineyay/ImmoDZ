import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Modal, Button, TextInput } from "@mantine/core";
import SwitchButton from "../components/AuthSwitcher";
import signupImg from "../assets/Sign-up-img.jpeg";
import Logo from "../assets/logo.png";

export default function Signup() {
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [email, setEmail] = useState("");
  const [telephone, setTelephone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showIntro, setShowIntro] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(false);

  // Modal pour la confirmation de l'email
  const [modalOpened, setModalOpened] = useState(false);
  const [validationCode, setValidationCode] = useState("");
  const [emailConfirmed, setEmailConfirmed] = useState(false);
  const [emailConfirmError, setEmailConfirmError] = useState("");
  // Ajout : vérification email déjà utilisé
  const [emailChecking, setEmailChecking] = useState(false);
  const [emailUsed, setEmailUsed] = useState(false);
  const [serverCode, setServerCode] = useState("");
  const handleSendCode = async () => {
    setLoading(true);
    setError("");
    setModalOpened(true); // Ouvre la modal immédiatement

    try {
      const response = await fetch('http://localhost:3001/send-confirmation-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prenom, email })
      });
      const data = await response.json();
      if (data.success) {
        setServerCode(data.code); // Stocke le code reçu pour vérification
      } else {
        setError(data.message || "Erreur lors de l'envoi du code.");
      }
    } catch {
      setError("Erreur lors de l'envoi du code.");
    }
    setLoading(false);
  };

  // Validation du code reçu
  const handleValidateCode = () => {
    if (validationCode === serverCode) {
      setEmailConfirmed(true);
      setModalOpened(false);
      setEmailConfirmError("");
    } else {
      setEmailConfirmError("Code invalide.");
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 4000);
    return () => clearTimeout(timer);
  }, []);

  // Contrôle du numéro de téléphone
  const handleTelephoneChange = (e) => {
    const value = e.target.value.replace(/\D/g, ""); // Supprime tout sauf les chiffres
    setTelephone(value.slice(0, 10)); // Limite à 10 chiffres
  };

  // Contrôle du mot de passe
  const isPasswordValid = password.length >= 8;

  // Contrôle du numéro de téléphone
  const isTelephoneValid = telephone.length === 10;

  // Contrôle de la correspondance des mots de passe
  const isPasswordMatch = password === confirmPassword && password.length > 0;

  // Contrôle du formulaire
  const isFormValid =
    nom &&
    prenom &&
    email &&
    isTelephoneValid &&
    isPasswordValid &&
    isPasswordMatch &&
    termsAccepted &&
    emailConfirmed;


  // Fonction pour vérifier l'email dès l'ouverture de la modale
  const checkEmailExists = async () => {
    setEmailChecking(true);
    setEmailUsed(false);
    setEmailConfirmError("");
    try {
      if (!email) {
        setEmailChecking(false);
        setEmailConfirmError("Veuillez saisir une adresse email.");
        return;
      }
      const res = await fetch('http://localhost:3001/check-email', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email })
      });
      if (!res.ok) {
        setEmailConfirmError("Erreur réseau lors de la vérification de l'email.");
        setModalOpened(false);
        setEmailChecking(false);
        return;
      }
      const data = await res.json();
      if (data.exists) {
        setEmailUsed(true);
        setModalOpened(false);
        setTimeout(() => {
          setEmailConfirmError("Cet email est déjà utilisé. Veuillez en choisir un autre.");
        }, 100);
      } else {
        setEmailUsed(false);
        setEmailConfirmError("");
        // Appelle handleSendCode ici pour envoyer le code
        await handleSendCode();
        setModalOpened(true);
      }
    } catch {
      setEmailConfirmError("Erreur lors de la vérification de l'email.");
      setModalOpened(false);
    }
    setEmailChecking(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    // Validation côté client
    if (!isTelephoneValid) {
      setError("Le numéro de téléphone doit contenir exactement 10 chiffres.");
      setLoading(false);
      return;
    }
    if (!isPasswordValid) {
      setError("Le mot de passe doit contenir au moins 8 caractères.");
      setLoading(false);
      return;
    }
    if (!isPasswordMatch) {
      setError("Les mots de passe ne correspondent pas.");
      setLoading(false);
      return;
    }
    if (!emailConfirmed) {
      setError("Veuillez confirmer votre adresse email avant de valider l'inscription.");
      setLoading(false);
      return;
    }
    if (!termsAccepted) {
      setError("Vous devez accepter les conditions générales d’utilisation.");
      setLoading(false);
      return;
    }

    try {
      const response = await fetch('http://localhost:3001/signup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nom, prenom, email, telephone, password })
      });
      const data = await response.json();
      if (data.success) {
        setMessage("Inscription réussie !");
        window.location.href = "/login"; // Redirection vers la page de connexion
      } else {
        setError(data.message || "Erreur lors de l'inscription.");
      }
    } catch {
      setError("Erreur lors de l'inscription.");
    }
    setLoading(false);
  };

  return (
    <>
      {/* Texte d'introduction "ImmoDz" */}
      {showIntro && (
        <motion.div
          style={styles.intro}
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 3, ease: "easeOut" }}
        >
          <motion.h1
            initial={{ scale: 1 }}
            animate={{ scale: 1.2 }}
            transition={{ duration: 3, ease: "easeOut" }}
            style={styles.introText}
          >
            ImmoDz
          </motion.h1>
        </motion.div>
      )}

      <motion.div
        style={styles.wrapper}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2, ease: "easeOut" }}
      >
        <div className="d-flex vh-120">
          {/* Partie gauche : Image */}
          <div className="col-md-6 d-none d-md-block p-0">
            <div
              style={{
                backgroundImage: `url(${signupImg})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                height: "100%",
              }}
            />
          </div>

          {/* Partie droite : Formulaire */}
          <div
            className="col-md-6 d-flex flex-column justify-content-center align-items-start p-5"
            style={{ backgroundColor: "#181C23", color: "white" }}
          >
            {/* Switch */}
            <div
              className="d-flex align-items-center w-100"
              style={{ justifyContent: "space-between", marginBottom: "20px" }}
            >
              {/* Logo à gauche */}
              <Link to="/home">
                <img
                  src={Logo}
                  alt="Logo"
                  width={90}
                  height={90}
                  style={{ cursor: "pointer" }}
                />
              </Link>
              <SwitchButton active="signup" />
            </div>

            {/* Titre */}
            <h2
              className="mb-5"
              style={{
                marginLeft: "53px",
                marginTop: "20px",
                fontFamily: "Montserrat, sans-serif",
              }}
            >
              Créez votre compte
            </h2>

            {/* Formulaire */}
            <form className="w-100" onSubmit={handleSubmit}>
              {/* Nom & Prénom */}
              <div className="row mb-4">
                <div className="col">
                  <label className="form-label">Nom</label>
                  <input type="text" className="form-control" placeholder="Nom" value={nom} onChange={e => setNom(e.target.value)} />
                </div>
                <div className="col">
                  <label className="form-label">Prénom</label>
                  <input type="text" className="form-control" placeholder="Prénom" value={prenom} onChange={e => setPrenom(e.target.value)} />
                </div>
              </div>

              {/* Email */}
              <div className="mb-2">
                <label className="form-label">Adresse e-mail</label>
                <input
                  type="email"
                  className="form-control"
                  placeholder="Ex: exemple@mail.com"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                />
                {/* Lien de confirmation d'email */}
                <div style={{ fontSize: "13px", marginTop: "2px" }}>
                  {!emailConfirmed ? (
                    <button
                      type="button"
                      className="btn btn-link p-0"
                      style={{ color: "#F4B400", textDecoration: "underline", fontSize: "13px" }}
                      onClick={checkEmailExists}
                      disabled={emailChecking || !email}
                      
                    >
                      Confirmer adresse email
                    </button>
                  ) : (
                    <span style={{ color: "green" }}>Adresse confirmée</span>
                  )}
                </div>
              </div>

              {/* Modal de confirmation */}
              <Modal
                opened={modalOpened}
                onClose={() => { setModalOpened(false); setEmailConfirmError(""); }}
                title="Confirmer votre adresse email"
                centered
              >
                {!emailUsed && (
                  <div style={{ color: '#4caf50', fontSize: '13px', marginBottom: 8 }}>
                    Un code de validation a été envoyé à votre adresse email.
                  </div>
                )}
                <div style={{ marginBottom: 10 }}>
                  <TextInput
                    label="Code de validation"
                    placeholder="Entrez le code reçu"
                    value={validationCode}
                    onChange={e => setValidationCode(e.target.value)}
                    disabled={emailUsed}
                  />
                  {(emailConfirmError || emailUsed) && (
                    <div style={{ color: "red", fontSize: "13px", marginTop: 5 }}>{emailConfirmError || (emailUsed && "Cet email est déjà utilisé.")}</div>
                  )}
                </div>
                <Button color="yellow" fullWidth onClick={handleValidateCode} disabled={emailUsed}>
                  Valider
                </Button>
              </Modal>
              {emailConfirmError && !modalOpened && (
                <div style={{ color: 'red', fontSize: '13px', marginTop: 5 }}>{emailConfirmError}</div>
              )}
              {/* Téléphone */}
              <div className="mb-4">
                <label className="form-label">Numéro de téléphone</label>
                <input
                  type="tel"
                  className="form-control"
                  placeholder="Ex: 0555 55 55 55"
                  value={telephone}
                  onChange={handleTelephoneChange}
                />
                {telephone && !isTelephoneValid && (
                  <div style={{ color: "red", fontSize: "13px" }}>
                    Le numéro doit contenir exactement 10 chiffres.
                  </div>
                )}
              </div>

              {/* Mot de passe */}
              <div className="mb-4">
                <label className="form-label">Mot de passe</label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Mot de passe"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                />
                {password && !isPasswordValid && (
                  <div style={{ color: "red", fontSize: "13px" }}>
                    Le mot de passe doit contenir au moins 8 caractères.
                  </div>
                )}
              </div>

              {/* Confirmation */}
              <div className="mb-4">
                <label className="form-label" style={{ fontSize: "16px" }}>
                  Confirmez le mot de passe
                </label>
                <input
                  type="password"
                  className="form-control"
                  placeholder="Répétez le mot de passe"
                  value={confirmPassword}
                  onChange={e => setConfirmPassword(e.target.value)}
                />
                {confirmPassword && !isPasswordMatch && (
                  <div style={{ color: "red", fontSize: "13px" }}>
                    Les mots de passe ne correspondent pas.
                  </div>
                )}
              </div>

              {/* Cases à cocher */}
              <div className="form-check mb-2">
                <input
                  className="form-check-input"
                  type="checkbox"
                  id="terms"
                  checked={termsAccepted}
                  onChange={e => setTermsAccepted(e.target.checked)}
                />
                <label
                  className="form-check-label"
                  htmlFor="terms"
                  style={{ fontSize: "14px" }}
                >
                  J’accepte les{" "}
                  <a href="#">Conditions générales d’utilisation</a>
                </label>
              </div>
              <div className="form-check mb-5">
                <input className="form-check-input" type="checkbox" id="offers" />
                <label
                  className="form-check-label"
                  htmlFor="offers"
                  style={{ fontSize: "14px" }}
                >
                  Je souhaite recevoir des offres exclusives par e-mail
                </label>
              </div>

              {/* Messages d'erreur et de succès */}
              {error && <div className="text-danger mb-3">{error}</div>}
              {message && <div className="text-success mb-3">{message}</div>}

              {/* Bouton */}
              <button
                type="submit"
                className="btn btn-warning w-100 text-black mb-5"
                disabled={loading || !isFormValid}
              >
                {loading ? (
                  <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                ) : (
                  "S’inscrire"
                )}
              </button>

              {/* Lien vers la connexion */}
              <div style={{ marginLeft: "60px", fontSize: "14px" }}>
                Vous avez déjà un compte ?{" "}
                <Link
                  to="/login"
                  style={{ color: "#F4B400", textDecoration: "none" }}
                >
                  Connectez-vous
                </Link>
              </div>
            </form>
          </div>
        </div>
      </motion.div>
    </>
  );
}

const styles = {
  intro: {
    position: "fixed",
    top: 0,
    left: 0,
    width: "100%",
    height: "100vh",
    backgroundColor: "rgba(0, 0, 0, 0.9)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
  },
  introText: {
    fontSize: "4rem",
    fontWeight: "bold",
    color: "white",
    fontFamily: "Montserrat, sans-serif",
  },
  wrapper: {
    width: "100%",
    minHeight: "120vh",
    display: "flex",
    flexDirection: "column",
    zIndex: 1,
  },
};