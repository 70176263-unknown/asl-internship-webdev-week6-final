import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Heart } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';

export default function Home() {
  const [query, setQuery] = useState('');
  const navigate = useNavigate();
  const { favorites, addFavorite, removeFavorite, isFavorite } = useFavorites();

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) {
      navigate(`/city/${encodeURIComponent(query.trim())}`);
    }
  };

  const defaultCities = ['Lahore', 'Karachi', 'Islamabad', 'London', 'Tokyo'];

  return (
    <div style={{ maxWidth: '700px', margin: '0 auto', padding: '0 20px' }}>
      <h1 style={{ textAlign: 'center', color: '#1E2D3D', marginBottom: '10px' }}>
        Search Weather Details
      </h1>
      <p style={{ textAlign: 'center', color: '#666', marginBottom: '25px' }}>
        Explore live weather forecasts and add cities to your global favorites.
      </p>

      <form onSubmit={handleSearch} style={{ display: 'flex', gap: '10px', marginBottom: '30px' }}>
        <input
          type="text"
          placeholder="Enter city name..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          style={{ flex: 1, padding: '12px 16px', fontSize: '16px', borderRadius: '8px', border: '1px solid #ccc' }}
        />
        <button type="submit" style={{ padding: '12px 24px', backgroundColor: '#1E2D3D', color: '#fff', border: 'none', borderRadius: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
          <Search size={18} /> Search
        </button>
      </form>

      <h3>Popular Cities</h3>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px', marginTop: '15px' }}>
        {defaultCities.map((cityName) => (
          <div key={cityName} style={{ padding: '15px', backgroundColor: '#fff', borderRadius: '10px', border: '1px solid #eee', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ cursor: 'pointer', fontWeight: 'bold', color: '#1E2D3D', display: 'flex', alignItems: 'center', gap: '6px' }} onClick={() => navigate(`/city/${cityName}`)}>
              <MapPin size={16} color="#007bff" /> {cityName}
            </span>
            <button
              onClick={() => isFavorite(cityName) ? removeFavorite(cityName) : addFavorite(cityName)}
              style={{ background: 'none', border: 'none', cursor: 'pointer' }}
            >
              <Heart size={20} color={isFavorite(cityName) ? '#e74c3c' : '#ccc'} fill={isFavorite(cityName) ? '#e74c3c' : 'none'} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}