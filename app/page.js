import HeroSection from '../components/HeroSection';
import StatementSection from '../components/StatementSection';
import TrustSection from '../components/TrustSection';
import ProjectsSection from '../components/ProjectsSection';
import TechStackSection from '../components/TechStackSection';
import ExperienceSection from '../components/ExperienceSection';
import EducationSection from '../components/EducationSection';
import TestimonialsSection from '../components/TestimonialsSection';
import ContactFooter from '../components/ContactFooter';
import PortfolioEffects from '../components/PortfolioEffects';

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <StatementSection />
      <TrustSection />
      <ProjectsSection />
      <TechStackSection />
      <ExperienceSection />
      <EducationSection />
      <TestimonialsSection />
      <ContactFooter />
      <PortfolioEffects />
    </main>
  );
}
