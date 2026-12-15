import React from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Impact from './components/Impact';
import RecentSessions from './components/RecentSessions';
import Footer from './components/Footer';

export default function App() {
  return (
    <main>
      <Hero />
      <div id="portfolio">
        <About />
        <Experience />
        <Projects />
        <Impact />
        <RecentSessions />
        {/* Anchor placeholder for upcoming certifications section */}
        <span id="certifications" aria-hidden="true" />
      </div>
      <Footer />
    </main>
  );
}
