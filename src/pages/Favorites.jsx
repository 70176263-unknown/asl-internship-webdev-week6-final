import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Trash2, ExternalLink } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';

export default function Favorites() {
  const { favorites, removeFavorite } = useFavorites();
  const navigate = useNavigate();

  return (
    <div style={{ maxWidth: '650px', margin: '0 auto', padding: '0 20px' }}>
      <h2 style={{ color: '#1E2D3D', marginBottom: '20px' }}>Saved Favorites</h2>

      {favorites.length === 0 ? (
        <p style={{ color: '#777' }}>No favorite cities saved yet. Go back home and add some!</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {favorites.map((city) => (
            <div key={city} style={{ padding: '15px 20px', backgroundColor: '#fff', borderRadius: '10px', border: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '18px', fontWeight: 'bold', color: '#1E2D3D' }}>{city}</span>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  onClick={() => navigate(`/city/${city}`)}
                  style={{ padding: '8px 12px', border: 'none', backgroundColor: '#007bff', color: '#fff', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
                >
                  View <ExternalLink size={14} />
                </button>
                <button
                  onClick={() => removeFavorite(city)}
                  style={{ padding: '8px 12px', border: 'none', backgroundColor: '#ffebee', color: '#e74c3c', borderRadius: '6px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}