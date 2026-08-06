import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart } from 'lucide-react';
import { useFavorites } from '../context/FavoritesContext';

export default function CityDetail() {
  const { cityName } = useParams();
  const navigate = useNavigate();
  const { addFavorite, removeFavorite, isFavorite } = useFavorites();

  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1`)
      .then((res) => res.json())
      .then((data) => {
        if (!data.results || data.results.length === 0) {
          throw new Error('City not found');
        }
        const { latitude, longitude, name } = data.results[0];
        return fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&daily=temperature_2m_max,temperature_2m_min&timezone=auto`);
      })
      .then((res) => res.json())
      .then((data) => {
        setWeather(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [cityName]);

  const fav = isFavorite(cityName);

  return (
    <div style={{ maxWidth: '650px', margin: '0 auto', padding: '0 20px' }}>
      <button onClick={() => navigate(-1)} style={{ display: 'flex', alignItems: 'center', gap: '6px', border: 'none', background: 'none', cursor: 'pointer', marginBottom: '20px', color: '#007bff' }}>
        <ArrowLeft size={18} /> Back
      </button>

      {loading && <p style={{ textAlign: 'center' }}>Loading city weather data...</p>}
      {error && <p style={{ textAlign: 'center', color: '#e74c3c' }}>Error: {error}</p>}

      {!loading && !error && weather && (
        <div style={{ backgroundColor: '#fff', padding: '25px', borderRadius: '12px', border: '1px solid #eee' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
            <h2 style={{ margin: 0, color: '#1E2D3D' }}>{cityName}</h2>
            <button
              onClick={() => fav ? removeFavorite(cityName) : addFavorite(cityName)}
              style={{ padding: '8px 14px', borderRadius: '20px', border: '1px solid #ccc', backgroundColor: '#f9f9f9', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}
            >
              <Heart size={18} color={fav ? '#e74c3c' : '#666'} fill={fav ? '#e74c3c' : 'none'} />
              {fav ? 'Saved' : 'Add to Favorites'}
            </button>
          </div>

          <div style={{ fontSize: '42px', fontWeight: 'bold', color: '#007bff', marginBottom: '10px' }}>
            {weather.current_weather.temperature}°C
          </div>
          <p style={{ color: '#666' }}>Wind Speed: {weather.current_weather.windspeed} km/h</p>

          <h4 style={{ marginTop: '25px', marginBottom: '10px' }}>Forecast</h4>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))', gap: '10px' }}>
            {weather.daily.time.slice(0, 5).map((date, idx) => (
              <div key={date} style={{ padding: '10px', backgroundColor: '#f8f9fa', borderRadius: '8px', textAlign: 'center' }}>
                <small style={{ color: '#777' }}>{date}</small>
                <div style={{ color: '#e74c3c', marginTop: '4px' }}>{weather.daily.temperature_2m_max[idx]}°C</div>
                <div style={{ color: '#007bff' }}>{weather.daily.temperature_2m_min[idx]}°C</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}