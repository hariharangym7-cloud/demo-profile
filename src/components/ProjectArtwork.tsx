interface ProjectArtworkProps {
  title: string;
  category: 'Completed Project' | 'Future Plans';
  hasCipherDemo?: boolean;
}

export function ProjectArtwork({ title, category, hasCipherDemo }: ProjectArtworkProps) {
  const isCompleted = category === 'Completed Project';

  if (hasCipherDemo) {
    return (
      <div className="relative h-40 w-full overflow-hidden rounded-t-xl border-b border-zinc-200 bg-zinc-950 p-5 text-white flex flex-col justify-between">
        <div className="flex items-center justify-between text-[11px] font-mono text-red-400">
          <span>AES / VIGENÈRE / XOR</span>
          <span>CSL-INT-AINL-029</span>
        </div>
        <svg viewBox="0 0 360 72" className="w-full h-16" aria-hidden="true">
          <rect x="6" y="16" width="84" height="40" rx="6" fill="#18181b" stroke="#3f3f46" />
          <text x="48" y="40" textAnchor="middle" fill="#e4e4e7" fontSize="11" fontFamily="monospace">
            PLAIN
          </text>
          <path d="M96 36 L132 36" stroke="#ef4444" strokeWidth="2" strokeDasharray="4 3" />
          <polygon points="130,31 139,36 130,41" fill="#ef4444" />
          <rect x="142" y="12" width="76" height="48" rx="6" fill="#991b1b" stroke="#ef4444" />
          <text x="180" y="34" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="600" fontFamily="monospace">
            CIPHER
          </text>
          <text x="180" y="48" textAnchor="middle" fill="#fecaca" fontSize="9" fontFamily="monospace">
            KEY HASH
          </text>
          <path d="M224 36 L260 36" stroke="#ef4444" strokeWidth="2" strokeDasharray="4 3" />
          <polygon points="258,31 267,36 258,41" fill="#ef4444" />
          <rect x="270" y="16" width="84" height="40" rx="6" fill="#18181b" stroke="#3f3f46" />
          <text x="312" y="40" textAnchor="middle" fill="#fca5a5" fontSize="11" fontFamily="monospace">
            0x7F 3A
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`relative h-40 w-full overflow-hidden rounded-t-xl border-b border-zinc-200 p-5 flex flex-col justify-between ${
        isCompleted ? 'bg-red-50/60' : 'bg-zinc-50'
      }`}
    >
      <div className="flex items-center justify-between text-[11px] font-mono text-zinc-500">
        <span>{isCompleted ? 'PRODUCTION BUILD' : 'ARCHITECTURE ROADMAP'}</span>
        <span className="text-red-600 font-medium">FULL STACK</span>
      </div>
      <div className="flex items-end justify-between gap-4">
        <div className="space-y-1.5">
          <div className="h-1.5 w-12 rounded-full bg-red-600" />
          <p className="font-display text-sm font-semibold text-zinc-900 line-clamp-1">{title}</p>
        </div>
        <svg viewBox="0 0 96 48" className="w-24 h-12 shrink-0" aria-hidden="true">
          <rect x="4" y="8" width="24" height="32" rx="4" fill="#ffffff" stroke="#e4e4e7" />
          <rect x="36" y="4" width="24" height="40" rx="4" fill="#ffffff" stroke="#dc2626" />
          <rect x="68" y="12" width="24" height="28" rx="4" fill="#ffffff" stroke="#e4e4e7" />
          <line x1="28" y1="24" x2="36" y2="24" stroke="#dc2626" strokeWidth="1.5" />
          <line x1="60" y1="24" x2="68" y2="24" stroke="#dc2626" strokeWidth="1.5" />
        </svg>
      </div>
    </div>
  );
}
