import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export type HeadingAnimationVariant =
  | 'word-cascade'
  | 'cipher-decode'
  | 'curtain-wipe'
  | 'perspective-flip'
  | 'ink-focus';

interface AnimatedHeadingProps {
  text: string;
  variant: HeadingAnimationVariant;
  className?: string;
}

const CIPHER_GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*';

/**
 * Renders 5 distinct page-opening text animations tailored to each portfolio view.
 */
export function AnimatedHeading({ text, variant, className = '' }: AnimatedHeadingProps) {
  if (variant === 'word-cascade') {
    const words = text.split(' ');
    return (
      <h1 className={className} style={{ textWrap: 'balance' }}>
        {words.map((word, idx) => (
          <span key={`${word}-${idx}`} className="inline-block overflow-hidden align-bottom mr-[0.26em]">
            <motion.span
              className="inline-block"
              initial={{ y: '110%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{
                duration: 0.48,
                delay: idx * 0.045,
                ease: [0.16, 1, 0.3, 1],
              }}
            >
              {word}
            </motion.span>
          </span>
        ))}
      </h1>
    );
  }

  if (variant === 'cipher-decode') {
    return <CipherDecodeHeading text={text} className={className} />;
  }

  if (variant === 'curtain-wipe') {
    return (
      <div className="relative overflow-hidden">
        <motion.h1
          className={className}
          style={{ textWrap: 'balance' }}
          initial={{ clipPath: 'inset(0 100% 0 0)', x: -14, opacity: 0.4 }}
          animate={{ clipPath: 'inset(0 0% 0 0)', x: 0, opacity: 1 }}
          transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
        >
          {text}
        </motion.h1>
        <motion.div
          aria-hidden="true"
          className="mt-2 h-[2px] w-24 origin-left bg-red-600"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.55, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    );
  }

  if (variant === 'perspective-flip') {
    const words = text.split(' ');
    return (
      <h1 className={className} style={{ textWrap: 'balance', perspective: '900px' }}>
        {words.map((word, idx) => (
          <motion.span
            key={`${word}-${idx}`}
            className="inline-block mr-[0.26em] origin-bottom"
            initial={{ rotateX: 65, y: 16, opacity: 0 }}
            animate={{ rotateX: 0, y: 0, opacity: 1 }}
            transition={{
              duration: 0.52,
              delay: idx * 0.05,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            {word}
          </motion.span>
        ))}
      </h1>
    );
  }

  // 'ink-focus'
  return (
    <motion.h1
      className={className}
      style={{ textWrap: 'balance' }}
      initial={{ opacity: 0, filter: 'blur(10px)', scale: 0.97, y: 8 }}
      animate={{ opacity: 1, filter: 'blur(0px)', scale: 1, y: 0 }}
      transition={{ duration: 0.58, ease: [0.16, 1, 0.3, 1] }}
    >
      {text}
    </motion.h1>
  );
}

function CipherDecodeHeading({ text, className }: { text: string; className: string }) {
  const [displayText, setDisplayText] = useState(text);

  useEffect(() => {
    let frame = 0;
    const totalFrames = 18;
    const interval = window.setInterval(() => {
      frame += 1;
      const lockedCount = Math.floor((frame / totalFrames) * text.length);

      const scrambled = text
        .split('')
        .map((char, index) => {
          if (char === ' ' || char === '.' || char === ',') return char;
          if (index < lockedCount) return char;
          const glyphIndex = (index * 7 + frame * 3) % CIPHER_GLYPHS.length;
          return CIPHER_GLYPHS[glyphIndex];
        })
        .join('');

      setDisplayText(scrambled);
      if (frame >= totalFrames) {
        setDisplayText(text);
        window.clearInterval(interval);
      }
    }, 28);

    return () => window.clearInterval(interval);
  }, [text]);

  return (
    <motion.h1
      className={className}
      style={{ textWrap: 'balance' }}
      initial={{ opacity: 0.4, x: -8 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
    >
      {displayText}
    </motion.h1>
  );
}

interface AnimatedKickerProps {
  children: string;
  variant: HeadingAnimationVariant;
  className?: string;
}

export function AnimatedKicker({ children, variant, className = '' }: AnimatedKickerProps) {
  if (variant === 'ink-focus') {
    return (
      <motion.p
        className={className}
        initial={{ opacity: 0, x: -10 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
      >
        <span>{children}</span>
        <motion.span
          aria-hidden="true"
          className="ml-1 inline-block h-3.5 w-[2px] align-middle bg-red-600"
          animate={{ opacity: [1, 0, 1, 0] }}
          transition={{ duration: 1.4, times: [0, 0.45, 0.7, 1] }}
        />
      </motion.p>
    );
  }

  const xOffset = variant === 'curtain-wipe' ? -18 : variant === 'cipher-decode' ? 12 : -10;

  return (
    <motion.p
      className={className}
      initial={{ opacity: 0, x: xOffset }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.p>
  );
}
