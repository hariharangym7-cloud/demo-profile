import { useEffect } from 'react';
import { X, Download, Printer } from 'lucide-react';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RESUME_HTML = `<!doctype html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>Hari Haran P — Curriculum Vitae</title>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; color: #18181b; max-width: 780px; margin: 40px auto; padding: 0 24px; line-height: 1.55; }
  h1 { margin: 0; font-size: 28px; color: #111827; }
  .sub { color: #dc2626; font-weight: 600; margin-top: 4px; }
  .meta { color: #52525b; font-size: 13px; margin-top: 6px; }
  h2 { font-size: 15px; text-transform: uppercase; letter-spacing: 0.06em; color: #dc2626; border-bottom: 1px solid #e4e4e7; padding-bottom: 6px; margin-top: 28px; }
  .entry { margin-top: 14px; }
  .row { display: flex; justify-content: space-between; font-weight: 600; }
  .muted { color: #52525b; font-size: 13px; }
  ul { margin: 6px 0 0 18px; padding: 0; }
  li { margin-bottom: 4px; font-size: 14px; }
</style>
</head>
<body>
  <h1>Hari Haran P</h1>
  <div class="sub">Full Stack Developer · Software &amp; Applied Security Projects</div>
  <div class="meta">Chennai, Tamil Nadu, India · hariharangym7@gmail.com · linkedin.com/in/hari-haran-p-7b20913ba/</div>

  <h2>Education</h2>
  <div class="entry">
    <div class="row"><span>Dhanalakshmi College of Engineering</span><span>Chennai, India</span></div>
    <div class="muted">Bachelor of Engineering — Computer Science &amp; Full Stack Software Engineering</div>
  </div>

  <h2>Internship Experience</h2>
  <div class="entry">
    <div class="row"><span>Thiranex EduTech LLP — Intern, Full Stack Development</span><span>Dec 07, 2026 – Jan 06, 2027</span></div>
    <div class="muted">Remote / Project-Based · Intern ID: THX-DEC0726-242</div>
    <ul>
      <li>Selected for project-based full-stack web engineering utilizing React, Node.js, Express, and database persistence.</li>
    </ul>
  </div>
  <div class="entry">
    <div class="row"><span>Creator Space Lab — Project Intern</span><span>Jun 26, 2026 – Jul 10, 2026</span></div>
    <div class="muted">Project: Cipher and Decipher Technology · Certificate ID: CSL-INT-AINL-029</div>
    <ul>
      <li>Designed and implemented multi-algorithm encryption and decryption workflows including Vigenère, Caesar, and XOR byte-stream masking.</li>
    </ul>
  </div>

  <h2>Technical Skills</h2>
  <ul>
    <li><strong>Frontend:</strong> React.js, Vite, TypeScript, Tailwind CSS, HTML5, CSS3</li>
    <li><strong>Backend &amp; APIs:</strong> Node.js, Express.js, REST API Architecture, CORS, Input Validation</li>
    <li><strong>Databases:</strong> MongoDB, Mongoose ODM, Relational Schema Design (PostgreSQL / MySQL)</li>
    <li><strong>Security &amp; Tooling:</strong> Cipher &amp; Encryption Logic, Git, GitHub, Vercel / Render Deployment</li>
  </ul>
</body>
</html>`;

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleDownloadFile = () => {
    const blob = new Blob([RESUME_HTML], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Hari_Haran_P_CV.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/50 p-4 backdrop-blur-[2px]">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="resume-modal-title"
        className="w-full max-w-2xl rounded-xl border border-zinc-200 bg-white shadow-2xl max-h-[90vh] flex flex-col"
      >
        <div className="flex items-center justify-between border-b border-zinc-200 px-6 py-4">
          <div>
            <h3 id="resume-modal-title" className="font-display text-lg font-bold text-zinc-900">
              Curriculum Vitae — Hari Haran P
            </h3>
            <p className="text-xs text-zinc-500">Chennai, Tamil Nadu, India</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 px-3 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-50"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>Print</span>
            </button>
            <button
              type="button"
              onClick={handleDownloadFile}
              className="inline-flex items-center gap-1.5 rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Save CV</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close CV preview"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-500 hover:bg-zinc-100 hover:text-zinc-900"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="overflow-y-auto p-6 space-y-6 text-sm text-zinc-700">
          <div className="border-b border-zinc-200 pb-4">
            <h4 className="font-display text-2xl font-bold text-zinc-900">Hari Haran P</h4>
            <p className="mt-1 font-medium text-red-600">
              Full Stack Development &amp; Software / AI Projects
            </p>
            <p className="mt-1.5 text-xs text-zinc-500">
              Chennai, Tamil Nadu, India · hariharangym7@gmail.com · linkedin.com/in/hari-haran-p-7b20913ba/
            </p>
          </div>

          <div>
            <h5 className="text-xs font-semibold tracking-wider text-red-600 uppercase">
              Internship Experience
            </h5>
            <div className="mt-3 space-y-4">
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-semibold text-zinc-900">
                    Thiranex EduTech LLP — Intern (Full Stack Development)
                  </p>
                  <span className="font-mono text-xs text-zinc-500">Dec 07, 2026 – Jan 06, 2027</span>
                </div>
                <p className="mt-0.5 text-xs text-zinc-500">
                  Remote / Project-Based · Intern ID: <span className="font-mono">THX-DEC0726-242</span>
                </p>
              </div>
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="font-semibold text-zinc-900">
                    Creator Space Lab — Project: Cipher and Decipher Technology
                  </p>
                  <span className="font-mono text-xs text-zinc-500">Jun 26, 2026 – Jul 10, 2026</span>
                </div>
                <p className="mt-0.5 text-xs text-zinc-500">
                  Completed Internship · Certificate ID:{' '}
                  <span className="font-mono">CSL-INT-AINL-029</span>
                </p>
              </div>
            </div>
          </div>

          <div>
            <h5 className="text-xs font-semibold tracking-wider text-red-600 uppercase">
              Education
            </h5>
            <div className="mt-2">
              <p className="font-semibold text-zinc-900">Dhanalakshmi College of Engineering</p>
              <p className="text-xs text-zinc-500">Chennai, Tamil Nadu, India</p>
            </div>
          </div>

          <div>
            <h5 className="text-xs font-semibold tracking-wider text-red-600 uppercase">
              Core Stack
            </h5>
            <p className="mt-2 leading-relaxed text-zinc-600">
              React.js · Vite · TypeScript · Tailwind CSS · Node.js · Express.js · MongoDB · Mongoose ·
              REST APIs · Cipher &amp; Encryption Workflows · Git
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
