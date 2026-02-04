# 🏠 ImmoDZ - Plateforme Immobilière

![React](https://img.shields.io/badge/React-19.1.0-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-Latest-646CFF?logo=vite)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3.6-7952B3?logo=bootstrap)
![Express](https://img.shields.io/badge/Express-5.1.0-000000?logo=express)
![MySQL](https://img.shields.io/badge/MySQL-Database-4479A1?logo=mysql)

## 📋 Description

**ImmoDZ** est une plateforme immobilière développée dans le cadre d'un **projet de fin de cycle scolaire**. Cette application web permet aux utilisateurs de consulter, publier et gérer des annonces immobilières en Algérie.

### ✨ Fonctionnalités principales

- 🔐 **Authentification** : Inscription et connexion des utilisateurs
- 🏡 **Gestion des propriétés** : Ajouter, modifier et supprimer des annonces
- 🔍 **Recherche et filtrage** : Rechercher des propriétés selon différents critères
- 📧 **Notifications par email** : Envoi automatique d'emails de bienvenue et de confirmation
- 👤 **Profil utilisateur** : Gestion du profil et des paramètres
- 🛠️ **Dashboard Admin** : Interface d'administration pour gérer la plateforme
- 📱 **Design responsive** : Interface moderne et adaptée à tous les écrans

---

## ⚠️ AVERTISSEMENT DE SÉCURITÉ

> **🚨 IMPORTANT : Ce projet est un projet scolaire à but éducatif uniquement !**
>
> - ❌ Les API **ne sont PAS sécurisées**
> - ❌ Les mots de passe sont stockés **en clair** dans la base de données
> - ❌ Pas de protection CSRF, XSS, ou injection SQL avancée
> - ❌ Les clés d'API et identifiants sont exposés dans le code
> - ❌ Pas d'authentification JWT ou système de tokens sécurisé
>
> **⛔ NE PAS utiliser en production ! Ce code est destiné uniquement à des fins d'apprentissage.**

---

## 🛠️ Technologies utilisées

### Frontend
| Technologie | Description |
|-------------|-------------|
| [React 19](https://react.dev/) | Bibliothèque UI |
| [Vite](https://vitejs.dev/) | Build tool rapide |
| [Bootstrap 5](https://getbootstrap.com/) | Framework CSS |
| [Mantine](https://mantine.dev/) | Composants UI React |
| [Framer Motion](https://www.framer.com/motion/) | Animations |
| [React Parallax](https://www.npmjs.com/package/react-parallax) | Effets parallax |
| [React Scroll](https://www.npmjs.com/package/react-scroll) | Navigation smooth scroll |
| [React Router DOM](https://reactrouter.com/) | Routing |

### Backend
| Technologie | Description |
|-------------|-------------|
| [Express.js 5](https://expressjs.com/) | Framework serveur Node.js |
| [MySQL2](https://www.npmjs.com/package/mysql2) | Driver MySQL |
| [Nodemailer](https://nodemailer.com/) | Envoi d'emails |
| [Multer](https://www.npmjs.com/package/multer) | Upload de fichiers |
| [CORS](https://www.npmjs.com/package/cors) | Cross-Origin Resource Sharing |

---

## 📁 Structure du projet

```
Projet-Fin-cycle/
├── 📂 backend/
│   ├── 📂 emailTemplates/     # Templates HTML pour emails
│   ├── 📂 uploads/            # Images uploadées
│   ├── 📄 index.js            # Serveur Express
│   ├── 📄 package.json
│   └── 📄 sql7780941.sql      # Script de base de données
├── 📂 public/
│   └── 📄 vite.svg
├── 📂 src/
│   ├── 📂 assets/             # Images et ressources
│   ├── 📂 components/         # Composants React réutilisables
│   │   ├── Header.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── PropertyCard.jsx
│   │   ├── ContactForm.jsx
│   │   └── ...
│   ├── 📂 pages/              # Pages de l'application
│   │   ├── Home.jsx
│   │   ├── Login.jsx
│   │   ├── Sign-up.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Proprietes.jsx
│   │   ├── AddProperty.jsx
│   │   └── ...
│   ├── 📂 utils/              # Utilitaires
│   ├── 📄 App.jsx             # Composant principal
│   └── 📄 main.jsx            # Point d'entrée
├── 📄 index.html
├── 📄 package.json
├── 📄 vite.config.js
└── 📄 README.md
```

---

## 🚀 Installation et démarrage

### Prérequis

- [Node.js](https://nodejs.org/) (v18 ou supérieur)
- [npm](https://www.npmjs.com/) ou [yarn](https://yarnpkg.com/)

### 1️⃣ Cloner le repository

```bash
git clone https://github.com/votre-username/immo-dz.git
cd immo-dz
```

### 2️⃣ Installation des dépendances Frontend

```bash
npm install
```

### 3️⃣ Installation des dépendances Backend

```bash
cd backend
npm install
cd ..
```

### 4️⃣ Démarrer le Backend

```bash
cd backend
node index.js
```

Le serveur backend démarrera sur `http://localhost:3000`

### 5️⃣ Démarrer le Frontend (dans un nouveau terminal)

```bash
npm run dev
```

L'application sera accessible sur `http://localhost:5173`

---

## 📜 Scripts disponibles

### Frontend

| Commande | Description |
|----------|-------------|
| `npm run dev` | Démarre le serveur de développement |
| `npm run build` | Compile l'application pour la production |
| `npm run preview` | Prévisualise la build de production |
| `npm run lint` | Vérifie le code avec ESLint |

### Backend

| Commande | Description |
|----------|-------------|
| `node index.js` | Démarre le serveur Express |

---

## 🗄️ Base de données

Le projet utilise une base de données MySQL hébergée. Le fichier `backend/sql7780941.sql` contient le script de création des tables.

### Tables principales :
- `utilisateur` - Informations des utilisateurs
- `propriete` - Annonces immobilières
- `admin` - Administrateurs de la plateforme

---

## 📸 Captures d'écran

*À ajouter : captures d'écran de l'application*

---

## 👥 Contributeurs

Ce projet a été réalisé dans le cadre d'un projet de fin de cycle.

---

## 📄 Licence

Ce projet est destiné à un usage éducatif uniquement. Aucune licence commerciale n'est accordée.

---

## 📞 Contact

Pour toute question concernant ce projet scolaire, veuillez contacter les auteurs via les canaux académiques appropriés.

---

<p align="center">
  <strong>🎓 Projet de Fin de Cycle - 2025</strong>
</p>

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
