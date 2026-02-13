import React, { useEffect, useState } from 'react';
import Sidebar from '../Components/Sidebar';

export default function Settings() {

  const [theme, setTheme] = useState(localStorage.getItem("theme") || "dark");
  const [language, setLanguage] = useState(localStorage.getItem("language") || "English");

  useEffect(() => {
    localStorage.setItem("theme", theme);
    document.body.style.background = theme === "dark" ? "#020617" : "#f1f5f9";
    document.body.style.color = theme === "dark" ? "white" : "black";
  }, [theme]);

  useEffect(() => {
    localStorage.setItem("language", language);
  }, [language]);

  return (
    <div style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />

      <div style={{ flex: 1, padding: '40px' }}>
        <h1>Settings</h1>

        <div style={{ marginTop: '30px' }}>

          {/* Theme Section */}
          <h3>Appearance</h3>
          <div style={{ marginTop: '10px' }}>
            <button
              onClick={() => setTheme("dark")}
              style={{ marginRight: '10px', padding: '8px 12px' }}
            >
              Dark Mode
            </button>

            <button
              onClick={() => setTheme("light")}
              style={{ padding: '8px 12px' }}
            >
              Light Mode
            </button>
          </div>

          {/* Language Section */}
          <h3 style={{ marginTop: '30px' }}>Language</h3>
          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            style={{ marginTop: '10px', padding: '8px' }}
          >
            <option>English</option>
            <option>French</option>
            <option>Spanish</option>
          </select>

        </div>
      </div>
    </div>
  );
}
