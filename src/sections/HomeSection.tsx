import { ArrowRight, Download, ShieldCheck, Compass } from 'lucide-react';
import { PortraitAvatar } from '../components/PortraitAvatar';
import type { SectionId } from '../types';

interface HomeSectionProps {
  onNavigate: (section: SectionId) => void;
  onOpenResume: () => void;
  onOpenCipherDemo: () => void;
}

export function HomeSection({ onNavigate, onOpenResume, onOpenCipherDemo }: HomeSectionProps) {
  return (
    <div className="space-y-12">
      {/* Split Hero */}
      <section className="grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr]">
        <div className="space-y-6">
          <p className="text-sm font-semibold text-red-600">
            Chennai, Tamil Nadu, India · Full Stack Developer
          </p>

          <h1
            className="font-display text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]"
            style={{ textWrap: 'balance' }}
          >
            Building dependable full-stack web systems and applied cipher tools.
          </h1>

          <p className="max-w-xl text-base leading-relaxed text-zinc-600">
            I am <strong className="font-semibold text-zinc-900">Hari Haran P</strong>, an
            engineering student at{' '}
            <strong className="font-semibold text-zinc-900">
              Dhanalakshmi College of Engineering
            </strong>{' '}
            focused on Full Stack Development, RESTful backend architecture, and practical
            cryptographic software.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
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
          </div>
        </div>

        <div className="flex justify-center lg:justify-end">
          <div className="flex flex-col items-center gap-4">
            <PortraitAvatar />
            <div className="text-center">
              <p className="font-display text-lg font-bold text-zinc-900">Hari Haran P</p>
              <p className="text-xs text-zinc-500">
                Full Stack Development · Software &amp; AI Projects
              </p>
            </div>
          </div>
        </div>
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
        <div className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-zinc-50/70 p-6">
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

        <div className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-6">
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
