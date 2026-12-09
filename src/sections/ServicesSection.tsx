import { motion } from 'motion/react';
import { Code2, Shield, Database, ArrowRight } from 'lucide-react';
import { AnimatedHeading, AnimatedKicker } from '../components/AnimatedText';
import type { SectionId } from '../types';

interface ServicesSectionProps {
  onNavigate: (section: SectionId) => void;
}

const CAPABILITIES = [
  {
    number: '01',
    title: 'Full Stack Web Development',
    icon: Code2,
    summary:
      'End-to-end responsive web applications pairing modular React + Vite interfaces with clean Node.js and Express REST backends.',
    deliverables: 'Component Architecture · Responsive Layouts · State Management · Client-Server Sync',
  },
  {
    number: '02',
    title: 'Cipher & Applied Security',
    icon: Shield,
    summary:
      'Practical encryption and decryption workflows built with deterministic key handling, payload encoding, and strict input sanitization.',
    deliverables: 'Symmetric Ciphers · Keyed Shifting · Byte Stream Encoding · Validation Pipelines',
  },
  {
    number: '03',
    title: 'API & Database Engineering',
    icon: Database,
    summary:
      'Production-ready data persistence with MongoDB and Mongoose schemas, clean error boundaries, and relational SQL portability.',
    deliverables: 'Schema Modeling · Seed Scripts · CRUD Endpoints · Cloud Deployment Setup',
  },
];

export function ServicesSection({ onNavigate }: ServicesSectionProps) {
  return (
    <div className="space-y-10">
      <header className="space-y-3 border-b border-zinc-200 pb-6">
        <AnimatedKicker variant="curtain-wipe" className="text-sm font-semibold text-red-600">
          Services &amp; Capabilities
        </AnimatedKicker>
        <AnimatedHeading
          variant="curtain-wipe"
          text="What I design, architect, and ship."
          className="font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl"
        />
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="max-w-2xl text-base leading-relaxed text-zinc-600"
        >
          Focused engineering capabilities spanning modern frontend systems, resilient backend
          services, and security-aware software design.
        </motion.p>
      </header>

      <div className="grid gap-6 md:grid-cols-3">
        {CAPABILITIES.map(({ number, title, icon: Icon, summary, deliverables }, idx) => (
          <motion.article
            key={number}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.38, delay: 0.12 + idx * 0.08 }}
            className="group flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-6 transition-all duration-200 hover:-translate-y-1 hover:border-red-300 hover:shadow-[0_12px_30px_-14px_rgba(220,38,38,0.18)]"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-red-50 text-red-600 transition-colors duration-200 group-hover:bg-red-600 group-hover:text-white">
                  <Icon className="h-5 w-5" />
                </span>
                <span className="font-mono text-xs font-medium text-zinc-400 tabular-nums">
                  {number}
                </span>
              </div>

              <h2 className="font-display text-xl font-bold text-zinc-900 group-hover:text-red-700 transition-colors">
                {number}. {title}
              </h2>

              <p className="text-sm leading-relaxed text-zinc-600">{summary}</p>
            </div>

            <div className="mt-6 pt-4 border-t border-zinc-100">
              <p className="text-xs font-medium text-zinc-500 leading-relaxed">{deliverables}</p>
            </div>
          </motion.article>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-zinc-200 bg-zinc-50/70 p-6">
        <div className="space-y-1">
          <h3 className="font-display text-lg font-bold text-zinc-900">
            Looking for a Full Stack Intern or Project Collaborator?
          </h3>
          <p className="text-sm text-zinc-600">
            Explore completed cipher engineering work and upcoming full-stack roadmap builds.
          </p>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('portfolio')}
          className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-700 whitespace-nowrap shrink-0"
        >
          <span>See Projects</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
