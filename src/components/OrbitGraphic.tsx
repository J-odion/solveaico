import { motion } from 'motion/react';

export type OrbState = 'idle' | 'listening' | 'speaking' | 'synthesizing' | 'approval';

const STATE_PALETTES: Record<
  OrbState,
  { core: string; ring: string; glow: string; speed: number }
> = {
  idle: {
    core: 'from-[#041e42] via-[#0c3c82] to-[#2563eb]',
    ring: 'conic-gradient(from 0deg, #60a5fa, #2563eb, #041e42, #38bdf8, #60a5fa)',
    glow: 'rgba(37, 99, 235, 0.35)',
    speed: 10,
  },
  listening: {
    core: 'from-[#041e42] via-[#1d4ed8] to-[#38bdf8]',
    ring: 'conic-gradient(from 0deg, #38bdf8, #818cf8, #2563eb, #34d399, #38bdf8)',
    glow: 'rgba(56, 189, 248, 0.5)',
    speed: 6,
  },
  speaking: {
    core: 'from-[#062049] via-[#2563eb] to-[#34d399]',
    ring: 'conic-gradient(from 0deg, #34d399, #60a5fa, #2563eb, #818cf8, #34d399)',
    glow: 'rgba(52, 211, 153, 0.52)',
    speed: 3.4,
  },
  synthesizing: {
    core: 'from-[#041226] via-[#4f46e5] to-[#60a5fa]',
    ring: 'conic-gradient(from 0deg, #818cf8, #38bdf8, #2563eb, #c084fc, #818cf8)',
    glow: 'rgba(99, 102, 241, 0.55)',
    speed: 2.6,
  },
  approval: {
    core: 'from-[#041e42] via-[#1d4ed8] to-[#f59e0b]',
    ring: 'conic-gradient(from 0deg, #fbbf24, #60a5fa, #2563eb, #fde68a, #fbbf24)',
    glow: 'rgba(245, 158, 11, 0.45)',
    speed: 5,
  },
};

export function OrbitGraphic({
  className = '',
  state = 'idle',
}: {
  className?: string;
  maskSize?: string;
  maskPosition?: string;
  state?: OrbState;
}) {
  const palette = STATE_PALETTES[state];

  return (
    <div
      className={`relative flex size-full items-center justify-center ${className}`}
      aria-hidden="true"
    >
      {/* Outer Ambient Halo */}
      <motion.div
        animate={{
          scale: state === 'speaking' ? [1, 1.18, 0.98, 1.14, 1] : [1, 1.08, 1],
          opacity: state === 'speaking' ? [0.55, 0.9, 0.55] : [0.35, 0.6, 0.35],
        }}
        transition={{
          duration: state === 'speaking' ? 1.5 : 3.4,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className="pointer-events-none absolute inset-[6%] rounded-full blur-md"
        style={{ background: palette.glow }}
      />

      {/* Rotating Plasma Ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: palette.speed, repeat: Infinity, ease: 'linear' }}
        className="absolute inset-[8%] rounded-full p-[2.5px]"
        style={{ background: palette.ring }}
      >
        <div className={`size-full rounded-full bg-gradient-to-br ${palette.core}`} />
      </motion.div>

      {/* Counter-Rotating Inner Glass Ring */}
      <motion.div
        animate={{
          rotate: -360,
          scale: state === 'speaking' ? [0.94, 1.04, 0.94] : [1, 1.02, 1],
        }}
        transition={{
          rotate: { duration: palette.speed * 1.4, repeat: Infinity, ease: 'linear' },
          scale: { duration: 1.4, repeat: Infinity, ease: 'easeInOut' },
        }}
        className="absolute inset-[19%] rounded-full border border-white/35 bg-white/10 backdrop-blur-[2px]"
      />

      {/* Luminous Specular Core */}
      <motion.div
        animate={{
          scale: state === 'speaking' ? [0.88, 1.15, 0.92, 1.1, 0.88] : [0.95, 1.05, 0.95],
          opacity: [0.85, 1, 0.85],
        }}
        transition={{ duration: state === 'speaking' ? 1.1 : 2.8, repeat: Infinity, ease: 'easeInOut' }}
        className="relative size-[36%] rounded-full bg-gradient-to-tr from-[#60a5fa] via-white to-[#bfdbfe] shadow-[0_0_18px_rgba(255,255,255,0.85)]"
      />
    </div>
  );
}
