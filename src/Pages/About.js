import React from 'react';
import Sidebar from '../Components/Sidebar';

export default function About() {
  return (
    <div style={{ display: 'flex', background: '#020617', minHeight: '100vh', color: 'white' }}>
      <Sidebar />

      <div style={{ flex: 1, padding: '40px' }}>
        <h1>About WWMMCGC</h1>

        <div style={{ marginTop: '20px', lineHeight: '1.6' }}>
          <h3>What is WWMMCGC?</h3>
          <p>
            WWMMCGC (World Wide Mini Militia Classic Global Community) is a global
            gaming community built to connect Mini Militia players worldwide.
            It provides a platform for players to showcase their profiles,
            follow other gamers, and build strong competitive clans.
          </p>

          <h3 style={{ marginTop: '25px' }}>Our Mission</h3>
          <p>
            To unite Mini Militia players across the globe and create
            a competitive, respectful, and fun environment for everyone.
          </p>

          <h3 style={{ marginTop: '25px' }}>Our Vision</h3>
          <p>
            To become the largest and most organized Mini Militia
            community platform and expand into other competitive gaming networks.
          </p>
        </div>
      </div>
    </div>
  );
}
