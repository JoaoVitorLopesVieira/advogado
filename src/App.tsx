import {useState} from 'react';
import {AboutSection} from './components/AboutSection';
import {ContactSection} from './components/ContactSection';
import {DifferentialsSection} from './components/DifferentialsSection';
import {Footer} from './components/Footer';
import {Header} from './components/Header';
import {HeroSection} from './components/HeroSection';
import {LocationSection} from './components/LocationSection';
import {PracticeAreasSection} from './components/PracticeAreasSection';
import {PrivacyModal} from './components/PrivacyModal';
import {ProcessSection} from './components/ProcessSection';
import {ThreeAmbientCanvas} from './components/ThreeAmbientCanvas';

export default function App() {
  const [selectedSubject, setSelectedSubject] = useState<string>('Direito Previdenciário');
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const handleSelectArea = (subject: string) => {
    setSelectedSubject(subject);
    const contactEl = document.getElementById('contato');
    if (contactEl) {
      contactEl.scrollIntoView({behavior: 'smooth', block: 'start'});
    }
  };

  return (
    <div className="relative min-h-screen bg-[#080808] text-[#F4F1E9]">
      <ThreeAmbientCanvas />
      <Header />
      <main>
        <HeroSection />
        <PracticeAreasSection onSelectArea={handleSelectArea} />
        <AboutSection />
        <DifferentialsSection />
        <ProcessSection />
        <LocationSection />
        <ContactSection
          selectedSubject={selectedSubject}
          onOpenPrivacy={() => setPrivacyOpen(true)}
        />
      </main>
      <Footer onOpenPrivacy={() => setPrivacyOpen(true)} />
      <PrivacyModal open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
    </div>
  );
}
