import { useState } from 'react';
import { motion } from 'motion/react';
import {
  Plus,
  ExternalLink,
  Github,
  Trash2,
  Terminal,
  RefreshCw,
} from 'lucide-react';
import { ProjectArtwork } from '../components/ProjectArtwork';
import { AnimatedHeading, AnimatedKicker } from '../components/AnimatedText';
import type { ProjectItem } from '../types';

interface PortfolioSectionProps {
  projects: ProjectItem[];
  loading: boolean;
  error: string;
  onRetry: () => void;
  onOpenAddModal: () => void;
  onDeleteProject: (id: string) => Promise<void>;
  onOpenCipherDemo: () => void;
}

type FilterMode = 'all' | 'Completed Project' | 'Future Plans';

export function PortfolioSection({
  projects,
  loading,
  error,
  onRetry,
  onOpenAddModal,
  onDeleteProject,
  onOpenCipherDemo,
}: PortfolioSectionProps) {
  const [filter, setFilter] = useState<FilterMode>('all');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  const filteredProjects = projects.filter((project) =>
    filter === 'all' ? true : project.category === filter
  );

  const handleConfirmDelete = async (id: string) => {
    setDeletingId(id);
    try {
      await onDeleteProject(id);
      setConfirmDeleteId(null);
    } finally {
      setDeletingId(null);
    }
  };

  return (
    <div className="space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-200 pb-6">
        <div className="space-y-2 max-w-2xl">
          <AnimatedKicker variant="perspective-flip" className="text-sm font-semibold text-red-600">
            Portfolio &amp; Future Plans
          </AnimatedKicker>
          <AnimatedHeading
            variant="perspective-flip"
            text="Completed builds & upcoming engineering plans."
            className="font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl"
          />
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="text-base leading-relaxed text-zinc-600"
          >
            Persisted dynamically in the backend database. Includes completed internship work and
            sample <strong className="font-semibold text-zinc-900">Future Plans</strong>{' '}
            showcasing my full-stack architectural roadmap.
          </motion.p>
        </div>

        <button
          type="button"
          onClick={onOpenAddModal}
          className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-700 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
        >
          <Plus className="h-4 w-4" />
          <span>Add Project</span>
        </button>
      </header>

      {/* Interactive Filter Segmented Control */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex flex-wrap gap-1 rounded-lg bg-zinc-100 p-1">
          {(
            [
              { id: 'all', label: `All (${projects.length})` },
              {
                id: 'Completed Project',
                label: `Completed (${projects.filter((p) => p.category === 'Completed Project').length})`,
              },
              {
                id: 'Future Plans',
                label: `Future Plans (${projects.filter((p) => p.category === 'Future Plans').length})`,
              },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setFilter(item.id)}
              className={`rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                filter === item.id
                  ? 'bg-white text-red-700 shadow-sm'
                  : 'text-zinc-600 hover:text-zinc-900'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="grid gap-6 md:grid-cols-2">
          {[1, 2, 3, 4].map((slot) => (
            <div
              key={slot}
              className="h-80 rounded-xl border border-zinc-200 bg-zinc-50 animate-pulse"
            />
          ))}
        </div>
      )}

      {/* Error State */}
      {!loading && error && (
        <div
          role="alert"
          className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-red-200 bg-red-50 p-6"
        >
          <p className="text-sm font-medium text-red-800">{error}</p>
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            <span>Retry</span>
          </button>
        </div>
      )}

      {/* Empty State */}
      {!loading && !error && filteredProjects.length === 0 && (
        <div className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-10 text-center space-y-3">
          <p className="font-display text-lg font-semibold text-zinc-900">
            No projects in this view yet
          </p>
          <p className="text-sm text-zinc-600">
            Add a new completed build or Future Plans milestone to store it in the database.
          </p>
          <button
            type="button"
            onClick={onOpenAddModal}
            className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700"
          >
            <Plus className="h-4 w-4" />
            <span>Add Project</span>
          </button>
        </div>
      )}

      {/* Projects Grid */}
      {!loading && !error && filteredProjects.length > 0 && (
        <div className="grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project, idx) => {
            const isCompleted = project.category === 'Completed Project';
            const isConfirming = confirmDeleteId === project.id;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.32, delay: Math.min(idx * 0.06, 0.3) }}
                className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-red-300 hover:shadow-[0_12px_28px_-14px_rgba(220,38,38,0.16)]"
              >
                <div>
                  <ProjectArtwork
                    title={project.title}
                    category={project.category}
                    hasCipherDemo={project.hasCipherDemo}
                  />

                  <div className="p-6 space-y-3">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-500">
                      <span
                        className={`font-semibold ${
                          isCompleted ? 'text-red-600' : 'text-zinc-700'
                        }`}
                      >
                        {project.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{project.timeframe}</span>
                      {project.organization && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{project.organization}</span>
                        </>
                      )}
                    </div>

                    <h2 className="font-display text-xl font-bold text-zinc-900">
                      {project.title}
                    </h2>

                    <p className="text-sm leading-relaxed text-zinc-600">{project.description}</p>

                    {project.techStack.length > 0 && (
                      <p className="pt-1 text-xs font-medium text-zinc-500">
                        {project.techStack.join(' · ')}
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-100 px-6 py-4">
                  <div className="flex flex-wrap items-center gap-3">
                    {project.hasCipherDemo && (
                      <button
                        type="button"
                        onClick={onOpenCipherDemo}
                        className="inline-flex items-center gap-1.5 rounded-md bg-red-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-red-700 whitespace-nowrap"
                      >
                        <Terminal className="h-3.5 w-3.5" />
                        <span>Launch Cipher Demo</span>
                      </button>
                    )}

                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-700 transition-colors hover:text-red-600 whitespace-nowrap"
                      >
                        <Github className="h-3.5 w-3.5" />
                        <span>Source</span>
                      </a>
                    )}

                    {project.liveUrl && !project.hasCipherDemo && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600 transition-colors hover:text-red-700 whitespace-nowrap"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>Live Demo</span>
                      </a>
                    )}
                  </div>

                  <div>
                    {!isConfirming ? (
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteId(project.id)}
                        aria-label={`Delete ${project.title}`}
                        className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-zinc-400 transition-colors hover:bg-red-50 hover:text-red-600"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                        <span>Remove</span>
                      </button>
                    ) : (
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          disabled={deletingId === project.id}
                          onClick={() => handleConfirmDelete(project.id)}
                          className="rounded-md bg-red-600 px-2.5 py-1 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                        >
                          {deletingId === project.id ? 'Removing...' : 'Confirm'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="rounded-md border border-zinc-200 px-2.5 py-1 text-xs font-medium text-zinc-600 hover:bg-zinc-50"
                        >
                          Cancel
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}
    </div>
  );
}
