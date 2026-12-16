import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ActionButton } from './ActionButton';
import { AiTelemetryStrip, AiWaveform } from './AiVisualPrimitives';
import { OrbitGraphic } from './OrbitGraphic';
import { playSonicChime } from '../utils/sonicChime';

export type AmaraLanguageId = 'en' | 'pcm' | 'yo' | 'ha' | 'ig';

export const AMARA_LANGUAGES: {
  id: AmaraLanguageId;
  label: string;
  region: string;
  spokenLine: string;
}[] = [
  {
    id: 'en',
    label: 'English',
    region: 'Lagos · Global',
    spokenLine: 'Hello Tunde, this is Amara. Thursday at 2 PM is open. I have locked your slot and sent your invite.',
  },
  {
    id: 'pcm',
    label: 'Pidgin',
    region: 'Nigerian Pidgin',
    spokenLine: 'How far Tunde, na Amara. Thursday 2 PM dey free. I don lock your slot and send your invite.',
  },
  {
    id: 'yo',
    label: 'Yoruba',
    region: 'Southwest NG',
    spokenLine: 'E kaasan Tunde, Amara ni yi. A ti fi akoko ojo Thursday ni agogo meji osan sile fun yin.',
  },
  {
    id: 'ha',
    label: 'Hausa',
    region: 'Northern NG',
    spokenLine: 'Sannu Tunde, Amara ce. Mun tabbatar da lokacin ranar Alhamis karfe biyu na rana.',
  },
  {
    id: 'ig',
    label: 'Igbo',
    region: 'Southeast NG',
    spokenLine: 'Ndewo Tunde, oburu Amara. Anyi edobela oge gi maka Thursday na elekere abuo.',
  },
];

type SimPhase = 'ringing' | 'listening' | 'speaking' | 'synthesizing' | 'completed';

export function LiveCallSimulatorModal({
  open,
  onClose,
  onViewCallHistory,
}: {
  open: boolean;
  onClose: () => void;
  onViewCallHistory?: () => void;
}) {
  const [phase, setPhase] = useState<SimPhase>('ringing');
  const [language, setLanguage] = useState<AmaraLanguageId>('en');
  const [elapsedSec, setElapsedSec] = useState(0);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  useEffect(() => {
    if (!open) {
      clearTimers();
      setPhase('ringing');
      setElapsedSec(0);
      return;
    }
    return () => clearTimers();
  }, [open]);

  useEffect(() => {
    if (!open || phase === 'ringing' || phase === 'completed') return;
    const interval = window.setInterval(() => setElapsedSec((s) => s + 1), 1000);
    return () => window.clearInterval(interval);
  }, [open, phase]);

  const startCallFlow = (langId: AmaraLanguageId = language) => {
    clearTimers();
    setElapsedSec(0);
    setPhase('listening');
    playSonicChime('confirm');

    const t1 = window.setTimeout(() => {
      setPhase('speaking');
      const selected = AMARA_LANGUAGES.find((l) => l.id === langId) ?? AMARA_LANGUAGES[0];
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        try {
          const utter = new SpeechSynthesisUtterance(selected.spokenLine);
          utter.rate = 1.02;
          utter.pitch = 1.05;
          window.speechSynthesis.speak(utter);
        } catch {
          // Speech synthesis optional
        }
      }
    }, 1800);

    const t2 = window.setTimeout(() => {
      setPhase('synthesizing');
      playSonicChime('shift');
    }, 6200);

    const t3 = window.setTimeout(() => {
      setPhase('completed');
      playSonicChime('confirm');
    }, 8400);

    timersRef.current = [t1, t2, t3];
  };

  if (!open) return null;

  const orbState =
    phase === 'speaking'
      ? 'speaking'
      : phase === 'synthesizing'
        ? 'synthesizing'
        : phase === 'listening'
          ? 'listening'
          : 'idle';

  const formatTime = (sec: number) =>
    `${String(Math.floor(sec / 60)).padStart(2, '0')}:${String(sec % 60).padStart(2, '0')}`;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-[#041e42]/55 p-4 backdrop-blur-md"
        role="dialog"
        aria-modal="true"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.96, y: 14 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.96, y: 14 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          onClick={(e) => e.stopPropagation()}
          className="ai-obsidian-panel relative w-full max-w-[560px] overflow-hidden rounded-[28px] border border-white/15 p-7 text-white shadow-2xl sm:p-8"
        >
          {/* Ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 size-[260px] rounded-full bg-[#2563eb]/25 blur-3xl"
          />

          {/* Top Bar */}
          <div className="relative z-10 flex items-center justify-between gap-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1">
              <span
                className={`size-2 rounded-full ${
                  phase === 'completed' ? 'bg-emerald-400' : 'animate-pulse bg-[#60a5fa]'
                }`}
              />
              <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#93c5fd]">
                {phase === 'ringing'
                  ? 'INCOMING CALL SIMULATION'
                  : phase === 'completed'
                    ? 'AUTONOMOUS CALL COMPLETE'
                    : `LIVE NEURAL CALL · ${formatTime(elapsedSec)}`}
              </span>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="cursor-pointer rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[12px] font-medium text-white/80 hover:bg-white/20 hover:text-white"
            >
              Close
            </button>
          </div>

          {/* Language / Dialect Switcher */}
          <div className="relative z-10 mt-5 flex flex-wrap items-center gap-1.5">
            <span className="mr-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white/60">
              Voice dialect:
            </span>
            {AMARA_LANGUAGES.map((lang) => (
              <button
                key={lang.id}
                type="button"
                onClick={() => {
                  setLanguage(lang.id);
                  if (phase !== 'ringing' && phase !== 'completed') {
                    startCallFlow(lang.id);
                  }
                }}
                className={`cursor-pointer rounded-full px-2.5 py-1 text-[11.5px] font-medium transition-all ${
                  language === lang.id
                    ? 'bg-[#2563eb] text-white shadow-sm'
                    : 'border border-white/15 bg-white/5 text-white/75 hover:bg-white/15'
                }`}
              >
                {lang.label}
              </button>
            ))}
          </div>

          {/* Center Orb & Caller Stage (Voice-first: zero spoken transcript on screen) */}
          <div className="relative z-10 mt-6 flex flex-col items-center text-center">
            <div className="relative flex size-[124px] items-center justify-center">
              {phase === 'ringing' && (
                <span className="absolute inset-0 animate-ping rounded-full border-2 border-[#60a5fa]/40" />
              )}
              <div className="size-[104px]">
                <OrbitGraphic state={orbState} />
              </div>
            </div>

            <h2 className="font-display mt-4 text-[24px] font-bold tracking-tight text-white">
              Tunde Bakare
            </h2>
            <p className="mt-0.5 font-mono text-[12.5px] text-[#93c5fd]">
              +234 809 555 0142 · Inbound Consultation
            </p>

            <div className="mt-4 flex items-center justify-center gap-3">
              <AiWaveform
                active={phase === 'listening' || phase === 'speaking' || phase === 'synthesizing'}
                bars={22}
                colorClass={phase === 'speaking' ? 'bg-emerald-400' : 'bg-[#60a5fa]'}
                heightClass="h-7"
              />
            </div>

            {/* Live Neural Execution Status Pills (no spoken text) */}
            <div className="mt-5 grid w-full grid-cols-3 gap-2.5 text-left">
              <div
                className={`rounded-[14px] border p-3 transition-all ${
                  phase !== 'ringing'
                    ? 'border-[#60a5fa]/40 bg-white/10'
                    : 'border-white/10 bg-white/5 opacity-60'
                }`}
              >
                <p className="font-mono text-[10px] font-bold uppercase text-[#93c5fd]">Intent</p>
                <p className="mt-1 text-[12.5px] font-semibold text-white">
                  {phase === 'ringing' ? 'Waiting…' : 'Book Consult'}
                </p>
              </div>
              <div
                className={`rounded-[14px] border p-3 transition-all ${
                  phase === 'speaking' || phase === 'synthesizing' || phase === 'completed'
                    ? 'border-emerald-400/40 bg-emerald-500/15'
                    : 'border-white/10 bg-white/5 opacity-60'
                }`}
              >
                <p className="font-mono text-[10px] font-bold uppercase text-emerald-300">Guardrail</p>
                <p className="mt-1 text-[12.5px] font-semibold text-white">
                  {phase === 'ringing' || phase === 'listening' ? 'Checking…' : 'Policy Passed'}
                </p>
              </div>
              <div
                className={`rounded-[14px] border p-3 transition-all ${
                  phase === 'synthesizing' || phase === 'completed'
                    ? 'border-indigo-400/50 bg-indigo-500/20'
                    : 'border-white/10 bg-white/5 opacity-60'
                }`}
              >
                <p className="font-mono text-[10px] font-bold uppercase text-indigo-300">Action</p>
                <p className="mt-1 text-[12.5px] font-semibold text-white">
                  {phase === 'completed'
                    ? 'Thu 14:00 Locked'
                    : phase === 'synthesizing'
                      ? 'Syncing Cal…'
                      : 'Standby'}
                </p>
              </div>
            </div>
          </div>

          {/* Telemetry */}
          <div className="relative z-10 mt-5 flex justify-center">
            <AiTelemetryStrip
              dark
              model="Amara-Voice v2.4"
              latency="274ms"
              confidence="98.6%"
              guardrails="Verified"
            />
          </div>

          {/* Actions */}
          <div className="relative z-10 mt-6 flex flex-wrap items-center justify-center gap-3">
            {phase === 'ringing' && (
              <ActionButton
                label="Let Amara Answer"
                arrow="↗"
                variant="navy"
                className="!bg-emerald-500 !text-white hover:!bg-emerald-600"
                onClick={() => startCallFlow(language)}
              />
            )}
            {phase !== 'ringing' && phase !== 'completed' && (
              <button
                type="button"
                onClick={() => {
                  clearTimers();
                  setPhase('completed');
                }}
                className="cursor-pointer rounded-full border border-rose-400/40 bg-rose-500/20 px-5 py-2.5 text-[13.5px] font-semibold text-rose-200 hover:bg-rose-500/30"
              >
                End simulation
              </button>
            )}
            {phase === 'completed' && (
              <>
                <ActionButton
                  label="Run again"
                  arrow="→"
                  variant="outline"
                  className="!border-white/25 !bg-white/10 !text-white hover:!bg-white/20"
                  onClick={() => startCallFlow(language)}
                />
                {onViewCallHistory && (
                  <ActionButton
                    label="Inspect in Call History"
                    arrow="↗"
                    variant="navy"
                    onClick={() => {
                      onClose();
                      onViewCallHistory();
                    }}
                  />
                )}
              </>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
