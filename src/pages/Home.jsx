import { lazy, Suspense, useState, useEffect } from "react";
import { Navbar } from "../components/Navbar";
import { ThemeToggle } from "../components/ThemeToggle";
import { CustomCursor } from "@/components/CustomCursor";
import { AudioController } from "@/components/AudioController";
import { HeroSection } from "../components/HeroSection";
import { SEO } from "../components/SEO";
import { Preloader } from "../components/Preloader";
import { AnimatePresence } from "framer-motion";
import { InfiniteMarquee } from "../components/InfiniteMarquee";
import { FloatingDock } from "../components/FloatingDock";
import { CommandPalette } from "../components/CommandPalette";
import { ScrollProgress } from "../components/ScrollProgress";
import { StatusWidget } from "../components/StatusWidget";

// Lazy load below-the-fold sections
const AboutSection = lazy(() => import("../components/AboutSection").then(module => ({ default: module.AboutSection })));
const SkillsSection = lazy(() => import("../components/SkillsSection").then(module => ({ default: module.SkillsSection })));
const ExperienceSection = lazy(() => import("../components/ExperienceSection").then(module => ({ default: module.ExperienceSection })));
const EducationSection = lazy(() => import("../components/EducationSection").then(module => ({ default: module.EducationSection })));
const ProjectsSection = lazy(() => import("../components/ProjectsSection").then(module => ({ default: module.ProjectsSection })));
const TerminalSection = lazy(() => import("../components/TerminalSection").then(module => ({ default: module.TerminalSection })));
const GithubSection = lazy(() => import("../components/GithubSection").then(module => ({ default: module.GithubSection })));
const ServicesSection = lazy(() => import("../components/ServicesSection").then(module => ({ default: module.ServicesSection })));
const ContactSection = lazy(() => import("../components/ContactSection").then(module => ({ default: module.ContactSection })));
const Footer = lazy(() => import("../components/Footer").then(module => ({ default: module.Footer })));

const FallbackLoader = () => (
  <div className="flex items-center justify-center min-h-[200px]">
    <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary"></div>
  </div>
);

export const Home = () => {
  const [loading, setLoading] = useState(true);

  // Lock scrolling while preloader is active
  useEffect(() => {
    if (loading) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
      // Wait for framer-motion exit animation to finish before snapping to top
      setTimeout(() => window.scrollTo(0, 0), 100);
    }
  }, [loading]);

  return (
    <>
      <AnimatePresence mode="wait">
        {loading && <Preloader onComplete={() => setLoading(false)} key="preloader" />}
      </AnimatePresence>

      <div className={`min-h-screen bg-background text-foreground overflow-x-hidden font-sans transition-opacity duration-1000 ${loading ? 'opacity-0' : 'opacity-100'}`}>
        <ScrollProgress />
        <CustomCursor />
      <AudioController />
      <SEO 
        title="Venkatarao Dama | Premium Full Stack Developer"
        description="World-class portfolio of Venkatarao Dama, specializing in Java, Spring Boot, React, and AWS."
        name="Venkatarao Dama"
        type="website"
      />
      
      {/* Removed ThemeToggle as it is now luxury dark theme by default */}

      <Navbar />
      <main>
        <HeroSection />
        <InfiniteMarquee />
        
        <Suspense fallback={<FallbackLoader />}>
          <TerminalSection />
          <AboutSection />
          <SkillsSection />
          <ExperienceSection />
          <EducationSection />
          <ProjectsSection />
          <ServicesSection />
          <GithubSection />
          <ContactSection />
        </Suspense>
      </main>
      
      <Suspense fallback={null}>
        <Footer />
      </Suspense>
      <FloatingDock />
      <CommandPalette />
      <StatusWidget />
    </div>
    </>
  );
};
