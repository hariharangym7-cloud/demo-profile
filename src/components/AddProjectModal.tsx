import { useEffect, useState, type FormEvent } from 'react';
import { X } from 'lucide-react';
import type { CreateProjectPayload, ProjectCategory } from '../types';

interface AddProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (payload: CreateProjectPayload) => Promise<void>;
}

export function AddProjectModal({ isOpen, onClose, onSubmit }: AddProjectModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ProjectCategory>('Future Plans');
  const [description, setDescription] = useState('');
  const [techStackText, setTechStackText] = useState('React, Node.js, Express, MongoDB');
  const [githubUrl, setGithubUrl] = useState('');
  const [liveUrl, setLiveUrl] = useState('');
  const [timeframe, setTimeframe] = useState('Planned · 2027');
  const [organization, setOrganization] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (title.trim().length < 2) {
      setError('Please enter a project title (at least 2 characters).');
      return;
    }
    if (description.trim().length < 10) {
      setError('Please provide a description of at least 10 characters.');
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit({
        title: title.trim(),
        category,
        description: description.trim(),
        techStack: techStackText
          .split(',')
          .map((t) => t.trim())
          .filter(Boolean),
        githubUrl: githubUrl.trim(),
        liveUrl: liveUrl.trim(),
        timeframe: timeframe.trim(),
        organization: organization.trim(),
      });
      setTitle('');
      setDescription('');
      setGithubUrl('');
      setLiveUrl('');
      setOrganization('');
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save project.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 p-4 backdrop-blur-[2px]">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="add-project-title"
        className="w-full max-w-lg rounded-xl border border-zinc-200 bg-white shadow-2xl max-h-[90vh] overflow-y-auto"
      >
        <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4">
          <h3 id="add-project-title" className="font-display text-lg font-bold text-zinc-900">
            Add Portfolio Project
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4 p-6">
          {error && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700"
            >
              {error}
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-zinc-700">
              Project Title *
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Smart Attendance API"
                className="mt-1.5 w-full rounded-lg border border-zinc-200 px-3.5 py-2 text-sm text-zinc-900 focus:border-red-600 focus:outline-none"
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-zinc-700">
                Classification
                <select
                  value={category}
                  onChange={(e) => {
                    const next = e.target.value as ProjectCategory;
                    setCategory(next);
                    setTimeframe(next === 'Future Plans' ? 'Planned · 2027' : '2026');
                  }}
                  className="mt-1.5 w-full rounded-lg border border-zinc-200 bg-white px-3 py-2 text-sm text-zinc-900 focus:border-red-600 focus:outline-none"
                >
                  <option value="Future Plans">Future Plans</option>
                  <option value="Completed Project">Completed Project</option>
                </select>
              </label>
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-700">
                Timeframe
                <input
                  type="text"
                  value={timeframe}
                  onChange={(e) => setTimeframe(e.target.value)}
                  placeholder="e.g., Planned · Q3 2027"
                  className="mt-1.5 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm text-zinc-900 focus:border-red-600 focus:outline-none"
                />
              </label>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-700">
              Description *
              <textarea
                required
                rows={3}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe the architecture, problem solved, and technical stack..."
                className="mt-1.5 w-full rounded-lg border border-zinc-200 px-3.5 py-2 text-sm text-zinc-900 focus:border-red-600 focus:outline-none"
              />
            </label>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-700">
              Tech Stack (comma-separated)
              <input
                type="text"
                value={techStackText}
                onChange={(e) => setTechStackText(e.target.value)}
                placeholder="React, Express, MongoDB, TypeScript"
                className="mt-1.5 w-full rounded-lg border border-zinc-200 px-3.5 py-2 text-sm text-zinc-900 focus:border-red-600 focus:outline-none"
              />
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-zinc-700">
                GitHub URL (optional)
                <input
                  type="url"
                  value={githubUrl}
                  onChange={(e) => setGithubUrl(e.target.value)}
                  placeholder="https://github.com/..."
                  className="mt-1.5 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm text-zinc-900 focus:border-red-600 focus:outline-none"
                />
              </label>
            </div>
            <div>
              <label className="block text-xs font-medium text-zinc-700">
                Live Demo URL (optional)
                <input
                  type="url"
                  value={liveUrl}
                  onChange={(e) => setLiveUrl(e.target.value)}
                  placeholder="https://..."
                  className="mt-1.5 w-full rounded-lg border border-zinc-200 px-3 py-2 text-sm text-zinc-900 focus:border-red-600 focus:outline-none"
                />
              </label>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-zinc-700">
              Organization / Context (optional)
              <input
                type="text"
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder="e.g., Thiranex EduTech LLP / Personal"
                className="mt-1.5 w-full rounded-lg border border-zinc-200 px-3.5 py-2 text-sm text-zinc-900 focus:border-red-600 focus:outline-none"
              />
            </label>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2 border-t border-zinc-100">
            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-zinc-200 px-4 py-2 text-xs font-semibold text-zinc-700 hover:bg-zinc-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={submitting}
              className="rounded-lg bg-red-600 px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-red-700 disabled:opacity-60"
            >
              {submitting ? 'Saving...' : 'Save Project'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
