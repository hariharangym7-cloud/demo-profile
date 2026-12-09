import { useEffect, useState, type FormEvent } from 'react';
import { motion } from 'motion/react';
import {
  Mail,
  MapPin,
  Building2,
  Linkedin,
  Github,
  Download,
  Send,
  CheckCircle2,
} from 'lucide-react';
import { AnimatedHeading, AnimatedKicker } from '../components/AnimatedText';

interface ContactSectionProps {
  onOpenResume: () => void;
}

export function ContactSection({ onOpenResume }: ContactSectionProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmation, setConfirmation] = useState('');

  useEffect(() => {
    if (!confirmation) return;
    const timer = window.setTimeout(() => {
      setConfirmation('');
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [confirmation]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    setConfirmation('');

    setSubmitting(true);
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });
      const data = (await response.json()) as { message?: string; error?: string };

      if (!response.ok) {
        throw new Error(data.error || 'Unable to send message.');
      }

      setName('');
      setEmail('');
      setMessage('');
      setConfirmation(data.message || 'Message sent successfully');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send message right now.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="space-y-10">
      <header className="space-y-3 border-b border-zinc-200 pb-6">
        <AnimatedKicker variant="ink-focus" className="text-sm font-semibold text-red-600">
          Contact
        </AnimatedKicker>
        <AnimatedHeading
          variant="ink-focus"
          text="Let's connect about internships and full-stack roles."
          className="font-display text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl"
        />
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.22 }}
          className="max-w-2xl text-base leading-relaxed text-zinc-600"
        >
          Send a direct inquiry below—every message is saved securely to the backend database.
        </motion.p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Left Column: Contact Details, Social Links & Download CV */}
        <motion.div
          initial={{ opacity: 0, x: -12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.12 }}
          className="space-y-6 rounded-xl border border-zinc-200 bg-zinc-50/70 p-6 sm:p-8 flex flex-col justify-between"
        >
          <div className="space-y-6">
            <div>
              <h2 className="font-display text-xl font-bold text-zinc-900">Direct Details</h2>
              <p className="mt-1 text-sm text-zinc-600">
                Open to software engineering internships, backend APIs, and web projects.
              </p>
            </div>

            <div className="space-y-4 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 text-red-600 shrink-0" />
                <div>
                  <p className="text-xs font-medium text-zinc-500">Email</p>
                  <a
                    href="mailto:hariharangym7@gmail.com"
                    className="font-medium text-zinc-900 hover:text-red-600 transition-colors"
                  >
                    hariharangym7@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-red-600 shrink-0" />
                <div>
                  <p className="text-xs font-medium text-zinc-500">Location</p>
                  <p className="font-medium text-zinc-900">Chennai, Tamil Nadu, India</p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Building2 className="mt-0.5 h-4 w-4 text-red-600 shrink-0" />
                <div>
                  <p className="text-xs font-medium text-zinc-500">Institution</p>
                  <p className="font-medium text-zinc-900">Dhanalakshmi College of Engineering</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-200 space-y-3">
              <p className="text-xs font-semibold text-zinc-700">Social Profiles</p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="https://www.linkedin.com/in/hari-haran-p-7b20913ba/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:border-red-300 hover:text-red-600"
                >
                  <Linkedin className="h-4 w-4 text-red-600" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href="https://github.com/hariharan-p"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold text-zinc-800 transition-colors hover:border-red-300 hover:text-red-600"
                >
                  <Github className="h-4 w-4 text-red-600" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-zinc-200">
            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-700 transition-colors hover:bg-red-600 hover:text-white"
            >
              <Download className="h-4 w-4" />
              <span>Download CV</span>
            </button>
          </div>
        </motion.div>

        {/* Right Column: Contact Form */}
        <motion.div
          initial={{ opacity: 0, x: 12 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4, delay: 0.16 }}
          className="rounded-xl border border-zinc-200 bg-white p-6 sm:p-8"
        >
          <h2 className="font-display text-xl font-bold text-zinc-900">Send a Message</h2>
          <p className="mt-1 text-sm text-zinc-600">
            Fill out the form and your note will be persisted directly via{' '}
            <span className="font-mono text-xs text-zinc-700">/api/contact</span>.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            {error && (
              <div
                role="alert"
                className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-700"
              >
                {error}
              </div>
            )}

            {confirmation && (
              <div
                role="status"
                aria-live="polite"
                className="flex items-center gap-2.5 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-800 transition-opacity duration-300"
              >
                <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                <span>{confirmation}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold text-zinc-700">
                Your Name
                <input
                  type="text"
                  required
                  minLength={2}
                  maxLength={100}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Recruiter or collaborator name"
                  className="mt-1.5 w-full rounded-lg border border-zinc-200 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-red-600 focus:outline-none"
                />
              </label>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-700">
                Email Address
                <input
                  type="email"
                  required
                  maxLength={160}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="mt-1.5 w-full rounded-lg border border-zinc-200 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-red-600 focus:outline-none"
                />
              </label>
            </div>

            <div>
              <label className="block text-xs font-semibold text-zinc-700">
                Message
                <textarea
                  required
                  rows={5}
                  minLength={5}
                  maxLength={2000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share internship details, project scope, or interview availability..."
                  className="mt-1.5 w-full rounded-lg border border-zinc-200 px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-red-600 focus:outline-none"
                />
              </label>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-red-600 px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-red-700 disabled:opacity-60 whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-red-600 focus-visible:ring-offset-2"
            >
              <Send className="h-4 w-4" />
              <span>{submitting ? 'Sending...' : 'Send Message'}</span>
            </button>
          </form>
        </motion.div>
      </div>
    </div>
  );
}
