/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import BiographySection from './components/BiographySection';
import ContactFooter from './components/ContactFooter';
import Hero from './components/Hero';
import IntroSplash from './components/IntroSplash';
import Navbar from './components/Navbar';
import ProjectModal from './components/ProjectModal';
import ProjectsSection from './components/ProjectsSection';
import ResumeModal from './components/ResumeModal';
import ScrollProgressBar from './components/ScrollProgressBar';
import SkillsSection from './components/SkillsSection';
import { PROJECTS, ProjectItem } from './data/portfolio';

export default function App() {
  const [showIntro, setShowIntro] = useState(true);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [isDark, setIsDark] = useState<boolean>(() => {
    if (typeof document === 'undefined') return false;
    return document.documentElement.classList.contains('dark');
  });

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage failures in restricted contexts
    }
  }, [isDark]);

  const handleToggleTheme = () => {
    setIsDark((prev) => !prev);
  };

  const handleEnterPortfolio = () => {
    setShowIntro(false);
  };

  const handleJumpToProjects = () => {
    setShowIntro(false);
    setTimeout(() => {
      const projectsEl = document.getElementById('projects');
      if (projectsEl) {
        projectsEl.scrollIntoView({ behavior: 'smooth' });
      }
    }, 520);
  };

  const handleContactScroll = () => {
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
      const nameInput = document.getElementById('contact-name');
      if (nameInput instanceof HTMLInputElement) {
        setTimeout(() => nameInput.focus({ preventScroll: true }), 450);
      }
    }
  };

  const handleNavigateProject = (direction: 'prev' | 'next') => {
    if (!selectedProject) return;
    const currentIndex = PROJECTS.findIndex((p) => p.id === selectedProject.id);
    if (currentIndex === -1) return;
    const nextIndex =
      direction === 'next'
        ? (currentIndex + 1) % PROJECTS.length
        : (currentIndex - 1 + PROJECTS.length) % PROJECTS.length;
    setSelectedProject(PROJECTS[nextIndex]);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FAFAFA] text-[#09090B] transition-colors duration-150 dark:bg-[#09090B] dark:text-[#FAFAFA]">
        <AnimatePresence>
          {showIntro && (
            <IntroSplash
              onEnter={handleEnterPortfolio}
              onJumpToProjects={handleJumpToProjects}
            />
          )}
        </AnimatePresence>

        {!showIntro && <ScrollProgressBar />}

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#09090B] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white dark:focus:bg-[#FAFAFA] dark:focus:text-[#09090B]"
        >
          Skip to main content
        </a>

        <motion.div
          initial={false}
          animate={
            showIntro
              ? { opacity: 0.25, y: 32, scale: 0.985 }
              : { opacity: 1, y: 0, scale: 1 }
          }
          transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
          className="origin-top"
        >
          <Navbar
            isDark={isDark}
            onToggleTheme={handleToggleTheme}
            onContactClick={handleContactScroll}
          />

          <main id="main-content">
            <Hero onOpenResume={() => setResumeOpen(true)} />
            <ProjectsSection onSelectProject={(project) => setSelectedProject(project)} />
            <BiographySection onOpenResume={() => setResumeOpen(true)} />
            <SkillsSection />
          </main>

          <ContactFooter />
        </motion.div>

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onNavigate={handleNavigateProject}
        />

        <ResumeModal
          open={resumeOpen}
          onClose={() => setResumeOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}
