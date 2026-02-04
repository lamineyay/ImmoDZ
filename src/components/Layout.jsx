import React from 'react';
import Sidebar from './Sidebar';

export default function Layout({ children }) {
  return (
    <div style={{ 
      display: 'flex',
      backgroundColor: "#181C23",
      minHeight: "100vh",
      color: "white"
    }}>
      <Sidebar />
      <main style={{ 
        marginLeft: "250px",
        width: "calc(100% - 250px)",
        minHeight: "100vh",
        padding: "20px",
        backgroundColor: "#181C23"
      }}>
        {children}
      </main>
    </div>
  );
}