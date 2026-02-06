import { useScrollSpy } from "./hooks/useScrollSpy";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import ExperienceSection from "./components/ExperienceSection";
import EducationSection from "./components/EducationSection";
import SkillsSection from "./components/SkillsSection";
import AwardsSection from "./components/AwardsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function App() {
  const { activeSection, visibleSections } = useScrollSpy();

  return (
    <div className="min-h-screen">
      <Navbar activeSection={activeSection} />
      <HeroSection visible={visibleSections.has("beranda")} />
      <AboutSection visible={visibleSections.has("tentang")} />
      <ExperienceSection visible={visibleSections.has("pengalaman")} />
      <EducationSection visible={visibleSections.has("pendidikan")} />
      <SkillsSection visible={visibleSections.has("keahlian")} />
      <AwardsSection visible={visibleSections.has("penghargaan")} />
      <ContactSection visible={visibleSections.has("kontak")} />
      <Footer />
    </div>
  );
}
