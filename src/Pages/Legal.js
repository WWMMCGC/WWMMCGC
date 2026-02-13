import React from 'react';
import Sidebar from '../Components/Sidebar';

export default function Legal() {
  return (
    <div style={{ display: 'flex', background: '#020617', minHeight: '100vh', color: 'white' }}>
      <Sidebar />

      <div style={{ flex: 1, padding: '40px' }}>
        <h1>Legal Information</h1>

        <div style={{ marginTop: '20px', lineHeight: '1.6' }}>

          <h3>Terms & Conditions</h3>
          <p>
            By using WWMMCGC, you agree to respect other players,
            avoid abusive behavior, and not misuse the platform.
            Any violation may result in account suspension.
          </p>

          <h3 style={{ marginTop: '25px' }}>Privacy Policy</h3>
          <p>
            We collect basic account information such as email,
            profile details, and follow relationships.
            Your data is securely stored using Supabase.
            We do not sell or share your personal information.
          </p>

          <h3 style={{ marginTop: '25px' }}>Help & Support</h3>
          <p>
            If you experience any issues, bugs, or need assistance,
            please contact support at:
          </p>

          <p style={{ marginTop: '10px', fontWeight: 'bold' }}>
            support@wwmmcgc.com
          </p>

        </div>
      </div>
    </div>
  );
}
