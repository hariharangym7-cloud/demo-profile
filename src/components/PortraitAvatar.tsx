import { useState } from 'react';

interface PortraitAvatarProps {
  sizeClass?: string;
  className?: string;
}

/**
 * Frames Hari Haran P's circular headshot cleanly out of the provided
 * /assets/aistudio/image_542dae8e.png asset without modifying the source file.
 */
export function PortraitAvatar({ sizeClass = 'w-64 h-64 sm:w-72 sm:h-72 lg:w-80 lg:h-80', className = '' }: PortraitAvatarProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className={`relative overflow-hidden rounded-full bg-zinc-100 ring-4 ring-white shadow-[0_12px_36px_-12px_rgba(220,38,38,0.22)] border border-red-200 ${sizeClass} ${className}`}
    >
      {!imgError ? (
        <img
          src="/assets/aistudio/image_542dae8e.png"
          alt="Portrait of Hari Haran P, Full Stack Developer"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="absolute left-1/2 top-1/2 max-w-none select-none pointer-events-none"
          style={{
            width: '234%',
            height: 'auto',
            transform: 'translate(-41.45%, -53.5%)',
          }}
        />
      ) : (
        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-red-50 to-white text-red-700">
          <span className="font-display text-4xl font-bold tracking-tight">HH</span>
          <span className="mt-1 text-xs font-medium text-zinc-500">Hari Haran P</span>
        </div>
      )}
    </div>
  );
}
