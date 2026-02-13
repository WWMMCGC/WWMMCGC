// src/Pages/PlayerProfile.js
import React, { useEffect, useState } from 'react';
import Sidebar from '../Components/Sidebar';
import { useParams } from 'react-router-dom';
import { supabase } from '../supabaseClient';

export default function PlayerProfile() {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProfile = async () => {
      setLoading(true);
      const { data } = await supabase
        .from('igd')
        .select('*')
        .eq('user_id', id)
        .single();

      setProfile(data);
      setLoading(false);
    };

    fetchProfile();
  }, [id]);

  if (loading)
    return (
      <div style={{ display: 'flex', background: '#020617', minHeight: '100vh' }}>
        <Sidebar />
        <div style={{ flex: 1, padding: '40px', color: 'white' }}>
          Loading profile...
        </div>
      </div>
    );

  if (!profile)
    return (
      <div style={{ display: 'flex', background: '#020617', minHeight: '100vh' }}>
        <Sidebar />
        <div style={{ flex: 1, padding: '40px', color: 'white' }}>
          Profile not found.
        </div>
      </div>
    );

  return (
    <div style={{ display: 'flex', background: '#020617', minHeight: '100vh' }}>
      <Sidebar />

      <div style={{ flex: 1, padding: '40px', color: 'white' }}>
        <div
          style={{
            background: '#0f172a',
            padding: '40px',
            borderRadius: '18px',
            maxWidth: '850px',
            boxShadow: '0 12px 30px rgba(0,0,0,0.4)'
          }}
        >
          {/* Header */}
          <div style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
            <img
              src={profile.avatar_url || 'https://i.pravatar.cc/150'}
              alt={profile.avatarName}
              style={{
                width: '140px',
                height: '140px',
                borderRadius: '50%',
                objectFit: 'cover',
                border: '3px solid #38bdf8'
              }}
            />

            <div>
              <h1 style={{ marginBottom: '8px' }}>{profile.avatarName}</h1>
              <p style={{ opacity: 0.85 }}>Rank: {profile.rank}</p>
              <p style={{ opacity: 0.85 }}>Clan: {profile.clan}</p>
              <p style={{ opacity: 0.85 }}>Tokens: {profile.token}</p>
            </div>
          </div>

          {/* Placeholder for follow button */}
          <div style={{ marginTop: '30px' }}>
            {/* Follow / Unfollow button already works — plug here */}
          </div>
        </div>
      </div>
    </div>
  );
}
