// src/pages/Profile.js
import React, { useState, useEffect } from 'react';
import { supabase } from '../supabaseClient';
import Sidebar from '../Components/Sidebar';
import { useNavigate } from 'react-router-dom';

export default function Profile() {
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [igd, setIGD] = useState({
    avatarName: '',
    rank: '',
    token: '',
    clan: '',
    avatar_url: ''
  });

  const [personal, setPersonal] = useState({
    fullName: '',
    country: '',
    phone: '',
    dob: ''
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);

  const ranks = ['Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond'];
  const clans = ['Clan A', 'Clan B', 'Clan C'];
  const countries = ['Nigeria', 'USA', 'UK', 'India'];

  // =============================
  // LOAD USER
  // =============================
  useEffect(() => {
    const fetchUser = async () => {
      const { data: { user: sessionUser } } = await supabase.auth.getUser();

      if (!sessionUser) {
        navigate('/');
        return;
      }

      setUser(sessionUser);
      await fetchProfile(sessionUser.id);
    };

    fetchUser();
  }, [navigate]);

  // =============================
  // FETCH PROFILE DATA
  // =============================
  async function fetchProfile(uid) {
    setLoading(true);

    const { data: igdData } = await supabase
      .from('igd')
      .select('*')
      .eq('user_id', uid)
      .single();

    if (igdData) setIGD(igdData);

    const { data: personalData } = await supabase
      .from('personal')
      .select('*')
      .eq('user_id', uid)
      .single();

    if (personalData) setPersonal(personalData);

    setLoading(false);
  }

  // =============================
  // AVATAR UPLOAD
  // =============================
  async function handleAvatarUpload(e) {
    const file = e.target.files[0];
    if (!file || !user) return;

    const fileName = `${user.id}-${Date.now()}`;

    const { error } = await supabase.storage
      .from('avatars')
      .upload(fileName, file);

    if (error) {
      console.error(error);
      alert("Upload failed");
      return;
    }

    const { data } = supabase.storage
      .from('avatars')
      .getPublicUrl(fileName);

    setIGD(prev => ({ ...prev, avatar_url: data.publicUrl }));

    alert("Avatar uploaded!");
  }

  // =============================
  // VALIDATION
  // =============================
  function validate() {
    let newErrors = {};

    if (!igd.avatarName) newErrors.avatarName = 'Required';
    if (!igd.rank) newErrors.rank = 'Required';
    if (!igd.token) newErrors.token = 'Required';
    if (!igd.clan) newErrors.clan = 'Required';

    if (!personal.fullName) newErrors.fullName = 'Required';
    if (!personal.country) newErrors.country = 'Required';
    if (!personal.phone) newErrors.phone = 'Required';
    if (!personal.dob) newErrors.dob = 'Required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }

  // =============================
  // SAVE PROFILE
  // =============================
  async function handleSave() {
    if (!validate()) return;

    await supabase.from('igd').upsert({ ...igd, user_id: user.id });
    await supabase.from('personal').upsert({ ...personal, user_id: user.id });

    alert('Profile saved successfully!');
  }

  if (loading) return <div>Loading...</div>;

  return (
    <div style={{ display: 'flex', background: '#020617', minHeight: '100vh' }}>
      <Sidebar />

      <div style={{ flex: 1, padding: '40px', color: 'white' }}>
        <h1>Profile</h1>

        {/* In-Game Details */}
        <section style={{ marginBottom: '30px' }}>
          <h2>In-Game Details</h2>

          <input
            placeholder="Avatar Name"
            value={igd.avatarName}
            onChange={e => setIGD({ ...igd, avatarName: e.target.value })}
          />
          {errors.avatarName && <span style={{ color: 'red' }}>{errors.avatarName}</span>}

          <br /><br />

          <input
            type="file"
            accept="image/*"
            onChange={handleAvatarUpload}
          />

          {igd.avatar_url && (
            <div style={{ marginTop: '10px' }}>
              <img
                src={igd.avatar_url}
                alt="Avatar"
                style={{ width: '100px', borderRadius: '50%' }}
              />
            </div>
          )}

          <br />

          <select
            value={igd.rank}
            onChange={e => setIGD({ ...igd, rank: e.target.value })}
          >
            <option value="">Select Rank</option>
            {ranks.map(r => <option key={r} value={r}>{r}</option>)}
          </select>

          <br /><br />

          <input
            placeholder="Token"
            value={igd.token}
            onChange={e => setIGD({ ...igd, token: e.target.value })}
          />

          <br /><br />

          <select
            value={igd.clan}
            onChange={e => setIGD({ ...igd, clan: e.target.value })}
          >
            <option value="">Select Clan</option>
            {clans.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
        </section>

        {/* Personal Details */}
        <section>
          <h2>Personal Details (Private)</h2>

          <input
            placeholder="Full Name"
            value={personal.fullName}
            onChange={e => setPersonal({ ...personal, fullName: e.target.value.toUpperCase() })}
          />

          <br /><br />

          <select
            value={personal.country}
            onChange={e => setPersonal({ ...personal, country: e.target.value })}
          >
            <option value="">Select Country</option>
            {countries.map(c => <option key={c} value={c}>{c}</option>)}
          </select>

          <br /><br />

          <input
            placeholder="Phone Number"
            value={personal.phone}
            onChange={e => setPersonal({ ...personal, phone: e.target.value })}
          />

          <br /><br />

          <input
            type="date"
            value={personal.dob}
            onChange={e => setPersonal({ ...personal, dob: e.target.value })}
          />
        </section>

        <br />

        <button
          onClick={handleSave}
          style={{ padding: '10px 20px' }}
        >
          Save Profile
        </button>
      </div>
    </div>
  );
}
