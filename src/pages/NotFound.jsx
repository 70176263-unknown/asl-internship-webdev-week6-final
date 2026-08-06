import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div style={{ textAlign: 'center', marginTop: '60px' }}>
      <h1 style={{ fontSize: '72px', color: '#e74c3c', margin: 0 }}>404</h1>
      <h2 style={{ color: '#1E2D3D' }}>Page Not Found</h2>
      <p style={{ color: '#666', marginBottom: '20px' }}>The URL you are looking for does not exist.</p>
      <Link to="/" style={{ padding: '10px 20px', backgroundColor: '#1E2D3D', color: '#fff', textDecoration: 'none', borderRadius: '6px' }}>
        Return to Home
      </Link>
    </div>
  );
}