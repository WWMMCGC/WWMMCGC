import React, { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';
import Sidebar from '../Components/Sidebar';

export default function Clan() {
  const [clans, setClans] = useState([]);
  const [selectedClan, setSelectedClan] = useState(null);

  useEffect(() => {
    const loadClans = async () => {
      const { data } = await supabase
        .from('clans')
        .select('*');

      setClans(data);
    };

    loadClans();
  }, []);

  return (
    <div style={{ display: 'flex', background: '#020617', minHeight: '100vh' }}>
      <Sidebar />

      <div style={{ flex: 1, padding: '40px', color: 'white' }}>
        <h1>Clans</h1>

        {!selectedClan && clans.map(clan => (
          <div
            key={clan.id}
            onClick={() => setSelectedClan(clan)}
            style={{
              background: '#0f172a',
              padding: '15px',
              borderRadius: '10px',
              marginBottom: '15px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '10px'
            }}
          >
            {clan.icon_url && (
              <img
                src={clan.icon_url}
                alt="icon"
                style={{
                  width: '40px',
                  height: '40px',
                  borderRadius: '50%',
                  objectFit: 'cover'
                }}
              />
            )}
            <h3>{clan.name}</h3>
          </div>
        ))}

        {selectedClan && (
          <div style={{
            background: '#0f172a',
            padding: '20px',
            borderRadius: '10px'
          }}>
            <button onClick={() => setSelectedClan(null)}>
              ← Back
            </button>

            <h2>{selectedClan.name}</h2>
            <p><strong>Leader:</strong> {selectedClan.leader_name}</p>

            <p>
              <strong>About:</strong> {selectedClan.about}
            </p>

            <p>
              <a
                href={selectedClan.whatsapp_link}
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#22d3ee' }}
              >
                Join WhatsApp Group
              </a>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
