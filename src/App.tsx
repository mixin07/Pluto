import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { SolarCanvasContainer } from './components/SolarCanvasContainer';
import { IntroSection } from './components/IntroSection';
import { ServicesSection } from './components/ServicesSection';
import { MissionClaimSection } from './components/MissionClaimSection';
import { WorkSection } from './components/WorkSection';
import { TeamSection } from './components/TeamSection';
import { ProcessSection } from './components/ProcessSection';
import { PricingSection } from './components/PricingSection';
import { ContactSection } from './components/ContactSection';
import { FooterSection } from './components/FooterSection';

export function App() {
  const [currentPlanet, setCurrentPlanet] = useState('SUN');
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleSolarProgressUpdate = (progress: number, planetName: string) => {
    setScrollProgress(progress);
    setCurrentPlanet(planetName);
  };

  return (
    <div className="min-h-screen bg-[#E4E3DF] text-[#1B1F3B] selection:bg-[#1B1F3B] selection:text-white">
      {/* Scroll-triggered drop down Navbar after space animation */}
      <Navbar />

      <main>
        {/* 1. Solar Journey Canvas Engine (Sun -> Planets -> Deep Space -> Pluto) */}
        <SolarCanvasContainer onProgressUpdate={handleSolarProgressUpdate} />

        {/* 2. Introduction: Experience Web Development Services Like Never Before */}
        <IntroSection />

        {/* 3. Services: We Got You Covered */}
        <ServicesSection />

        {/* 4. Core Mission & Claim to Fame Editorial Template */}
        <MissionClaimSection />

        {/* 5. Our Work: We Build. You Experience. */}
        <WorkSection />

        {/* 6. Meet The People: The People Behind The Orbit */}
        <TeamSection />

        {/* 7. How We Work: From Idea to Orbit (01 - 05 Process) */}
        <ProcessSection />

        {/* 8. Pricing: Find Your Orbit */}
        <PricingSection />

        {/* 9. Have an Idea? Let's Put it in Orbit (Contact Form Template) */}
        <ContactSection />

        {/* 10. Site Footer */}
        <FooterSection />
      </main>
    </div>
  );
}

export default App;
