import { motion } from 'motion/react';
import imgOfficialSolveAiLogo from '../assets/solve-ai-logo.png';

/**
 * Full-width edge-to-edge architectural "Solve AI" footer lockup.
 * Pairs the official Solve AI icon mark with naturally proportioned, ultra-bold
 * display typography (zero horizontal glyph distortion), framed by a subtle
 * ambient halo and floor fade.
 */
export function FooterWordmark() {
  return (
    <div
      aria-hidden="true"
      className="relative w-full overflow-hidden border-t border-[#dde5ef]/75 pt-8 select-none sm:pt-10"
    >
      {/* Subtle rising cobalt & warm amber ambient halo */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[85%] bg-[radial-gradient(60%_90%_at_50%_100%,rgba(37,99,235,0.13)_0%,rgba(4,30,66,0.04)_55%,transparent_100%)]" />
      <div className="pointer-events-none absolute left-[8%] bottom-2 h-[140px] w-[260px] rounded-full bg-[#f59e0b]/12 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="relative mx-auto flex w-full items-center justify-center gap-[2.8vw] px-4 pb-2 sm:px-8"
        style={{
          WebkitMaskImage:
            'linear-gradient(180deg, rgba(0,0,0,1) 58%, rgba(0,0,0,0.55) 88%, rgba(0,0,0,0.12) 100%)',
          maskImage:
            'linear-gradient(180deg, rgba(0,0,0,1) 58%, rgba(0,0,0,0.55) 88%, rgba(0,0,0,0.12) 100%)',
        }}
      >
        {/* Official Solve AI Golden Icon Mark (exact natural aspect ratio, zero skew) */}
        <span className="inline-block h-[14.2vw] max-h-[210px] shrink-0 aspect-[300/486] overflow-hidden drop-shadow-[0_12px_28px_rgba(245,158,11,0.22)]">
          <img
            alt=""
            src={imgOfficialSolveAiLogo}
            className="h-full w-auto max-w-none object-left"
          />
        </span>

        {/* Naturally Proportioned Ultra-Bold Wordmark */}
        <span className="font-display bg-gradient-to-b from-[#041e42] via-[#0b3574] to-[#2563eb] bg-clip-text text-[17.5vw] font-black leading-[0.86] tracking-[-0.055em] whitespace-nowrap text-transparent xl:text-[235px]">
          Solve AI
        </span>
      </motion.div>

      <div className="relative z-10 mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-2 px-6 pb-5 pt-2 font-mono text-[11px] text-[#536477] md:px-12 lg:px-[80px]">
        <span>© {new Date().getFullYear()} Solve AI · All rights reserved</span>
        <span>Amara Neural Voice Infrastructure · Lagos · Global</span>
      </div>
    </div>
  );
}
