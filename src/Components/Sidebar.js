import React, { useEffect, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { supabase } from '../supabaseClient';

export default function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  const [collapsed, setCollapsed] = useState(false);
  const [userEmail, setUserEmail] = useState('');
  const [avatarUrl, setAvatarUrl] = useState(null);

  useEffect(() => {
    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser();
      if (user) {
        setUserEmail(user.email);

        const { data } = await supabase
          .from('igd')
          .select('avatar_url')
          .eq('user_id', user.id)
          .single();

        if (data?.avatar_url) setAvatarUrl(data.avatar_url);
      }
    };

    getUser();
  }, []);

  const menuItem = (label, path, icon) => (
    <div
      onClick={() => navigate(path)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        padding: '10px',
        borderRadius: '8px',
        cursor: 'pointer',
        background:
          location.pathname === path ? '#1e293b' : 'transparent',
        transition: '0.2s'
      }}
    >
      <span>{icon}</span>
      {!collapsed && <span>{label}</span>}
    </div>
  );

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/');
  };

  return (
    <div
      style={{
        width: collapsed ? '70px' : '240px',
        background: '#0f172a',
        color: 'white',
        height: '100vh',
        padding: '20px 10px',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        transition: 'width 0.3s ease'
      }}
    >
      {/* Top Section */}
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          {!collapsed && <h3>WWMMCGC</h3>}
          <button
            onClick={() => setCollapsed(!collapsed)}
            style={{
              background: 'transparent',
              border: 'none',
              color: 'white',
              cursor: 'pointer',
              fontSize: '18px'
            }}
          >
            ☰
          </button>
        </div>

        <div style={{ marginTop: '30px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
          {menuItem('Dashboard', '/home', '🏠')}
          {menuItem('Profile', '/profile', '👤')}
          {menuItem('Players', '/players', '🎮')}
          {menuItem('Clan', '/clan', '🛡')}
          {menuItem('About', '/about', '📘')}
          {menuItem('Legal', '/legal', '📄')}
          {menuItem('Settings', '/settings', '⚙')}
        </div>

        <div
          onClick={handleLogout}
          style={{
            marginTop: '20px',
            padding: '10px',
            cursor: 'pointer',
            borderRadius: '8px',
            color: '#f87171'
          }}
        >
          🚪 {!collapsed && 'Logout'}
        </div>
      </div>

      {/* Bottom User */}
      <div
        style={{
          borderTop: '1px solid #1e293b',
          paddingTop: '15px',
          display: 'flex',
          alignItems: 'center',
          gap: '10px'
        }}
      >
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt="avatar"
            style={{
              width: '35px',
              height: '35px',
              borderRadius: '50%',
              objectFit: 'cover'
            }}
          />
        ) : (
          <div
            style={{
              width: '35px',
              height: '35px',
              borderRadius: '50%',
              background: '#334155',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontWeight: 'bold'
            }}
          >
            {userEmail?.charAt(0).toUpperCase()}
          </div>
        )}

        {!collapsed && (
          <div style={{ fontSize: '12px', wordBreak: 'break-all' }}>
            {userEmail}
          </div>
        )}
      </div>
    </div>
  );
}
