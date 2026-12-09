import { useEffect } from 'react';
import {
  Home,
  User,
  Layers,
  FolderGit2,
  Mail,
  Download,
  Linkedin,
  Github,
  Menu,
  X,
} from 'lucide-react';
import type { SectionId } from '../types';

interface SidebarProps {
  activeSection: SectionId;
  onSelectSection: (section: SectionId) => void;
  onOpenResume: () => void;
  mobileOpen: boolean;
  onToggleMobile: (open: boolean) => void;
}

const NAV_ITEMS: { id: SectionId; label: string; index: string; icon: typeof Home }[] = [
  { id: 'home', label: 'Home', index: '01', icon: Home },
  { id: 'about', label: 'About', index: '02', icon: User },
  { id: 'services', label: 'Services', index: '03', icon: Layers },
  { id: 'portfolio', label: 'Portfolio', index: '04', icon: FolderGit2 },
  { id: 'contact', label: 'Contact', index: '05', icon: Mail },
];

export function Sidebar({
  activeSection,
  onSelectSection,
  onOpenResume,
  mobileOpen,
  onToggleMobile,
}: SidebarProps) {
  useEffect(() => {
    if (!mobileOpen) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onToggleMobile(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileOpen, onToggleMobile]);

  const handleNavClick = (section: SectionId) => {
    onSelectSection(section);
    onToggleMobile(false);
  };

  const renderSidebarContent = () => (
    <div className="flex h-full flex-col justify-between px-5 py-7">
      <div>
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="group flex w-full items-center gap-3 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 rounded-lg p-1"
        >
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-red-600 font-display text-sm font-bold tracking-tight text-white transition-colors group-hover:bg-red-700">
            HH
          </span>
          <span className="min-w-0">
            <span className="block font-display text-base font-bold tracking-tight text-zinc-900 truncate">
              Hari Haran P
            </span>
            <span className="block text-xs text-zinc-500 truncate">Full Stack Developer</span>
          </span>
        </button>

        <div className="my-6 h-px bg-zinc-200" />

        <nav aria-label="Primary Portfolio Navigation" className="space-y-1.5">
          {NAV_ITEMS.map(({ id, label, index, icon: Icon }) => {
            const isActive = activeSection === id;
            return (
              <button
                key={id}
                type="button"
                aria-current={isActive ? 'page' : undefined}
                onClick={() => handleNavClick(id)}
                className={`flex w-full items-center justify-between rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors duration-150 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 ${
                  isActive
                    ? 'bg-red-50 text-red-700 border border-red-200'
                    : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 border border-transparent'
                }`}
              >
                <span className="flex items-center gap-3">
                  <Icon
                    className={`h-4 w-4 shrink-0 ${isActive ? 'text-red-600' : 'text-zinc-400'}`}
                  />
                  <span>{label}</span>
                </span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    isActive ? 'text-red-600 font-medium' : 'text-zinc-400'
                  }`}
                >
                  {index}
                </span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="space-y-4 pt-6 border-t border-zinc-200">
        <button
          type="button"
          onClick={() => {
            onOpenResume();
            onToggleMobile(false);
          }}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-red-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-red-700 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
        >
          <Download className="h-4 w-4 shrink-0" />
          <span>Download CV</span>
        </button>

        <div className="flex items-center justify-between px-1">
          <span className="text-xs text-zinc-500">Chennai, IN</span>
          <div className="flex items-center gap-1.5">
            <a
              href="https://www.linkedin.com/in/hari-haran-p-7b20913ba/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Hari Haran P on LinkedIn"
              className="flex h-8 w-8 items-center justify-center rounded-md text-zinc-500 transition-colors hover:bg-red-50 hover:text-red-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="https://github.com/hariharan-p"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Hari Haran P on GitHub"
              className="flex h-8 w-8 items-center justify-center rounded-md text-zinc-500 transition-colors hover:bg-red-50 hover:text-red-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href="mailto:hariharangym7@gmail.com"
              aria-label="Email Hari Haran P"
              className="flex h-8 w-8 items-center justify-center rounded-md text-zinc-500 transition-colors hover:bg-red-50 hover:text-red-600 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile compact top bar */}
      <header className="no-print sticky top-0 z-30 flex h-14 items-center justify-between border-b border-zinc-200 bg-white/95 px-4 backdrop-blur lg:hidden">
        <button
          type="button"
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-2.5 text-left"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-md bg-red-600 font-display text-xs font-bold text-white">
            HH
          </span>
          <span className="font-display text-base font-bold tracking-tight text-zinc-900 whitespace-nowrap">
            Hari Haran P
          </span>
        </button>
        <button
          type="button"
          onClick={() => onToggleMobile(!mobileOpen)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="flex h-11 w-11 items-center justify-center rounded-lg border border-zinc-200 text-zinc-700 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </header>

      {/* Desktop dedicated left sidebar */}
      <aside className="no-print hidden lg:fixed lg:inset-y-0 lg:left-0 lg:z-20 lg:flex lg:w-64 lg:flex-col border-r border-zinc-200 bg-zinc-50/80">
        {renderSidebarContent()}
      </aside>

      {/* Mobile slide-out drawer (strictly opens/closes on click) */}
      {mobileOpen && (
        <div className="no-print fixed inset-0 z-40 lg:hidden">
          <div
            className="fixed inset-0 bg-zinc-950/35 backdrop-blur-[1px]"
            onClick={() => onToggleMobile(false)}
            aria-hidden="true"
          />
          <aside className="fixed inset-y-0 left-0 z-50 w-72 border-r border-zinc-200 bg-white shadow-xl">
            <div className="flex items-center justify-end px-4 pt-3">
              <button
                type="button"
                onClick={() => onToggleMobile(false)}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="h-[calc(100%-3.25rem)]">{renderSidebarContent()}</div>
          </aside>
        </div>
      )}
    </>
  );
}
