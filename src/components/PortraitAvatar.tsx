import { useState, type MouseEvent } from 'react';
import { motion } from 'motion/react';

interface PortraitAvatarProps {
  sizeClass?: string;
  className?: string;
}

/**
 * Frames Hari Haran P's circular headshot cleanly out of /assets/aistudio/image_542dae8e.png
 * inside an editorial rotating-ring SVG frame with subtle 3D pointer tilt.
 */
export function PortraitAvatar({
  sizeClass = 'w-56 h-56 sm:w-64 sm:h-64 lg:w-72 lg:h-72',
  className = '',
}: PortraitAvatarProps) {
  const [imgError, setImgError] = useState(false);
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rotateX: Number((-py * 10).toFixed(2)),
      rotateY: Number((px * 10).toFixed(2)),
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{
        rotateX: tilt.rotateX,
        rotateY: tilt.rotateY,
      }}
      transition={{ type: 'spring', stiffness: 220, damping: 20 }}
      style={{ perspective: 900, transformStyle: 'preserve-3d' }}
      className={`relative flex items-center justify-center p-6 ${className}`}
    >
      {/* Rotating editorial typographic ring */}
      <motion.svg
        viewBox="0 0 260 260"
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full text-red-600/80"
        animate={{ rotate: 360 }}
        transition={{ repeat: Infinity, duration: 36, ease: 'linear' }}
      >
        <defs>
          <path
            id="portrait-orbit-path"
            d="M 130, 130 m -114, 0 a 114,114 0 1,1 228,0 a 114,114 0 1,1 -228,0"
          />
        </defs>
        <circle
          cx="130"
          cy="130"
          r="102"
          fill="none"
          stroke="#fecaca"
          strokeWidth="1"
          strokeDasharray="4 6"
        />
        <text
          fill="currentColor"
          fontSize="9.5"
          fontWeight="600"
          letterSpacing="3.1"
          className="font-mono uppercase"
        >
          <textPath href="#portrait-orbit-path" startOffset="0%">
            FULL STACK DEVELOPER · CHENNAI · CIPHER &amp; SOFTWARE ·
          </textPath>
        </text>
      </motion.svg>

      {/* Crisp geometric corner crosshair ticks */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 rounded-full border border-zinc-200/80"
      />

      {/* Inner circular portrait */}
      <div
        className={`relative z-10 overflow-hidden rounded-full bg-zinc-100 ring-4 ring-white shadow-[0_18px_42px_-14px_rgba(220,38,38,0.28)] border-2 border-red-600/85 ${sizeClass}`}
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
    </motion.div>
  );
}
