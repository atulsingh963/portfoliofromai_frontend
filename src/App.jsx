import React, { useEffect, useState } from 'react';
import Hero from './components/sections/Hero';
import Profile from './components/sections/Profile';
import Skills from './components/sections/Skills';
import Projects from './components/sections/Projects';
import Experience from './components/sections/Experience';
import Contact from './components/sections/Contact';

export default function App() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/profile');
        const data = await res.json();
        setProfile(data);
      } catch (error) {
        console.error('Error fetching profile:', error);
      }
    };
    fetchProfile();
  }, []);

  return (
    <div className="app-container">
      <Hero />
      <Profile profile={profile} />
      <Experience experience={profile?.experience} education={profile?.education} />
      <Skills />
      <Projects />
      <Contact profile={profile} />
    </div>
  );
}
