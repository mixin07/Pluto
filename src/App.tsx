import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { SplashCursor } from './components/ui/SplashCursor';
import { Navbar } from './components/Navbar';
import { SolarCanvasContainer } from './components/SolarCanvasContainer';
import { IntroSection } from './components/IntroSection';
import { LogoLoopSection } from './components/LogoLoopSection';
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
    <ThemeProvider>
      <SplashCursor />
      <div className="min-h-screen transition-colors duration-500"
           style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}>
        <Navbar />

        <main>
          <SolarCanvasContainer onProgressUpdate={handleSolarProgressUpdate} />
          <IntroSection />
          <LogoLoopSection />
          <ServicesSection />
          <MissionClaimSection />
          <WorkSection />
          <TeamSection />
          <ProcessSection />
          <PricingSection />
          <ContactSection />
          <FooterSection />
        </main>
      </div>
    </ThemeProvider>
  );
}

export default App;
