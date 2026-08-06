import React from 'react';
import { NavLink } from 'react-router-dom';
import { CloudSun, Heart, Home } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';

export default function Navbar() {
  const { favorites } = useFavorites();

  const navStyle = ({ isActive }) => ({
    color: isActive ? '#007bff' : '#555',
    textDecoration: 'none',
    fontWeight: isActive ? 'bold' : 'normal',
    display: 'flex',
    alignItems: 'center',
    gap: '5px'
  });

  return (
    <nav style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '15px 30px',
      backgroundColor: '#ffffff',
      boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
      marginBottom: '30px'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '20px', fontWeight: 'bold', color: '#1E2D3D' }}>
        <CloudSun color="#007bff" size={28} /> WeatherDash v2
      </div>

      <div style={{ display: 'flex', gap: '20px' }}>
        <NavLink to="/" style={navStyle}>
          <Home size={18} /> Home
        </NavLink>
        <NavLink to="/favorites" style={navStyle}>
          <Heart size={18} /> Favorites ({favorites.length})
        </NavLink>
      </div>
    </nav>
  );
}