import { motion } from 'framer-motion';
import imgOfficialSolveAiLogo from '../assets/solve-ai-logo.png';
import { ActionButton } from '../components/ActionButton';
import { AiTelemetryStrip, AiWaveform } from '../components/AiVisualPrimitives';
import { OrbitGraphic } from '../components/OrbitGraphic';
import { SubtleConnectionBackdrop } from '../components/SubtleConnectionBackdrop';
import type { BusinessProfile, RouteScreen } from '../types/app';

export function WelcomeSolveScreen({
  profile,
  isDark,
  onNavigate,
}: {
  profile: BusinessProfile;
  isDark: boolean;
  onNavigate: (screen: RouteScreen) => void;
}) {
  return (
    <div
      className={`relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-gradient-to-b from-white via-[#f7faff] to-[#eef4ff] px-6 py-8 text-[#041e42] sm:px-10 ${
        isDark ? 'theme-dark' : ''
      }`}
    >
      <SubtleConnectionBackdrop />

      {/* Top Bar */}
      <header className="relative z-10 mx-auto flex w-full max-w-[1040px] items-center justify-between">
        <div className="flex items-center gap-3">
          <img alt="Solve AI" className="h-[44px] w-[120px] object-contain" src={imgOfficialSolveAiLogo} />
          <span className="hidden rounded-full border border-[#2563eb]/20 bg-[#2563eb]/8 px-3 py-1 text-[11px] font-semibold text-[#1d4ed8] sm:inline-flex">
            Amara Platform
          </span>
        </div>
        <button
          type="button"
          onClick={() => onNavigate('dashboard-home')}
          className="cursor-pointer text-[13px] font-medium text-[#4b5e76] hover:text-[#041e42]"
        >
          Skip to workspace →
        </button>
      </header>

      {/* Centerpiece Welcome */}
      <main className="relative z-10 mx-auto my-auto flex w-full max-w-[920px] flex-col items-center py-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.45 }}
          className="relative flex size-[120px] items-center justify-center"
        >
          <motion.span
            animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.15, 0.35] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute inset-0 rounded-full border border-[#2563eb]/30"
          />
          <OrbitGraphic maskSize="92px 92px" maskPosition="-8px -12px" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
        >
          <p className="mt-6 text-[11.5px] font-bold uppercase tracking-[0.2em] text-[#2563eb]">
            Welcome to Solve AI
          </p>
          <h1 className="font-display mt-3 text-[34px] font-bold leading-[1.15] text-[#041e42] sm:text-[46px]">
            {profile.name} is ready for Amara.
          </h1>
          <p className="mx-auto mt-4 max-w-[620px] text-[16px] leading-[1.55] text-[#4b5e76]">
            I’ve already mapped your business profile, availability, and qualification goals. Choose how you’d like to begin—or step straight into your workspace.
          </p>
        </motion.div>

        {/* Pre-configured Summary Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.16 }}
          className="mt-5 flex flex-col items-center gap-3"
        >
          <AiWaveform active bars={16} colorClass="bg-[#2563eb]" heightClass="h-4" />
          <AiTelemetryStrip />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.2 }}
          className="mt-7 grid w-full grid-cols-1 gap-3 text-left sm:grid-cols-3"
        >
          <div className="rounded-[14px] border border-[#dbe4f0] bg-white/90 p-4 shadow-xs backdrop-blur-xs">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#2563eb]">Hours &amp; Region</p>
            <p className="mt-1.5 text-[14px] font-semibold text-[#041e42]">{profile.hours}</p>
            <p className="mt-0.5 text-[12px] text-[#4b5e76]">{profile.location}</p>
          </div>
          <div className="rounded-[14px] border border-[#dbe4f0] bg-white/90 p-4 shadow-xs backdrop-blur-xs">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#2563eb]">Voice &amp; Languages</p>
            <p className="mt-1.5 text-[14px] font-semibold text-[#041e42]">{profile.languages}</p>
            <p className="mt-0.5 text-[12px] text-[#4b5e76]">Ready for voice &amp; WhatsApp</p>
          </div>
          <div className="rounded-[14px] border border-[#dbe4f0] bg-white/90 p-4 shadow-xs backdrop-blur-xs">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#2563eb]">Primary Goal</p>
            <p className="mt-1.5 line-clamp-2 text-[13.5px] font-semibold text-[#041e42]">{profile.goals}</p>
          </div>
        </motion.div>

        {/* Guided Entry Actions */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.3 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
        >
          <ActionButton
            label="Create & train your first agent"
            arrow="↗"
            variant="navy"
            onClick={() => onNavigate('dashboard-agents')}
          />
          <ActionButton
            label="Configure Amara’s voice & personality"
            arrow="→"
            variant="outline"
            onClick={() => onNavigate('dashboard-settings')}
          />
          <button
            type="button"
            onClick={() => onNavigate('dashboard-home')}
            className="cursor-pointer rounded-[10px] px-4 py-3 text-[14px] font-semibold text-[#041e42] hover:bg-[#041e42]/5"
          >
            Enter workspace →
          </button>
        </motion.div>
      </main>

      <footer className="relative z-10 mx-auto flex w-full max-w-[1040px] items-center justify-between text-[12px] text-[#4b5e76]">
        <span>Solve AI · Personalised Autonomous Operations</span>
        <span>You always hold final approval</span>
      </footer>
    </div>
  );
}
