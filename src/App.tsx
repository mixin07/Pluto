import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { JourneyIndicator } from './components/JourneyIndicator';
import { SolarCanvasContainer } from './components/SolarCanvasContainer';
import { ServicesSection } from './components/ServicesSection';
import { WorkSection } from './components/WorkSection';
import { TeamSection } from './components/TeamSection';
import { DeepSpaceSection } from './components/DeepSpaceSection';
import { PlutoArrivalSection } from './components/PlutoArrivalSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  const [currentPlanet, setCurrentPlanet] = useState('SUN');
  const [scrollProgress, setScrollProgress] = useState(0);

  const handleSolarProgressUpdate = (progress: number, planetName: string) => {
    setScrollProgress(progress);
    setCurrentPlanet(planetName);
  };

  return (
    <div className="min-h-screen bg-[#E4E3DF] text-[#1B1F3B] selection:bg-[#1B1F3B] selection:text-white">
      {/* Fixed Navigation Header */}
      <Navbar currentPlanet={currentPlanet} scrollProgress={scrollProgress} />

      {/* Floating Vertical Journey Indicator */}
      <JourneyIndicator
        currentPlanetId={currentPlanet.toLowerCase().replace(' ', '-')}
        scrollProgress={scrollProgress}
      />

      <main>
        {/* 1. Solar Journey Canvas Engine (Sun -> Planets -> Pluto) */}
        <SolarCanvasContainer onProgressUpdate={handleSolarProgressUpdate} />

        {/* 2. Services: What We Build */}
        <ServicesSection />

        {/* 3. Our Work: Portfolio Showcase */}
        <WorkSection />

        {/* 4. Team / Community: Different Minds. One Orbit. */}
        <TeamSection />

        {/* 5. Deep Space Transition */}
        <DeepSpaceSection />

        {/* 6. Final Pluto Arrival */}
        <PlutoArrivalSection />

        {/* 7. Contact Section */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
