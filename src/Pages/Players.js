// src/Pages/Players.js
import React, { useEffect, useState } from 'react';
import Sidebar from '../Components/Sidebar';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../supabaseClient';

export default function Players() {
  const navigate = useNavigate();
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPlayers = async () => {
      setLoading(true);
      try {
        const { data, error } = await supabase
          .from('igd')
          .select('*');

        if (!error) setPlayers(data);
      } catch (err) {
        console.error(err.message);
      }
      setLoading(false);
    };

    fetchPlayers();
  }, []);

  if (loading)
    return (
      <div style={{ display: 'flex', background: '#020617', minHeight: '100vh' }}>
        <Sidebar />
        <div style={{ flex: 1, padding: '40px', color: 'white' }}>
          Loading players...
        </div>
      </div>
    );

  return (
    <div style={{ display: 'flex', background: '#020617', minHeight: '100vh' }}>
      <Sidebar />

      <div style={{ flex: 1, padding: '40px', color: 'white' }}>
        <h1 style={{ marginBottom: '30px' }}>Players</h1>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
            gap: '20px'
          }}
        >
          {players.map(player => (
            <div
              key={player.user_id}
              onClick={() => navigate(`/players/${player.user_id}`)}
              style={{
                background: '#0f172a',
                padding: '20px',
                borderRadius: '16px',
                textAlign: 'center',
                cursor: 'pointer',
                transition: '0.3s',
                boxShadow: '0 10px 25px rgba(0,0,0,0.3)'
              }}
              onMouseEnter={e => e.currentTarget.style.transform = 'translateY(-5px)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'translateY(0)'}
            >
              <img
                src={player.avatar_url || "https://i.pravatar.cc/150"}
                alt={player.avatarName}
                style={{
                  width: '80px',
                  height: '80px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '3px solid #38bdf8'
                }}
              />
              <h3 style={{ marginTop: '15px' }}>{player.avatarName}</h3>
              <p style={{ fontSize: '14px', opacity: 0.7 }}>
                {player.rank}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
