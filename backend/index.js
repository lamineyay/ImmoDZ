// index.js (backend)
const express = require('express');
const cors = require('cors');
const mysql = require('mysql2');
const nodemailer = require('nodemailer');
const fs = require('fs');
const path = require('path');
const multer = require('multer');
const app = express();

app.use(cors());
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

const db = mysql.createPool({
  host: 'sql7.freesqldatabase.com',
  user: 'sql7780941',
  password: 'UTQ3CVzNw7',
  database: 'sql7780941',
  port: 3306
});


const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: 'laminelizom2@gmail.com',      
    pass: 'mbam sszg gxau vbeu'          
  }
});







app.post('/login', (req, res) => {
  const { username, password } = req.body;
  const sql = 'SELECT * FROM utilisateur WHERE email = ? AND password = ?';
  db.query(sql, [username, password], (err, results) => {
    if (err) {
      console.error('Erreur SQL login:', err);
      return res.status(500).json({ success: false, message: 'Database error' });
    }
    if (results.length > 0) {
      res.json({ success: true, message: 'Login successful', userId: results[0].ID_utilisateur });
    } else {
      res.json({ success: false, message: 'Invalid credentials' });
    }
  });
});
// 3333333333333333333333 LOGIN 333333333333333333333333333333333333333333333
app.post('/signup', (req, res) => {
  const { nom, prenom, email, telephone, password } = req.body;
  const sql = 'INSERT INTO utilisateur (nom, prenom, num_tel, email, password) VALUES (?, ?, ?, ?, ?)';
  db.query(sql, [nom, prenom, telephone, email, password], (err, result) => {
    if (err) {
      if (err.code === 'ER_DUP_ENTRY') {
         console.error('Erreur SQL lors de l\'insertion:', err); // Log the full error object
        return res.status(400).json({ success: false, message: "Cet e-mail est déjà utilisé." });
      }
      console.error('Signup error:', err);
      return res.status(500).json({ success: false, message: 'ERREUR BASE DE DONNEE' });
    }
    // Lire le template HTML
    const templatePath = path.join(__dirname, 'emailTemplates', 'welcome.html');
    fs.readFile(templatePath, 'utf8', (err, htmlTemplate) => {
      if (err) {
        console.error('Erreur lecture template email:', err);
        return res.status(500).json({ success: false, message: 'Erreur serveur email' });
      }
      // Remplacer les variables
      const htmlContent = htmlTemplate.replace('{{prenom}}', prenom);

      const mailOptions = {
        from: 'ImmoDZ <laminelizom2@gmail.com>',
        to: email,
        subject: 'Bienvenue sur ImmoDZ !',
        html: htmlContent,
        text: `Bonjour ${prenom},\n\nBienvenue sur ImmoDZ ! Nous sommes ravis de vous compter parmi nous.\n\nL'équipe ImmoDZ`
      };
      transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
          console.error('Erreur envoi mail:', error);
        }
        res.json({ success: true, message: 'success' });
      });
    });
  });
});





app.get('/user/:id', (req, res) => {
  const userId = req.params.id;
  db.query('SELECT nom, prenom, email, num_tel FROM utilisateur WHERE ID_utilisateur = ?', [userId], (err, results) => {
    if (err) {
      return res.status(500).json({ success: false, message: 'Database error' });
    }
    if (results.length > 0) {
      res.json({ success: true, user: results[0] });
    } else {
      res.json({ success: false, message: 'User not found' });
    }
  });
});





app.get('/user/:id/stats', (req, res) => {
  const userId = req.params.id;
  const sql = `
    SELECT
      COUNT(*) AS total,
      SUM(VENDU = 1) AS vendues,
      SUM(ALOUEE = 1) AS loue,
      SUM(VENDU = 0 AND (ALOUEE = 0 OR ALOUEE IS NULL)) AS attente
    FROM annonce
    WHERE ID_utilisateur = ?
  `;
  db.query(sql, [userId], (err, results) => {
    if (err) {
      console.error('Erreur SQL /user/:id/stats:', err); // Ajoute ce log pour debug
      return res.status(500).json({ success: false, message: 'Database error' });
    }
    if (results.length > 0) {
      res.json({
        success: true,
        stats: {
          total: results[0].total,
          vendues: results[0].vendues,
          loue: results[0].loue,
          attente: results[0].attente
        }
      });
    } else {
      res.json({ success: false, message: 'No annonces found' });
    }
  });
});

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, 'uploads')); // dossier où stocker les images
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + '-' + file.originalname);
  }
});
const upload = multer({ storage: storage });







app.post('/add-property-annonce', upload.array('images', 3), (req, res) => {
  const {
    type,
    superficie,
    rue,
    ville,
    code_postal,
    Wilaya,
    prix,
    description,
    titre,
    type_annonce,
    date_pub,
    id_utilisateur
  } = req.body;

  // Vérifiez que des fichiers ont été envoyés
  if (!req.files || req.files.length === 0) {
    return res.status(400).json({ success: false, message: 'Aucune image envoyée.' });
  }

  // Récupérez les chemins des images
  const imagePaths = req.files.map(file => '/uploads/' + file.filename);

  // Insérez la propriété avec jusqu'à 3 images
  const sqlProp = `
    INSERT INTO propiete (type, superficie, rue, ville, code_postal, Wilaya, prix, description, lien_image, lien_image2, lien_image3)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;
  db.query(
    sqlProp,
    [
      type,
      superficie,
      rue,
      ville,
      code_postal,
      Wilaya,
      prix,
      description,
      imagePaths[0] || null,
      imagePaths[1] || null,
      imagePaths[2] || null
    ],
    (err, resultProp) => {
      if (err) {
        return res.status(500).json({ success: false, message: 'Erreur ajout propriété' });
      }
      const id_prop = resultProp.insertId;

      // Insérez l'annonce
      const sqlAnnonce = `
        INSERT INTO annonce (Type_an, date_pub, titre, description, ID_utilisateur, VENDU, ALOUEE, ID_prop)
        VALUES (?, ?, ?, ?, ?, 0, 0, ?)
      `;
      db.query(
        sqlAnnonce,
        [type_annonce, date_pub, titre, description, id_utilisateur, id_prop],
        (err, resultAnnonce) => {
          if (err) {
            return res.status(500).json({ success: false, message: 'Erreur ajout annonce' });
          }
          res.json({ success: true, message: 'Annonce et propriété ajoutées', images: imagePaths });
        }
      );
    }
  );
});






app.get('/user/:id/annonces', (req, res) => {
  const userId = req.params.id;
  const sql = `
    SELECT 
      a.ID_annonce, 
      a.titre, 
      a.description, 
      a.Type_an AS type_annonce,
      a.VENDU AS vente,
      a.ALOUEE AS location,
      p.ville, 
      p.Wilaya, 
      p.rue,
      p.prix, 
      p.lien_image,
      l.date_debut AS date_debut_location,
      l.date_fin AS date_fin_location
    FROM annonce a
    JOIN propiete p ON a.ID_prop = p.ID_prop
    LEFT JOIN location l ON a.ID_annonce = l.ID_annonce
    WHERE a.ID_utilisateur = ?
    ORDER BY a.date_pub DESC
  `;
  db.query(sql, [userId], (err, results) => {
    if (err) {
      console.error('Erreur SQL:', err);
      return res.status(500).json({ success: false, message: 'Database error' });
    }
    res.json({ success: true, annonces: results });
  });
});





app.get('/annonces', (req, res) => {
  const sql = `
    SELECT 
      a.ID_annonce, 
      a.titre, 
      a.Type_an,
      a.description, 
      a.VENDU, 
      a.ALOUEE, 
      p.ville, 
      p.Wilaya, 
      p.prix, 
      p.lien_image,
      l.date_debut AS date_debut_location,
      l.date_fin AS date_fin_location
    FROM annonce a
    JOIN propiete p ON a.ID_prop = p.ID_prop
    LEFT JOIN location l ON a.ID_annonce = l.ID_annonce
    ORDER BY a.date_pub DESC
  `;
  db.query(sql, (err, results) => {
    if (err) {
      return res.status(500).json({ success: false, message: 'Database error' });
    }
    res.json({ success: true, annonces: results });
  });
});





app.post('/send-confirmation-code', (req, res) => {
  const { prenom, email } = req.body;
  const code = Math.floor(100000 + Math.random() * 900000).toString();
  // Lire le template HTML
  const templatePath = path.join(__dirname, 'emailTemplates', 'confirmationEmail.html');
  fs.readFile(templatePath, 'utf8', (err, htmlTemplate) => {
    if (err) {
      console.error('Erreur lecture template email:', err);
      return res.status(500).json({ success: false, message: 'Erreur serveur email' });
    }
    // Remplacer 
    let htmlContent = htmlTemplate.replace(/{{prenom}}/g, prenom);
    htmlContent = htmlContent.replace(/{{code}}/g, code);
    const mailOptions = {
      from: 'ImmoDZ <laminelizom2@gmail.com>',
      to: email,
      subject: 'Votre code de confirmation ImmoDZ',
      html: htmlContent,
      text: `Bonjour ${prenom},\n\nVotre code de confirmation est : ${code}\n\nL'équipe ImmoDZ`
    };

    transporter.sendMail(mailOptions, (error, info) => {
      if (error) {
        console.error('Erreur envoi mail:', error);
        return res.status(500).json({ success: false, message: 'Erreur envoi email' });
      }
      console.log('Email envoyé:', info.response);
      res.json({ success: true, code });
    });
  });
});






app.post('/annonce/:id/vendre', (req, res) => {
  const annonceId = req.params.id;
  const { prix } = req.body;

  // 1. Marquer comme vendu dans annonce
  const sql1 = `UPDATE annonce SET VENDU = 1 WHERE ID_annonce = ?`;
  db.query(sql1, [annonceId], (err) => {
    if (err) return res.status(500).json({ success: false, message: 'Erreur annonce' });

    // 2. Insérer dans vente (sans id_utilisateur)
    const id_utilisateur = 1;
    const sql2 = `INSERT INTO vente (ID_annonce, ID_utilisateur, prix, date_vente) VALUES (?, ?, ?, NOW())`;
    db.query(sql2, [annonceId, id_utilisateur, prix], (err) => {
      if (err) return res.status(500).json({ success: false, message: 'Erreur vente' });
      res.json({ success: true, message: 'Annonce marquée comme vendue' });
    });
  });
});




app.post('/check-email', (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ exists: false, message: "Email manquant" });
  }
  const sql = 'SELECT ID_utilisateur FROM utilisateur WHERE email = ?';
  db.query(sql, [email], (err, results) => {
    if (err) {
      return res.status(500).json({ exists: false, message: "Erreur base de données" });
    }
    if (results.length > 0) {
      res.json({ exists: true });
    } else {
      res.json({ exists: false });
    }
  });
});





app.get('/user/:id/recents', (req, res) => {
  const userId = req.params.id;
  const sql = `
    SELECT a.ID_annonce, a.titre, a.date_pub AS date, 'ajout' AS type
    FROM annonce a
    WHERE a.ID_utilisateur = ?
    UNION ALL
    SELECT v.ID_annonce, a.titre, v.date_vente AS date, 'vente' AS type
    FROM vente v
    JOIN annonce a ON v.ID_annonce = a.ID_annonce
    WHERE a.ID_utilisateur = ?
    UNION ALL
    SELECT l.ID_annonce, a.titre, l.date_debut AS date, 'location' AS type
    FROM location l
    JOIN annonce a ON l.ID_annonce = a.ID_annonce
    WHERE a.ID_utilisateur = ?
    ORDER BY date DESC
    LIMIT 5
  `;
  db.query(sql, [userId, userId, userId], (err, results) => {
    if (err) {
      console.error('Erreur SQL:', err);
      return res.status(500).json({ success: false, message: 'Database error' });
    }
    res.json({ success: true, activities: results });
  });
});



// backend/index.js
app.get('/user/:id/annonces', (req, res) => {
  const userId = req.params.id;
  const sql = `
    SELECT 
      a.ID_annonce, 
      a.titre, 
      a.description, 
      a.Type_an AS type_annonce,
      a.VENDU AS vente,
      a.ALOUEE AS location,
      p.ville, 
      p.Wilaya, 
      p.rue,
      p.prix, 
      p.lien_image,
      l.date_debut AS date_debut_location,
      l.date_fin AS date_fin_location
    FROM annonce a
    JOIN propiete p ON a.ID_prop = p.ID_prop
    LEFT JOIN location l ON a.ID_annonce = l.ID_annonce
    WHERE a.ID_utilisateur = ?
    ORDER BY a.date_pub DESC
  `;
  db.query(sql, [userId], (err, results) => {
    if (err) return res.status(500).json({ success: false, message: 'Erreur DB' });
    res.json({ success: true, annonces: results });
  });
});

app.get('/locations', (req, res) => {
  db.query('SELECT ID_annonce FROM annonce WHERE ALOUEE = 1', (err, results) => {
    if (err) {
      console.error('Erreur SQL /locations:', err);
      return res.status(500).json({ success: false, message: 'Erreur serveur' });
    }
    res.json(results);
  });
});

// Toutes les ventes (annonces vendues)
app.get('/ventes', (req, res) => {
  db.query('SELECT ID_annonce FROM annonce WHERE VENDU = 1', (err, results) => {
    if (err) {
      console.error('Erreur SQL /ventes:', err);
      return res.status(500).json({ success: false, message: 'Erreur serveur' });
    }
    res.json(results);
  });
});

app.get('/propriete/:id', (req, res) => {
  const id = req.params.id;
  db.query('SELECT * FROM propriete WHERE ID_propriete = ?', [id], (err, results) => {
    if (err) return res.status(500).json({ success: false });
    if (results.length === 0) return res.status(404).json({ success: false });
    res.json({ success: true, propriete: results[0] });
  });
});

// Route pour récupérer tous les détails d'une annonce + propriété associée
app.get('/annonce-details/:id', (req, res) => {
  const id = req.params.id;
  const sql = `
    SELECT 
      a.*, 
      p.type, 
      p.superficie,
      p.Wilaya,
      p.ville,
      p.rue,
      p.prix,
      p.lien_image,
      p.lien_image2,
      p.lien_image3,
      l.date_debut AS date_debut_location,
      l.date_fin AS date_fin_location,
      u.nom AS utilisateur_nom,
      u.prenom AS utilisateur_prenom,
      u.ID_utilisateur AS utilisateur_id
    FROM annonce a
    LEFT JOIN propiete p ON a.ID_prop = p.ID_prop
    LEFT JOIN location l ON a.ID_annonce = l.ID_annonce
    JOIN utilisateur u ON a.ID_utilisateur = u.ID_utilisateur
    WHERE a.ID_annonce = ?
  `;
  db.query(sql, [id], (err, results) => {
    if (err) return res.status(500).json({ success: false, message: 'Erreur serveur' });
    if (results.length === 0) return res.status(404).json({ success: false, message: 'Annonce non trouvée' });
    res.json({ success: true, details: results[0] });
  });
});

app.listen(3001, () => {
  console.log('Backend running on http://localhost:3001');
});



app.delete('/annonce/:id', (req, res) => {
  const id = req.params.id;
  // Supprime d'abord dans vente/location si besoin, puis dans annonce
  db.query('DELETE FROM annonce WHERE ID_annonce = ?', [id], (err, result) => {
    if (err) {
      console.error('Erreur suppression annonce:', err);
      return res.status(500).json({ success: false, message: 'Erreur suppression' });
    }
    res.json({ success: true, message: 'Annonce supprimée' });
  });
});



app.post('/annonce/:id/louer', (req, res) => {
  const annonceId = req.params.id;
  const { date_debut_location, date_fin_location } = req.body;
  const id_utilisateur = 1; // Valeur par défaut

  // 1. Marquer comme loué dans annonce (sans dates)
  const sql1 = `UPDATE annonce SET ALOUEE = 1 WHERE ID_annonce = ?`;
  db.query(sql1, [annonceId], (err) => {
    if (err) return res.status(500).json({ success: false, message: 'Erreur annonce' });

    // 2. Insérer dans location avec id_utilisateur par défaut rak fhm
    const sql2 = `INSERT INTO location (ID_annonce, ID_utilisateur, date_debut, date_fin) VALUES (?, ?, ?, ?)`;
    db.query(sql2, [annonceId, id_utilisateur, date_debut_location, date_fin_location], (err) => {
      if (err) return res.status(500).json({ success: false, message: 'Erreur location' });
      res.json({ success: true, message: 'Annonce marquée comme louée' });
    });
  });
});

app.get('/user/:id/ventes', (req, res) => {
  const userId = req.params.id;
  const sql = `
    SELECT v.ID_annonce
    FROM vente v
    JOIN annonce a ON v.ID_annonce = a.ID_annonce
    WHERE a.ID_utilisateur = ?
  `;
  db.query(sql, [userId], (err, results) => {
    if (err) return res.status(500).json({ success: false });
    res.json({ success: true, ventes: results });
  });
});


app.get('/user/:id/locations', (req, res) => {
  const userId = req.params.id;
  const sql = `
    SELECT l.ID_annonce
    FROM location l
    JOIN annonce a ON l.ID_annonce = a.ID_annonce
    WHERE a.ID_utilisateur = ?
  `;
  db.query(sql, [userId], (err, results) => {
    if (err) return res.status(500).json({ success: false });
    res.json({ success: true, locations: results });
  });
});



app.post('/signalement', (req, res) => {
  const { proprieteId, motif } = req.body;

  // Récupérer l'ID de l'utilisateur ni chmata
  const sqlGetAccuse = `
    SELECT ID_utilisateur FROM annonce WHERE ID_annonce = ?
  `;
  db.query(sqlGetAccuse, [proprieteId], (err, results) => {
    if (err || results.length === 0) {
      return res.status(500).json({ success: false, message: "Annonce non trouvée" });
    }
    const ID_utilisateur_accuse = results[0].ID_utilisateur;

    // Insérer le signalement 
    const sqlInsert = `
      INSERT INTO signalement (ID_annonce, motif, ID_utilisateur_accuse, date_signalement)
      VALUES (?, ?, ?, CURDATE())
    `;
    db.query(sqlInsert, [proprieteId, motif, ID_utilisateur_accuse], (err2, result) => {
      if (err2) {
        return res.status(500).json({ success: false, message: "Erreur lors de l'insertion du signalement" });
      }
      res.json({ success: true, message: "Signalement enregistré" });
    });
  });
});



app.get('/admin/signalements', (req, res) => {
  const sql = `
    SELECT 
      s.ID_signalement,
      s.ID_annonce,
      a.titre AS annonce_titre,
      s.motif,
      s.ID_utilisateur_accuse,
      u.nom AS utilisateur_nom,
      u.prenom AS utilisateur_prenom,
      u.email AS utilisateur_email,
      s.date_signalement
    FROM signalement s
    JOIN utilisateur u ON s.ID_utilisateur_accuse = u.ID_utilisateur
    JOIN annonce a ON s.ID_annonce = a.ID_annonce
    ORDER BY s.date_signalement DESC
  `;
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ success: false, message: "Erreur serveur" });
    // Formatage pour le front
    const signalements = results.map(s => ({
      id: s.ID_signalement,
      proprieteId: s.ID_annonce,
      annonceTitre: s.annonce_titre,
      motif: s.motif,
      utilisateur: `${s.utilisateur_nom} ${s.utilisateur_prenom}`,
      utilisateurId: s.ID_utilisateur_accuse,
      utilisateurEmail: s.utilisateur_email,
      date: s.date_signalement
    }));
    res.json({ success: true, signalements });
  });
});

app.delete('/admin/proprietes/:id', (req, res) => {
  const id = req.params.id;
  // Supprimer l'annonce (et éventuellement les dépendances, ex: location, vente, etc.)
  const sql = 'DELETE FROM annonce WHERE ID_annonce = ?';
  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json({ success: false, message: "Erreur lors de la suppression" });
    }
    res.json({ success: true, message: "Annonce supprimée" });
  });
});

app.post('/admin/supprimer-annonce', (req, res) => {
  const { id } = req.body;
  if (!id) return res.status(400).json({ success: false, message: "ID manquant" });

  // Supprimer d'abord dans les tables dépendantes
  const deleteSignalement = 'DELETE FROM signalement WHERE ID_annonce = ?';
  const deleteLocation = 'DELETE FROM location WHERE ID_annonce = ?';
  const deleteVente = 'DELETE FROM vente WHERE ID_annonce = ?';
  const deleteAnnonce = 'DELETE FROM annonce WHERE ID_annonce = ?';

  db.query(deleteSignalement, [id], (err) => {
    if (err) return res.status(500).json({ success: false, message: "Erreur suppression signalement" });
    db.query(deleteLocation, [id], (err) => {
      if (err) return res.status(500).json({ success: false, message: "Erreur suppression location" });
      db.query(deleteVente, [id], (err) => {
        if (err) return res.status(500).json({ success: false, message: "Erreur suppression vente" });
        db.query(deleteAnnonce, [id], (err) => {
          if (err) return res.status(500).json({ success: false, message: "Erreur lors de la suppression de l'annonce" });
          res.json({ success: true, message: "Annonce supprimée" });
        });
      });
    });
  });
});

app.post('/admin/banir-utilisateur/:id', (req, res) => {
  const userId = req.params.id;

  // 1. Récupérer toutes les annonces de l'utilisateur
  const getAnnonces = 'SELECT ID_annonce FROM annonce WHERE ID_utilisateur = ?';
  db.query(getAnnonces, [userId], (err, annonces) => {
    if (err) return res.status(500).json({ success: false, message: "Erreur récupération annonces" });

    // 2. Supprimer toutes les annonces et leurs dépendances
    const annonceIds = annonces.map(a => a.ID_annonce);

    const deleteSignalement = 'DELETE FROM signalement WHERE ID_annonce = ?';
    const deleteLocation = 'DELETE FROM location WHERE ID_annonce = ?';
    const deleteVente = 'DELETE FROM vente WHERE ID_annonce = ?';
    const deleteAnnonce = 'DELETE FROM annonce WHERE ID_annonce = ?';

    // Fonction récursive pour supprimer chaque annonce et ses dépendances
    const deleteNextAnnonce = (index) => {
      if (index >= annonceIds.length) {
        // 3. Supprimer l'utilisateur après avoir supprimé toutes ses annonces
        db.query('DELETE FROM utilisateur WHERE ID_utilisateur = ?', [userId], (err) => {
          if (err) return res.status(500).json({ success: false, message: "Erreur suppression utilisateur" });
          return res.json({ success: true, message: "Utilisateur et annonces supprimés" });
        });
        return;
      }
      const id = annonceIds[index];
      db.query(deleteSignalement, [id], () => {
        db.query(deleteLocation, [id], () => {
          db.query(deleteVente, [id], () => {
            db.query(deleteAnnonce, [id], () => {
              deleteNextAnnonce(index + 1);
            });
          });
        });
      });
    };

    deleteNextAnnonce(0);
  });
});

app.post('/user/:id/rate', (req, res) => {
  const id = req.params.id; // ID_utilisateur_note (celui qu'on note)
  const { userId, rating } = req.body; // userId = ID_utilisateur_qui_note

  if (id == userId) {
    return res.status(400).json({ success: false, message: "Impossible de se noter soi-même" });
  }

  // Vérifier si déjà noté
  const checkSql = 'SELECT * FROM rating WHERE ID_utilisateur_note = ? AND ID_utilisateur_qui_note = ?';
  db.query(checkSql, [id, userId], (err, results) => {
    if (err) return res.status(500).json({ success: false, message: 'Erreur DB' });
    if (results.length > 0) {
      // Update la note
      const updateSql = 'UPDATE rating SET note = ? WHERE ID_utilisateur_note = ? AND ID_utilisateur_qui_note = ?';
      db.query(updateSql, [rating, id, userId], (err2) => {
        if (err2) return res.status(500).json({ success: false, message: 'Erreur update' });
        res.json({ success: true, message: 'Note mise à jour' });
      });
    } else {
      // Insert nouvelle note
      const insertSql = 'INSERT INTO rating (ID_utilisateur_note, ID_utilisateur_qui_note, note) VALUES (?, ?, ?)';
      db.query(insertSql, [id, userId, rating], (err2) => {
        if (err2) return res.status(500).json({ success: false, message: 'Erreur insert' });
        res.json({ success: true, message: 'Note ajoutée' });
      });
    }
  });
});


app.get('/user/:id/ratings', (req, res) => {
  const id = req.params.id;
  const sql = 'SELECT AVG(note) AS average, COUNT(*) AS count FROM rating WHERE ID_utilisateur_note = ?';
  db.query(sql, [id], (err, results) => {
    if (err) return res.status(500).json({ success: false, message: 'Erreur DB' });
    res.json({ success: true, average: results[0].average || 0, count: results[0].count });
  });
});

app.post('/annonce/:id/edit', (req, res) => {
  const annonceId = req.params.id;
  const { titre, description, prix, ville } = req.body;

  const sql = `
    UPDATE annonce a
    JOIN propiete p ON a.ID_prop = p.ID_prop
    SET a.titre = ?, a.description = ?, p.ville = ?, p.prix = ?
    WHERE a.ID_annonce = ?
  `;

  db.query(sql, [titre, description, ville, prix, annonceId], (err, result) => {
    if (err) {
      console.error('Erreur SQL /annonce/:id/edit:', err);
      return res.status(500).json({ success: false, message: "Erreur serveur" });
    }
    res.json({ success: true, message: "Annonce mise à jour avec succès" });
  });
});

app.post('/offre', (req, res) => {
  const { ID_utilisateur, ID_annonce, message, offre } = req.body;

  if (!ID_utilisateur || !ID_annonce || !message || !offre) {
    return res.status(400).json({ success: false, message: "Données manquantes" });
  }

  const insertSql = `
    INSERT INTO offre (ID_utilisateur, ID_annonce, message, statut, date_offre)
    VALUES (?, ?, ?, 'pending', NOW())
  `;
  db.query(insertSql, [ID_utilisateur, ID_annonce, message], (err, result) => {
    if (err) return res.status(500).json({ success: false, message: "Erreur enregistrement" });

    const sql = `
      SELECT a.titre, 
             u1.email AS emailProprio, u1.prenom AS prenomProprio,
             u2.nom AS nomAcheteur, u2.prenom AS prenomAcheteur, u2.email AS emailAcheteur,
             u2.num_tel AS telAcheteur
      FROM annonce a
      JOIN utilisateur u1 ON a.ID_utilisateur = u1.ID_utilisateur
      JOIN utilisateur u2 ON u2.ID_utilisateur = ?
      WHERE a.ID_annonce = ?
    `;
    db.query(sql, [ID_utilisateur, ID_annonce], (err2, results) => {
      if (err2 || results.length === 0) return res.status(500).json({ success: false, message: "Erreur destinataire" });

      const r = results[0];

      // Récupérer la note de l’acheteur
      db.query(
        'SELECT AVG(note) AS note FROM rating WHERE ID_utilisateur_note = ?',
        [ID_utilisateur],
        (err3, noteResult) => {
          const noteValue = noteResult?.[0]?.note;
          const note = (typeof noteValue === 'number' && !isNaN(noteValue))
            ? noteValue.toFixed(1)
            : 'N/A';

          // Charger le template HTML
          const templatePath = path.join(__dirname, 'emailTemplates', 'offreEmail.html');
          fs.readFile(templatePath, 'utf8', (err4, htmlTemplate) => {
            if (err4) return res.status(500).json({ success: false, message: "Erreur chargement template" });

            // Injecter les valeurs
            let htmlContent = htmlTemplate
              .replace(/{{prenomProprio}}/g, r.prenomProprio)
              .replace(/{{titreAnnonce}}/g, r.titre)
              .replace(/{{nomAcheteur}}/g, r.nomAcheteur)
              .replace(/{{prenomAcheteur}}/g, r.prenomAcheteur)
              .replace(/{{emailAcheteur}}/g, r.emailAcheteur)
              .replace(/{{telAcheteur}}/g, r.telAcheteur)
              .replace(/{{noteAcheteur}}/g, note)
              .replace(/{{montant}}/g, parseInt(offre).toLocaleString())
              .replace(/{{messageOffre}}/g, message);

            const mailOptions = {
              from: 'ImmoDZ <laminelizom2@gmail.com>',
              to: r.emailProprio,
              subject: 'Nouvelle offre pour votre annonce',
              html: htmlContent
            };

            transporter.sendMail(mailOptions, (err5, info) => {
              if (err5) return res.status(500).json({ success: false, message: "Erreur envoi email" });
              return res.json({ success: true, message: "Offre envoyée et email notifié" });
            });
          });
        }
      );
    });
  });
});


