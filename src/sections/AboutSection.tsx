import { useState } from 'react';
import { motion } from 'motion/react';
import { Award, Briefcase, GraduationCap, Code2 } from 'lucide-react';
import { AnimatedHeading, AnimatedKicker } from '../components/AnimatedText';

type AboutTab = 'skills' | 'experience' | 'education';

export function AboutSection() {
  const [activeTab, setActiveTab] = useState<AboutTab>('experience');

  return (
    <div className="space-y-10">
      <header className="space-y-3 border-b border-zinc-200 pb-6">
        <AnimatedKicker variant="cipher-decode" className="text-sm font-semibold text-red-600">
          About &amp; Background
        </AnimatedKicker>
        <AnimatedHeading
          variant="cipher-decode"
          text="Engineering practical web software with cryptographic rigor."
          className="font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl"
        />
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.25 }}
          className="max-w-2xl text-base leading-relaxed text-zinc-600"
        >
          Based in Chennai, Tamil Nadu, I study at{' '}
          <strong className="font-semibold text-zinc-900">
            Dhanalakshmi College of Engineering
          </strong>{' '}
          and specialize in turning clean user interfaces, structured REST APIs, and database
          schemas into reliable full-stack applications.
        </motion.p>
      </header>

      {/* Interactive Segmented Tab Controls */}
      <div className="space-y-6">
        <div
          role="tablist"
          aria-label="About details"
          className="inline-flex flex-wrap gap-1 rounded-lg bg-zinc-100 p-1"
        >
          {(
            [
              { id: 'experience', label: 'Experience', icon: Briefcase },
              { id: 'skills', label: 'Skills', icon: Code2 },
              { id: 'education', label: 'Education', icon: GraduationCap },
            ] as const
          ).map(({ id, label, icon: Icon }) => {
            const isSelected = activeTab === id;
            return (
              <button
                key={id}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveTab(id)}
                className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 ${
                  isSelected
                    ? 'bg-white text-red-700 shadow-sm'
                    : 'text-zinc-600 hover:text-zinc-900'
                }`}
              >
                <Icon className={`h-4 w-4 ${isSelected ? 'text-red-600' : 'text-zinc-400'}`} />
                <span>{label}</span>
              </button>
            );
          })}
        </div>

        {/* Experience Tab */}
        {activeTab === 'experience' && (
          <motion.div
            key="experience"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            role="tabpanel"
            className="grid gap-6 md:grid-cols-2"
          >
            <article className="rounded-xl border border-zinc-200 bg-white p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
                <span className="font-semibold text-red-600">Incoming Internship Offer</span>
                <span className="font-mono tabular-nums">Dec 07, 2026 – Jan 06, 2027</span>
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-zinc-900">
                  Thiranex EduTech LLP
                </h2>
                <p className="mt-1 text-sm font-medium text-zinc-700">
                  Intern — Full Stack Development · Remote / Project-Based
                </p>
              </div>
              <p className="text-sm leading-relaxed text-zinc-600">
                Selected for project-based full-stack engineering delivering modular React
                interfaces, Express REST APIs, and database-backed features across collaborative
                sprints.
              </p>
              <div className="pt-3 border-t border-zinc-100 flex items-center justify-between text-xs text-zinc-500">
                <span>Intern ID</span>
                <span className="font-mono font-medium text-zinc-900 tabular-nums">
                  THX-DEC0726-242
                </span>
              </div>
            </article>

            <article className="rounded-xl border border-zinc-200 bg-zinc-50/70 p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-zinc-500">
                <span className="font-semibold text-red-600">Completed Internship</span>
                <span className="font-mono tabular-nums">Jun 26, 2026 – Jul 10, 2026</span>
              </div>
              <div>
                <h2 className="font-display text-xl font-bold text-zinc-900">
                  Creator Space Lab
                </h2>
                <p className="mt-1 text-sm font-medium text-zinc-700">
                  Project: Cipher and Decipher Technology
                </p>
              </div>
              <p className="text-sm leading-relaxed text-zinc-600">
                Designed and built an applied encryption and decryption workflow implementing
                substitution, polyalphabetic key shifting, and deterministic byte-level encoding
                with clean round-trip validation.
              </p>
              <div className="pt-3 border-t border-zinc-200/80 flex items-center justify-between text-xs text-zinc-500">
                <span className="inline-flex items-center gap-1.5">
                  <Award className="h-3.5 w-3.5 text-red-600" />
                  <span>Certificate ID</span>
                </span>
                <span className="font-mono font-medium text-zinc-900 tabular-nums">
                  CSL-INT-AINL-029
                </span>
              </div>
            </article>
          </motion.div>
        )}

        {/* Skills Tab */}
        {activeTab === 'skills' && (
          <motion.div
            key="skills"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            role="tabpanel"
            className="grid gap-6 md:grid-cols-3"
          >
            <div className="rounded-xl border border-zinc-200 bg-white p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-zinc-900">
                01. Frontend Engineering
              </h2>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Accessible, responsive component architectures with crisp visual hierarchy.
              </p>
              <ul className="space-y-2 pt-2 border-t border-zinc-100 text-sm text-zinc-700">
                <li>React.js &amp; Vite</li>
                <li>TypeScript &amp; Modern ES2022+</li>
                <li>Tailwind CSS · HTML5 · CSS3</li>
                <li>Responsive &amp; Keyboard-First UI</li>
              </ul>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-zinc-900">
                02. Backend &amp; Databases
              </h2>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Structured REST endpoints, schema modeling, and persistent data storage.
              </p>
              <ul className="space-y-2 pt-2 border-t border-zinc-100 text-sm text-zinc-700">
                <li>Node.js &amp; Express.js</li>
                <li>MongoDB &amp; Mongoose ODM</li>
                <li>PostgreSQL / MySQL Relational Design</li>
                <li>REST API Validation &amp; CORS</li>
              </ul>
            </div>

            <div className="rounded-xl border border-zinc-200 bg-white p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-zinc-900">
                03. Security &amp; Deployment
              </h2>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Applied cipher logic, clean version control, and cloud hosting workflows.
              </p>
              <ul className="space-y-2 pt-2 border-t border-zinc-100 text-sm text-zinc-700">
                <li>Cipher &amp; Decipher Algorithms</li>
                <li>Data Encoding &amp; Integrity Checks</li>
                <li>Git &amp; GitHub Collaboration</li>
                <li>Vercel · Render · Netlify Ready</li>
              </ul>
            </div>
          </motion.div>
        )}

        {/* Education Tab */}
        {activeTab === 'education' && (
          <motion.div
            key="education"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.25 }}
            role="tabpanel"
            className="rounded-xl border border-zinc-200 bg-white p-6 sm:p-8 space-y-5"
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <p className="text-xs font-semibold text-red-600">Undergraduate Engineering</p>
                <h2 className="mt-1 font-display text-2xl font-bold text-zinc-900">
                  Dhanalakshmi College of Engineering
                </h2>
              </div>
              <span className="text-sm font-medium text-zinc-500">
                Chennai, Tamil Nadu, India
              </span>
            </div>

            <p className="text-sm leading-relaxed text-zinc-600 max-w-2xl">
              Pursuing engineering studies with dedicated focus on full-stack web systems, software
              architecture, database management, and applied software/AI security tooling.
            </p>

            <div className="grid gap-4 pt-4 border-t border-zinc-100 sm:grid-cols-2">
              <div>
                <h3 className="text-xs font-semibold text-zinc-900">Core Coursework</h3>
                <p className="mt-1.5 text-sm text-zinc-600 leading-relaxed">
                  Data Structures · Object-Oriented Design · Database Management Systems · Computer
                  Networks · Web Technologies
                </p>
              </div>
              <div>
                <h3 className="text-xs font-semibold text-zinc-900">Applied Focus</h3>
                <p className="mt-1.5 text-sm text-zinc-600 leading-relaxed">
                  Full Stack MERN Architecture · Cryptographic Algorithms · API Security &amp;
                  Deployment Pipelines
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
