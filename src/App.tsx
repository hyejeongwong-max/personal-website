import HeroSection from './components/HeroSection';
import MarqueeSection from './components/MarqueeSection';
import AboutSection from './components/AboutSection';
import ContactListSection from './components/CapabilitiesSection';
import ProjectsSection from './components/ProjectsSection';
import SkillsSection from './components/SkillsSection';
import ArticlesSection from './components/ArticlesSection';
import GlassCtaSection from './components/GlassCtaSection';
import Footer from './components/ContactSection';

export default function App() {
  return (
    <main className="bg-[#0C0C0C]" style={{ overflowX: 'clip' }}>
      <HeroSection />
      <MarqueeSection />
      <AboutSection />
      <ProjectsSection />
      <SkillsSection />
      <ArticlesSection />
      <GlassCtaSection />
      <ContactListSection />
      <Footer />
    </main>
  );
}
