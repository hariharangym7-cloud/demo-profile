import { useState } from 'react';
import { motion } from 'motion/react';
import {
  ArrowRight,
  Download,
  ShieldCheck,
  Compass,
  Copy,
  Check,
  Sparkles,
  Code2,
  Award,
} from 'lucide-react';
import { PortraitAvatar } from '../components/PortraitAvatar';
import { AnimatedHeading, AnimatedKicker } from '../components/AnimatedText';
import type { SectionId } from '../types';

interface HomeSectionProps {
  onNavigate: (section: SectionId) => void;
  onOpenResume: () => void;
  onOpenCipherDemo: () => void;
}

type ProfileLens = 'fullstack' | 'cipher' | 'credentials';

const LENS_DATA: Record<
  ProfileLens,
  {
    eyebrow: string;
    heading: string;
    summary: string;
    highlights: string[];
  }
> = {
  fullstack: {
    eyebrow: 'Thiranex EduTech LLP · Dec 07, 2026 – Jan 06, 2027',
    heading: 'Full Stack Web Architecture',
    summary:
      'Building modular React + Vite interfaces backed by structured Express REST APIs, Mongoose schemas, and clean validation layers ready for cloud deployment.',
    highlights: ['React & TypeScript UI', 'Express REST Endpoints', 'MongoDB & SQL Portability'],
  },
  cipher: {
    eyebrow: 'Creator Space Lab · Jun 26 – Jul 10, 2026',
    heading: 'Cipher & Decipher Technology',
    summary:
      'Engineered deterministic symmetric and polyalphabetic encryption pipelines featuring Caesar shifts, Vigenère keys, and XOR Hex byte-stream masking.',
    highlights: ['Multi-Algorithm Engine', 'Round-Trip Verification', 'Live Interactive Demo'],
  },
  credentials: {
    eyebrow: 'Dhanalakshmi College of Engineering · Chennai',
    heading: 'Verified Intern & Academic Track',
    summary:
      'Combining undergraduate engineering foundations with two verified industry internships spanning applied cryptography and remote full-stack project delivery.',
    highlights: [
      'Certificate: CSL-INT-AINL-029',
      'Intern ID: THX-DEC0726-242',
      'Remote & Collaborative Delivery',
    ],
  },
};

export function HomeSection({ onNavigate, onOpenResume, onOpenCipherDemo }: HomeSectionProps) {
  const [activeLens, setActiveLens] = useState<ProfileLens>('fullstack');
  const [emailCopied, setEmailCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText('hariharangym7@gmail.com');
      setEmailCopied(true);
      window.setTimeout(() => setEmailCopied(false), 2000);
    } catch {
      setEmailCopied(false);
    }
  };

  const currentLens = LENS_DATA[activeLens];

  return (
    <div className="space-y-12">
      {/* Split Hero */}
      <section className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="space-y-6">
          <AnimatedKicker
            variant="word-cascade"
            className="text-sm font-semibold text-red-600"
          >
            Chennai, Tamil Nadu, India · Full Stack Developer
          </AnimatedKicker>

          <AnimatedHeading
            variant="word-cascade"
            text="Building dependable full-stack web systems and applied cipher tools."
            className="font-display text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]"
          />

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.25 }}
            className="max-w-xl text-base leading-relaxed text-zinc-600"
          >
            I am <strong className="font-semibold text-zinc-900">Hari Haran P</strong>, an
            engineering student at{' '}
            <strong className="font-semibold text-zinc-900">
              Dhanalakshmi College of Engineering
            </strong>{' '}
            focused on Full Stack Development, RESTful backend architecture, and practical
            cryptographic software.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.34 }}
            className="flex flex-wrap items-center gap-3 pt-1"
          >
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="inline-flex items-center gap-2 rounded-lg bg-red-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-red-700 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
            >
              <span>View Portfolio</span>
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="inline-flex items-center gap-2 rounded-lg border border-zinc-300 bg-white px-5 py-2.5 text-sm font-semibold text-zinc-800 transition-colors duration-150 hover:border-red-300 hover:bg-red-50 hover:text-red-700 whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600"
            >
              <span>Contact Me</span>
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center gap-1.5 px-3 py-2.5 text-sm font-medium text-zinc-600 transition-colors hover:text-red-600 whitespace-nowrap shrink-0"
            >
              <Download className="h-4 w-4" />
              <span>Download CV</span>
            </button>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-xs font-medium text-zinc-600 transition-colors hover:border-red-200 hover:text-red-600 whitespace-nowrap shrink-0"
            >
              {emailCopied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span className="text-emerald-700">Email Copied</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  <span>Copy Email</span>
                </>
              )}
            </button>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center justify-center lg:items-end"
        >
          <div className="flex flex-col items-center gap-3">
            <PortraitAvatar />
            <div className="text-center space-y-1">
              <p className="font-display text-lg font-bold text-zinc-900">Hari Haran P</p>
              <p className="text-xs text-zinc-500">
                Full Stack Development · Software &amp; AI Projects
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Interactive Creative Profile Lens */}
      <section className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-red-600" />
            <h2 className="font-display text-base font-bold text-zinc-900">
              Interactive Profile Snapshot
            </h2>
          </div>

          <div className="inline-flex flex-wrap gap-1 rounded-lg bg-white border border-zinc-200 p-1">
            {(
              [
                { id: 'fullstack', label: 'Full Stack Focus', icon: Code2 },
                { id: 'cipher', label: 'Cipher Project', icon: ShieldCheck },
                { id: 'credentials', label: 'Verified IDs', icon: Award },
              ] as const
            ).map(({ id, label, icon: Icon }) => {
              const active = activeLens === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveLens(id)}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active ? 'bg-red-600 text-white' : 'text-zinc-600 hover:text-zinc-900'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.div
          key={activeLens}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="grid gap-6 md:grid-cols-[1.4fr_0.6fr] items-center"
        >
          <div className="space-y-2">
            <p className="font-mono text-xs font-medium text-red-600">{currentLens.eyebrow}</p>
            <h3 className="font-display text-2xl font-bold text-zinc-900">
              {currentLens.heading}
            </h3>
            <p className="text-sm leading-relaxed text-zinc-600">{currentLens.summary}</p>
          </div>

          <div className="space-y-2 border-t pt-4 md:border-t-0 md:border-l md:pt-0 md:pl-6 border-zinc-200">
            <p className="text-xs font-semibold text-zinc-500">Key Highlights</p>
            <ul className="space-y-1.5 text-sm font-medium text-zinc-800">
              {currentLens.highlights.map((item) => (
                <li key={item} className="font-mono text-xs text-zinc-700">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </section>

      {/* 4-column Credential Strip */}
      <section className="grid grid-cols-1 gap-4 border-y border-zinc-200 py-6 sm:grid-cols-2 xl:grid-cols-4">
        <div className="space-y-1">
          <p className="text-xs font-medium text-zinc-500">Completed Internship</p>
          <p className="font-display text-base font-bold text-zinc-900">Creator Space Lab</p>
          <p className="font-mono text-xs text-red-600 tabular-nums">CSL-INT-AINL-029</p>
        </div>
        <div className="space-y-1">
          <p className="text-xs font-medium text-zinc-500">Incoming Internship</p>
          <p className="font-display text-base font-bold text-zinc-900">Thiranex EduTech LLP</p>
          <p className="font-mono text-xs text-red-600 tabular-nums">THX-DEC0726-242</p>
        </div>
        <div className="space-y-1">
          <p className="text-xs font-medium text-zinc-500">Academic Institution</p>
          <p className="font-display text-base font-bold text-zinc-900">
            Dhanalakshmi College of Engg.
          </p>
          <p className="text-xs text-zinc-500">Chennai, Tamil Nadu</p>
        </div>
        <div className="space-y-1">
          <p className="text-xs font-medium text-zinc-500">Primary Stack</p>
          <p className="font-display text-base font-bold text-zinc-900">React · Node · MongoDB</p>
          <p className="text-xs text-zinc-500">Express REST Architecture</p>
        </div>
      </section>

      {/* Two Highlight Cards */}
      <section className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-6 transition-colors hover:border-red-200">
          <div>
            <div className="flex items-center justify-between text-xs text-zinc-500">
              <span className="font-semibold text-red-600">Featured Completed Work</span>
              <span className="font-mono tabular-nums">Jun – Jul 2026</span>
            </div>
            <h2 className="mt-3 flex items-center gap-2 font-display text-xl font-bold text-zinc-900">
              <ShieldCheck className="h-5 w-5 text-red-600 shrink-0" />
              <span>Cipher and Decipher Technology</span>
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
              Completed during the Creator Space Lab internship, featuring symmetric shifting,
              polyalphabetic Vigenère keys, and XOR byte-stream encoding with deterministic
              verification.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={onOpenCipherDemo}
              className="text-sm font-semibold text-red-600 transition-colors hover:text-red-700"
            >
              Try Interactive Cipher Demo →
            </button>
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900"
            >
              Read Credentials
            </button>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-6 transition-colors hover:border-red-200">
          <div>
            <div className="flex items-center justify-between text-xs text-zinc-500">
              <span className="font-semibold text-red-600">Engineering Roadmap</span>
              <span className="font-mono tabular-nums">2026 – 2027</span>
            </div>
            <h2 className="mt-3 flex items-center gap-2 font-display text-xl font-bold text-zinc-900">
              <Compass className="h-5 w-5 text-red-600 shrink-0" />
              <span>Future Plans &amp; Full-Stack Vision</span>
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
              Preparing for remote project-based engineering at Thiranex EduTech LLP while building
              scalable React, Express, and MongoDB prototypes including Campus Connect and API
              Sentinel.
            </p>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onNavigate('portfolio')}
              className="text-sm font-semibold text-red-600 transition-colors hover:text-red-700"
            >
              Explore Future Plans →
            </button>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="text-sm font-medium text-zinc-600 transition-colors hover:text-zinc-900"
            >
              View Capabilities
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
