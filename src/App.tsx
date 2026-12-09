import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Sidebar } from './components/Sidebar';
import { CipherDemoModal } from './components/CipherDemoModal';
import { AddProjectModal } from './components/AddProjectModal';
import { ResumeModal } from './components/ResumeModal';
import { HomeSection } from './sections/HomeSection';
import { AboutSection } from './sections/AboutSection';
import { ServicesSection } from './sections/ServicesSection';
import { PortfolioSection } from './sections/PortfolioSection';
import { ContactSection } from './sections/ContactSection';
import type { CreateProjectPayload, ProjectItem, SectionId } from './types';

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [projects, setProjects] = useState<ProjectItem[]>([]);
  const [projectsLoading, setProjectsLoading] = useState(true);
  const [projectsError, setProjectsError] = useState('');

  const [cipherModalOpen, setCipherModalOpen] = useState(false);
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  const fetchProjects = useCallback(async () => {
    setProjectsLoading(true);
    setProjectsError('');
    try {
      const response = await fetch('/api/projects');
      const data = (await response.json()) as { projects?: ProjectItem[]; error?: string };
      if (!response.ok) {
        throw new Error(data.error || 'Failed to load projects.');
      }
      setProjects(Array.isArray(data.projects) ? data.projects : []);
    } catch (err) {
      setProjectsError(err instanceof Error ? err.message : 'Unable to reach project server.');
    } finally {
      setProjectsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  // Strict click-only navigation: switches view only when explicitly clicked
  const handleSelectSection = useCallback((section: SectionId) => {
    setActiveSection(section);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const handleAddProject = async (payload: CreateProjectPayload) => {
    const response = await fetch('/api/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = (await response.json()) as { project?: ProjectItem; error?: string };
    if (!response.ok || !data.project) {
      throw new Error(data.error || 'Could not save project.');
    }
    setProjects((prev) => [data.project!, ...prev]);
  };

  const handleDeleteProject = async (id: string) => {
    const response = await fetch(`/api/projects/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    if (!response.ok) {
      const data = (await response.json().catch(() => ({}))) as { error?: string };
      throw new Error(data.error || 'Could not delete project.');
    }
    setProjects((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <MotionConfig reducedMotion="never">
      <div className="min-h-screen bg-white text-zinc-900">
      <Sidebar
        activeSection={activeSection}
        onSelectSection={handleSelectSection}
        onOpenResume={() => setResumeModalOpen(true)}
        mobileOpen={mobileMenuOpen}
        onToggleMobile={setMobileMenuOpen}
      />

      <div className="lg:pl-64">
        <main className="mx-auto max-w-5xl px-5 py-8 sm:px-8 lg:px-12 lg:py-12">
          {activeSection === 'home' && (
            <HomeSection
              onNavigate={handleSelectSection}
              onOpenResume={() => setResumeModalOpen(true)}
              onOpenCipherDemo={() => setCipherModalOpen(true)}
            />
          )}

          {activeSection === 'about' && <AboutSection />}

          {activeSection === 'services' && (
            <ServicesSection onNavigate={handleSelectSection} />
          )}

          {activeSection === 'portfolio' && (
            <PortfolioSection
              projects={projects}
              loading={projectsLoading}
              error={projectsError}
              onRetry={fetchProjects}
              onOpenAddModal={() => setAddModalOpen(true)}
              onDeleteProject={handleDeleteProject}
              onOpenCipherDemo={() => setCipherModalOpen(true)}
            />
          )}

          {activeSection === 'contact' && (
            <ContactSection onOpenResume={() => setResumeModalOpen(true)} />
          )}

          <footer className="no-print mt-16 border-t border-zinc-200 pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-zinc-500">
            <p>© {new Date().getFullYear()} Hari Haran P · Chennai, Tamil Nadu, India</p>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => handleSelectSection('home')}
                className="hover:text-red-600 transition-colors"
              >
                Home
              </button>
              <button
                type="button"
                onClick={() => handleSelectSection('portfolio')}
                className="hover:text-red-600 transition-colors"
              >
                Portfolio
              </button>
              <button
                type="button"
                onClick={() => handleSelectSection('contact')}
                className="hover:text-red-600 transition-colors"
              >
                Contact
              </button>
            </div>
          </footer>
        </main>
      </div>

      <CipherDemoModal
        isOpen={cipherModalOpen}
        onClose={() => setCipherModalOpen(false)}
      />

      <AddProjectModal
        isOpen={addModalOpen}
        onClose={() => setAddModalOpen(false)}
        onSubmit={handleAddProject}
      />

      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />
      </div>
    </MotionConfig>
  );
}
