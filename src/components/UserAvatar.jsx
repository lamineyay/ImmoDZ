import React from 'react';
import { getUserInitial } from '../utils/getUserInitial';

// Utilisation : <UserAvatar size={56} />
export default function UserAvatar({ size = 56, style = {} }) {
  let initials = '?';
  try {
    const user = JSON.parse(localStorage.getItem('user'));
    if (user) {
      initials = getUserInitial(user);
    }
  } catch {
    // Ignorer l'erreur de parsing JSON
  }

  return (
    <div
      className="rounded-circle bg-warning d-flex align-items-center justify-content-center"
      style={{
        width: size,
        height: size,
        fontSize: size / 2,
        color: '#fff',
        fontWeight: 'bold',
        objectFit: 'cover',
        userSelect: 'none',
        border: '2px solid #F4B400',
        ...style
      }}
    >
      {initials}
    </div>
  );
}
