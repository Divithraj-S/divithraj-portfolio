import { useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { About } from './components/About';
import { Achievements } from './components/Achievements';
import { AtmosphericBackground } from './components/AtmosphericBackground';
import { CertificateModal } from './components/CertificateModal';
import { Certifications } from './components/Certifications';
import { Contact } from './components/Contact';
import { Education } from './components/Education';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Internship } from './components/Internship';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Resume } from './components/Resume';
import { Skills } from './components/Skills';
import type { CertificateItem } from './data/certificates';

export function App() {
  const [activeCertificate, setActiveCertificate] = useState<CertificateItem | null>(
    null
  );

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#050505] text-[#F5F5F7]">
        <AtmosphericBackground />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[90] focus:bg-[#438DFF] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          Skip to main content
        </a>

        <Navbar />

        <main id="main-content" className="relative z-10">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Internship onViewCertificate={setActiveCertificate} />
          <Certifications
            onViewCertificate={setActiveCertificate}
            isModalOpen={Boolean(activeCertificate)}
          />
          <Education />
          <Achievements />
          <Resume />
          <Contact />
        </main>

        <div className="relative z-10">
          <Footer />
        </div>

        <CertificateModal
          certificate={activeCertificate}
          onClose={() => setActiveCertificate(null)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
