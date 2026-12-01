
import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import Home from './Home';
import SkillsList from './SkillsList';
import About from './About';

function App() {
  const [skills, setSkills] = useState(function () {
    const saved = localStorage.getItem('skills');
    if (saved) {
      return JSON.parse(saved);
    }
    return ['HTML', 'CSS', 'JavaScript', 'React'];
  });

  useEffect(function () {
    localStorage.setItem('skills', JSON.stringify(skills));
  }, [skills]);

  function linkStyle({ isActive }) {
    return {
      fontWeight: isActive ? 'bold' : 'normal',
      marginRight: '12px'
    };
  }

  return (
    <BrowserRouter>
      <nav>
        <NavLink to="/" style={linkStyle}>Home</NavLink>
        <NavLink to="/skills" style={linkStyle}>Skills</NavLink>
        <NavLink to="/about" style={linkStyle}>About</NavLink>
      </nav>

      <Routes>
        <Route path="/" element={<Home skillCount={skills.length} />} />
        <Route path="/skills" element={<SkillsList skills={skills} setSkills={setSkills} />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);
