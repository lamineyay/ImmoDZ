import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import SwitchButton from "../components/AuthSwitcher";
import loginImg from "../assets/Login-img.jpeg";
import Logo from "../assets/logo.png";

//function sleep(ms) {
  //return new Promise(resolve => setTimeout(resolve, ms));
//}

export default function Login() {
  const [showIntro, setShowIntro] = useState(true); // État pour gérer l'intro
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  //const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => setShowIntro(false), 2000);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setLoading(true);
    try {
      const response = await fetch("http://localhost:3001/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username: email, password }),
      });
      const data = await response.json();
      console.log("LOGIN RESPONSE:", data); 
      if (data.success) {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('userId', data.userId);
        setMessage("Connexion réussie !");
        setTimeout(() => {
          window.location.href = "/dashboard";
        }, 1000);
      } else {
        setError("Identifiants invalides.");
      }
    } catch (err) {
      setError("Erreur lors de la connexion.");
    } finally {
      setLoading(false);
   }
  };

  return (
    <>
      {showIntro && (
        <motion.div
          style={styles.intro}
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 2, ease: "easeOut" }}
        >
          <motion.h1
            initial={{ scale: 1 }}
            animate={{ scale: 1.2 }}
            transition={{ duration: 2, ease: "easeOut" }}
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
        transition={{ duration: 1.5, ease: "easeOut" }}
      >
        <div className="d-flex vh-110 ">
          <div
            className="col-md-6 d-flex flex-column justify-content-center align-items-start p-5"
            style={{ backgroundColor: "#181C23", color: "white" }}
          >
            <div
              className="d-flex align-items-center w-100"
              style={{ justifyContent: "space-between", paddingBottom: "20px" }}
            >
              <Link to="/home">
                <img
                  src={Logo}
                  alt="Logo"
                  width={90}
                  height={90}
                  style={{ cursor: "pointer" }}
                />
              </Link>

              <SwitchButton active="login" />
            </div>

            <h2 className="mb-5" style={{ marginLeft : "150px", marginTop: "20px", fontFamily: "Montserrat, sans-serif"}}>
              Connectez-vous
            </h2>

            <form className="w-100" onSubmit={handleSubmit}>
              <div className="mb-4">
                <label htmlFor="email" className="form-label">
                  Adresse e-mail
                </label>
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  placeholder="Entrez votre e-mail"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                />
              </div>

              <div className="mb-4">
                <label htmlFor="password" className="form-label">
                  Mot de passe
                </label>
                <input
                  type="password"
                  className="form-control"
                  id="password"
                  placeholder="Entrez votre mot de passe"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                />
              </div>

              {error && <div className="text-danger mb-3">{error}</div>}
              {message && <div className="text-success mb-3">{message}</div>}

              <button type="submit" className="btn btn-warning w-100 mb-3" disabled={loading}>
                {loading ? (
                  <span className="spinner-border spinner-border-sm" role="status" aria-hidden="true"></span>
                ) : (
                  "Se connecter"
                )}
              </button>
              
              <div className="mb-5">
                <Link to="/reset-password" style={{ color: "#F4B400", textDecoration: "none", fontSize: "14px" }}>Mot de passe oublié ?</Link>
              </div>
              <div style={{ textAlign: "center", marginTop: "20px", fontSize: "14px", paddingBottom: "20px" }}>
              Vous n’avez pas de compte ?{" "}
              <Link to="/signup" style={{ color: "#F4B400", textDecoration: "none" }}>
              Inscrivez-vous
            </Link>
          </div>
          <div style={{ textAlign: "center", marginTop: "20px", fontSize: "14px", paddingBottom: "20px" }}>
              Se connecter en tant qu' {" "}
              <Link to="/LoginAdmin" style={{ color: "#F4B400", textDecoration: "none" }}>
              admin
            </Link>
          </div>
            </form>
          </div>

          <motion.div className="col-md-6 d-none d-md-block p-0 vh-120">
            <div
              style={{
                backgroundImage: `url(${loginImg})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
                height: "100%",
              }}
            />
          </motion.div>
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
    minHeight: "110vh",
    display: "flex",
    flexDirection: "column",
    zIndex: 1,
  },
};