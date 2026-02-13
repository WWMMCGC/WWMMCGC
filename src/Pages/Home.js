// src/Pages/Home.js
import React, { useEffect, useState } from 'react';
import { supabase } from '../supabaseClient';
import Sidebar from '../Components/Sidebar';
import { useNavigate } from 'react-router-dom';

export default function Home() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState(null);
  const [followersCount, setFollowersCount] = useState(0);
  const [followingCount, setFollowingCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProfile = async () => {
      setLoading(true);
      try {
        const { data: { user } } = await supabase.auth.getUser();

        if (!user) {
          navigate('/');
          return;
        }

        const { data } = await supabase
          .from('igd')
          .select('*')
          .eq('user_id', user.id)
          .single();

        setProfile(data);

        await fetchFollowCounts(user.id);

      } catch (err) {
        console.error('Error loading profile:', err.message);
      }
      setLoading(false);
    };

    const fetchFollowCounts = async (userId) => {
      try {
        const { count: followers } = await supabase
          .from("followers")
          .select("*", { count: "exact", head: true })
          .eq("following_id", userId);

        const { count: following } = await supabase
          .from("followers")
          .select("*", { count: "exact", head: true })
          .eq("follower_id", userId);

        setFollowersCount(followers || 0);
        setFollowingCount(following || 0);
      } catch (err) {
        console.error('Error fetching follow counts:', err.message);
      }
    };

    loadProfile();
  }, [navigate]);

  if (loading)
    return (
      <div style={{ display: 'flex', background: '#020617', minHeight: '100vh' }}>
        <Sidebar />
        <div style={{ flex: 1, padding: '40px', color: 'white' }}>
          Loading dashboard...
        </div>
      </div>
    );

  return (
    <div style={{ display: 'flex', background: '#020617', minHeight: '100vh' }}>
      <Sidebar />

      <div style={{ flex: 1, padding: '40px', color: 'white' }}>
        <h1 style={{ marginBottom: '30px' }}>Dashboard</h1>

        {profile ? (
          <div
            style={{
              background: '#0f172a',
              padding: '30px',
              borderRadius: '16px',
              boxShadow: '0 15px 40px rgba(0,0,0,0.4)',
              maxWidth: '900px'
            }}
          >
            {/* Profile Section */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '30px' }}>
              {profile.avatar_url && (
                <img
                  src={profile.avatar_url}
                  alt="Avatar"
                  style={{
                    width: '130px',
                    height: '130px',
                    borderRadius: '50%',
                    objectFit: 'cover',
                    border: '3px solid #38bdf8'
                  }}
                />
              )}

              <div>
                <h2 style={{ marginBottom: '10px' }}>{profile.avatarName}</h2>
                <p><strong>Rank:</strong> {profile.rank}</p>
                <p><strong>Clan:</strong> {profile.clan}</p>
                <p><strong>Tokens:</strong> {profile.token}</p>
              </div>
            </div>

            {/* Stats Section */}
            <div
              style={{
                display: 'flex',
                gap: '20px',
                marginTop: '40px'
              }}
            >
              <div
                style={{
                  flex: 1,
                  background: '#1e293b',
                  padding: '20px',
                  borderRadius: '12px',
                  textAlign: 'center'
                }}
              >
                <h2 style={{ color: '#38bdf8' }}>{followersCount}</h2>
                <p>Followers</p>
              </div>

              <div
                style={{
                  flex: 1,
                  background: '#1e293b',
                  padding: '20px',
                  borderRadius: '12px',
                  textAlign: 'center'
                }}
              >
                <h2 style={{ color: '#38bdf8' }}>{followingCount}</h2>
                <p>Following</p>
              </div>
            </div>
          </div>
        ) : (
          <div
            style={{
              background: '#0f172a',
              padding: '30px',
              borderRadius: '16px',
              boxShadow: '0 15px 40px rgba(0,0,0,0.4)',
              maxWidth: '600px'
            }}
          >
            <p>No profile found. Go to Profile and create one.</p>
          </div>
        )}
      </div>
    </div>
  );
}
