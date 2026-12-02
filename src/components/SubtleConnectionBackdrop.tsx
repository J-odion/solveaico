import { motion } from 'motion/react';

export function SubtleConnectionBackdrop() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 900"
      preserveAspectRatio="none"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full opacity-[0.18]"
      fill="none"
    >
      <motion.path
        d="M-40 160 C 300 80, 620 260, 960 150 S 1300 240, 1480 130"
        stroke="#7ea5d8"
        strokeWidth="1.2"
        strokeDasharray="6 10"
        animate={{ strokeDashoffset: [0, -64] }}
        transition={{ duration: 14, repeat: Infinity, ease: 'linear' }}
      />
      <motion.path
        d="M-40 480 C 280 390, 560 580, 880 440 S 1240 520, 1480 400"
        stroke="#9bb7db"
        strokeWidth="1.2"
        strokeDasharray="5 11"
        animate={{ strokeDashoffset: [0, 64] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
      />
      <motion.path
        d="M-40 760 C 340 680, 680 820, 1020 710 S 1320 790, 1480 690"
        stroke="#7ea5d8"
        strokeWidth="1"
        strokeDasharray="4 12"
        animate={{ strokeDashoffset: [0, -48] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
      />
      {[
        { cx: 180, cy: 145, delay: 0 },
        { cx: 740, cy: 190, delay: 1.1 },
        { cx: 1220, cy: 175, delay: 2.2 },
        { cx: 360, cy: 465, delay: 0.7 },
        { cx: 920, cy: 445, delay: 1.8 },
        { cx: 640, cy: 740, delay: 1.3 },
      ].map((n, i) => (
        <motion.circle
          key={i}
          cx={n.cx}
          cy={n.cy}
          r="3"
          fill="#2563eb"
          animate={{ opacity: [0.15, 0.55, 0.15] }}
          transition={{ duration: 4.5, delay: n.delay, repeat: Infinity, ease: 'easeInOut' }}
        />
      ))}
    </svg>
  );
}
