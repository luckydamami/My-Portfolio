import Navbar from "./components/layout/Navbar.jsx";
import HeroSection from "./sections/HeroSection.jsx";
import AboutSection from "./sections/AboutSection.jsx";
import SkillsSection from "./sections/SkillsSection.jsx";
import ExperienceSection from "./sections/ExperienceSection.jsx";
import EducationSection from "./sections/EducationSection.jsx";
import CertificationsSection from "./sections/CertificationsSection.jsx";
import ContactSection from "./sections/ContactSection.jsx";
import ProjectSection from "./sections/ProjectSection.jsx";
import Footer from "./components/layout/Footer.jsx";

// Floating Action Button
import FloatingActionButton from "./components/ui/FloatingActionButton.jsx";

function App() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Navbar />

      <main>
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectSection />
        <EducationSection />
        <CertificationsSection />
        <ContactSection />
      </main>

      <Footer />

      {/* Floating Action Buttons */}
      <FloatingActionButton />
    </div>
  );
}

export default App;
