import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import MesProperties from './pages/MesProperties';
import Proprietes from './pages/Proprietes';
import AddProperty from './pages/AddProperty';
import EditProperty from './pages/EditProperty';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Home from './pages/Home';
import Signup from "./pages/Sign-up";
import DashboardAdmin from './pages/DashboardAdmin';
import LoginAdmin from './pages/LoginAdmin';

function App() {
  const isAuthenticated = localStorage.getItem('isLoggedIn') === 'true';

  // Composant pour les routes protégées
  const ProtectedRoute = ({ children }) => {
    if (!isAuthenticated) {
      return <Navigate to="/login" replace />;
    }

    return (
      <div className="app">
        {children}
      </div>
    );
  };

  return (
    <Routes>
      {/* Routes publiques */}
      <Route path="/home" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/proprietes" element={<Proprietes />} />
      <Route path="/LoginAdmin" element={<LoginAdmin />} />
      <Route path="/dashboardAdmin" element={<DashboardAdmin />} />
      
    

      {/* Routes protégées */}
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />

        

      <Route
        path="/mes-properties"
        element={
          <ProtectedRoute>
            <MesProperties />
          </ProtectedRoute>
        }
      />
      
      <Route
        path="/properties/add"
        element={
          <ProtectedRoute>
            <AddProperty />
          </ProtectedRoute>
        }
      />
      <Route
        path="/properties/edit/:id"
        element={
          <ProtectedRoute>
            <EditProperty />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />
      <Route
        path="/settings"
        element={
          <ProtectedRoute>
            <Settings />
          </ProtectedRoute>
        }
      />
      <Route
        path="/profile/:id"
        element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        }
      />

      {/* Redirections */}
      <Route path="/" element={<Navigate to={isAuthenticated ? "/dashboard" : "/home"} replace />} />
      <Route path="*" element={<Navigate to={isAuthenticated ? "/dashboard" : "/home"} replace />} />
    </Routes>
  );
}

export default App;
