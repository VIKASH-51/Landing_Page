import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import BrandStory from './components/BrandStory';
import SelectedWorks from './components/SelectedWorks';
import DesignServices from './components/DesignServices';
import WhyWorkWithMe from './components/WhyWorkWithMe';
import SprintRetainer from './components/SprintRetainer';
import AuditOffer from './components/AuditOffer';
import CustomerReviews from './components/CustomerReviews';
import Newsletter from './components/Newsletter';
import FAQ from './components/FAQ';
import FinalCTA from './components/FinalCTA';
import Footer from './components/Footer';

import CaseStudyModal from './components/CaseStudyModal';
import HireMeModal from './components/HireMeModal';
import SavedProjectsDrawer from './components/SavedProjectsDrawer';
import Toast from './components/Toast';

import { PROJECTS } from './data/designerData';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isHireModalOpen, setIsHireModalOpen] = useState(false);
  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState(false);
  
  // State for bookmarked saved projects
  const [savedProjects, setSavedProjects] = useState([PROJECTS[0]]);
  
  // State for floating toast feedback
  const [toast, setToast] = useState(null);

  const showToast = (toastConfig) => {
    setToast(toastConfig);
    setTimeout(() => {
      setToast(null);
    }, 4000);
  };

  const handleToggleSaveProject = (project) => {
    const exists = savedProjects.some((p) => p.id === project.id);
    if (exists) {
      setSavedProjects(savedProjects.filter((p) => p.id !== project.id));
      showToast({
        type: 'wishlist',
        title: 'PROJECT REMOVED',
        message: `${project.title} removed from saved list.`
      });
    } else {
      setSavedProjects([...savedProjects, project]);
      showToast({
        type: 'wishlist',
        title: 'PROJECT BOOKMARKED',
        message: `${project.title} saved for team review!`
      });
    }
  };

  const handleRemoveSavedProject = (projectId) => {
    setSavedProjects(savedProjects.filter((p) => p.id !== projectId));
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#2C2523] selection:bg-[#EADCCF] selection:text-[#1C1817] font-sans antialiased">
      {/* Sticky Header & Navbar */}
      <Navbar
        onOpenHireModal={() => setIsHireModalOpen(true)}
        savedProjectsCount={savedProjects.length}
        onOpenSavedProjects={() => setIsSavedDrawerOpen(true)}
      />

      {/* Main Content Sections 1 - 11 */}
      <main>
        {/* SECTION 1 — HERO */}
        <Hero onOpenHireModal={() => setIsHireModalOpen(true)} />

        {/* SECTION 2 — BRAND STORY & PHILOSOPHY */}
        <BrandStory />

        {/* SECTION 3 — FEATURED SELECTED WORKS */}
        <SelectedWorks
          onSelectProject={(proj) => setSelectedProject(proj)}
          savedProjects={savedProjects}
          onToggleSaveProject={handleToggleSaveProject}
        />

        {/* SECTION 4 — DESIGN SERVICES (2x2 GRID) */}
        <DesignServices onOpenHireModal={() => setIsHireModalOpen(true)} />

        {/* SECTION 5 — WHY WORK WITH ME */}
        <WhyWorkWithMe />

        {/* SECTION 6 — SPRINT RETAINER BANNER */}
        <SprintRetainer onOpenHireModal={() => setIsHireModalOpen(true)} />

        {/* SECTION 7 — STRATEGY AUDIT OFFER */}
        <AuditOffer
          onOpenHireModal={() => setIsHireModalOpen(true)}
          onTriggerToast={showToast}
        />

        {/* SECTION 8 — CLIENT REVIEWS */}
        <CustomerReviews />

        {/* SECTION 9 — NEWSLETTER / UX INSIGHTS */}
        <Newsletter onTriggerToast={showToast} />

        {/* SECTION 10 — FAQ ACCORDION */}
        <FAQ />

        {/* SECTION 11 — FINAL CTA */}
        <FinalCTA onOpenHireModal={() => setIsHireModalOpen(true)} />
      </main>

      {/* SECTION 12 — FOOTER */}
      <Footer onOpenHireModal={() => setIsHireModalOpen(true)} />

      {/* Interactive Modals & Drawers */}
      <CaseStudyModal
        project={selectedProject}
        isOpen={Boolean(selectedProject)}
        onClose={() => setSelectedProject(null)}
        onOpenHireModal={() => setIsHireModalOpen(true)}
      />

      <HireMeModal
        isOpen={isHireModalOpen}
        onClose={() => setIsHireModalOpen(false)}
        onTriggerToast={showToast}
      />

      <SavedProjectsDrawer
        isOpen={isSavedDrawerOpen}
        onClose={() => setIsSavedDrawerOpen(false)}
        savedProjects={savedProjects}
        onRemoveSavedProject={handleRemoveSavedProject}
        onSelectProject={(proj) => setSelectedProject(proj)}
        onOpenHireModal={() => setIsHireModalOpen(true)}
      />

      {/* Floating Toast Notification */}
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
