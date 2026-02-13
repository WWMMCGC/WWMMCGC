import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Login from './Pages/Login';
import Signup from './Pages/Signup';
import Home from './Pages/Home';
import Players from './Pages/Players';
import PlayerProfile from './Pages/PlayerProfile';
import Profile from './Pages/Profile';
import Clan from './Pages/clan';
import About from './Pages/About';
import Legal from './Pages/Legal';
import Settings from './Pages/Settings';


function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/signup" element={<Signup />} />
      <Route path="/home" element={<Home />} />
      <Route path="/players" element={<Players />} />
<Route path="/players/:id" element={<PlayerProfile />} />
<Route path="/profile" element={<Profile />} />
<Route path="/clan" element={<Clan />} />
<Route path="/about" element={<About />} />
<Route path="/legal" element={<Legal />} />
<Route path="/settings" element={<Settings />} />


    </Routes>
  );
}

export default App;
