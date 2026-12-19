import React, { useState } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Projects from '../components/Projects';
import Contact from '../components/Contact';
import ScrollWorkflowStrip from '../components/ScrollWorkflowStrip';
import ScrollProgress from '../components/common/ScrollProgress';
import CustomCursor from '../components/common/CustomCursor';
import CinematicIntro from '../components/common/CinematicIntro';
import AuroraMeshBackground from '../components/common/AuroraMeshBackground';
import FloatingDecorLayer from '../components/common/FloatingDecorLayer';
import SectionDividerBeam from '../components/common/SectionDividerBeam';
import KineticMarquee from '../components/common/KineticMarquee';

const HomeScreen = () => {
  const [introComplete, setIntroComplete] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-bg-dark text-text-main relative">
      {!introComplete && (
        <CinematicIntro onComplete={() => setIntroComplete(true)} />
      )}
      <AuroraMeshBackground />
      <FloatingDecorLayer />
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <main className="flex-grow relative z-10">
        <Hero />
        <KineticMarquee />
        <About />
        <SectionDividerBeam />
        <ScrollWorkflowStrip />
        <SectionDividerBeam />
        <Skills />
        <SectionDividerBeam />
        <Projects />
        <SectionDividerBeam />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default HomeScreen;
