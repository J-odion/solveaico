import { motion } from 'motion/react';

/**
 * Full-width edge-to-edge architectural "Solve AI" footer wordmark.
 * Uses a responsive SVG viewBox so the letterforms span cleanly from left to right
 * on every viewport, layered with a subtle ambient aurora, metallic gradient fill,
 * hairline highlight stroke, and a soft bottom fade into the page floor.
 */
export function FooterWordmark() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden border-t border-[#dde5ef]/75 pt-6 select-none sm:pt-8"
    >
      {/* Subtle rising cobalt & amber ambient halo behind the wordmark */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[85%] bg-[radial-gradient(60%_90%_at_50%_100%,rgba(37,99,235,0.14)_0%,rgba(4,30,66,0.04)_55%,transparent_100%)]" />
      <div className="pointer-events-none absolute left-[12%] bottom-0 h-[140px] w-[260px] rounded-full bg-[#f59e0b]/10 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 26 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.75, ease: 'easeOut' }}
        className="relative mx-auto w-full px-2 sm:px-4"
        style={{
          WebkitMaskImage: 'linear-gradient(180deg, rgba(0,0,0,1) 52%, rgba(0,0,0,0.45) 86%, rgba(0,0,0,0.08) 100%)',
          maskImage: 'linear-gradient(180deg, rgba(0,0,0,1) 52%, rgba(0,0,0,0.45) 86%, rgba(0,0,0,0.08) 100%)',
        }}
      >
        <svg
          viewBox="0 0 1200 235"
          preserveAspectRatio="xMidYMid meet"
          className="block h-auto w-full overflow-visible"
        >
          <defs>
            <linearGradient id="solveWordmarkFill" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#041e42" />
              <stop offset="48%" stopColor="#0b3574" />
              <stop offset="82%" stopColor="#1d4ed8" />
              <stop offset="100%" stopColor="#3b82f6" />
            </linearGradient>

            <linearGradient id="solveWordmarkStroke" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#041e42" stopOpacity="0.1" />
            </linearGradient>

            <linearGradient id="solveWordmarkSheen" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="45%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="50%" stopColor="#93c5fd" stopOpacity="0.5" />
              <stop offset="55%" stopColor="#ffffff" stopOpacity="0" />
              <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
              <animateTransform
                attributeName="gradientTransform"
                type="translate"
                from="-1 0"
                to="1 0"
                dur="6s"
                repeatCount="indefinite"
              />
            </linearGradient>
          </defs>

          {/* Subtle architectural depth shadow */}
          <text
            x="600"
            y="204"
            textAnchor="middle"
            textLength="1180"
            lengthAdjust="spacingAndGlyphs"
            className="font-display"
            fontSize="245"
            fontWeight="900"
            letterSpacing="-10"
            fill="#041e42"
            fillOpacity="0.06"
            transform="translate(0, 8)"
          >
            Solve AI
          </text>

          {/* Main sculptural gradient fill + precision edge stroke */}
          <text
            x="600"
            y="204"
            textAnchor="middle"
            textLength="1180"
            lengthAdjust="spacingAndGlyphs"
            className="font-display"
            fontSize="245"
            fontWeight="900"
            letterSpacing="-10"
            fill="url(#solveWordmarkFill)"
            stroke="url(#solveWordmarkStroke)"
            strokeWidth="1.5"
          >
            Solve AI
          </text>

          {/* Animated kinetic light sheen sweeping across the wordmark */}
          <text
            x="600"
            y="204"
            textAnchor="middle"
            textLength="1180"
            lengthAdjust="spacingAndGlyphs"
            className="font-display"
            fontSize="245"
            fontWeight="900"
            letterSpacing="-10"
            fill="url(#solveWordmarkSheen)"
          >
            Solve AI
          </text>
        </svg>
      </motion.div>

      <div className="relative z-10 mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-6 pb-5 pt-1 font-mono text-[11px] text-[#536477] md:px-12 lg:px-[80px]">
        <span>© {new Date().getFullYear()} Solve AI · All rights reserved</span>
        <span>Amara Neural Voice Infrastructure · Lagos · Global</span>
      </div>
    </div>
  );
}
