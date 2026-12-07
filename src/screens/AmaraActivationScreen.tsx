import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { OrbitGraphic } from '../components/OrbitGraphic';

type AmaraActivationScreenProps = {
  businessName: string;
  isDark: boolean;
  onComplete: () => void;
};

const AMARA_WELCOME_LINE =
  'Welcome. I am Amara, your dedicated AI assistant. Think of me as your operational right hand. I handle your calls, follow-ups, and scheduling around the clock, while you stay in full control to oversee, approve, or redirect whenever it matters. Your workspace is ready.';

function pickNigerianFemaleVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  if (!voices.length) return null;
  const ngFemale = voices.find(
    (v) =>
      v.lang.toLowerCase().includes('ng') &&
      /female|ezinne|ada|amina|woman|google|microsoft/i.test(v.name)
  );
  if (ngFemale) return ngFemale;
  const anyNg = voices.find((v) => v.lang.toLowerCase().includes('ng'));
  if (anyNg) return anyNg;
  const africanFemale = voices.find(
    (v) =>
      /en-(za|ke|gh)/i.test(v.lang) &&
      /female|leah|zuri|asinia|woman/i.test(v.name)
  );
  if (africanFemale) return africanFemale;
  return (
    voices.find((v) => /female|samantha|victoria|karen|moira|tessa/i.test(v.name) && v.lang.startsWith('en')) ??
    voices.find((v) => v.lang.startsWith('en')) ??
    null
  );
}

export function AmaraActivationScreen({
  businessName,
  isDark,
  onComplete,
}: AmaraActivationScreenProps) {
  const [phase, setPhase] = useState<'loading' | 'speaking' | 'ready'>('loading');
  const [loadingStep, setLoadingStep] = useState<0 | 1 | 2>(0);

  useEffect(() => {
    const t1 = window.setTimeout(() => setLoadingStep(1), 1300);
    const t2 = window.setTimeout(() => setLoadingStep(2), 2800);
    const t3 = window.setTimeout(() => setPhase('speaking'), 4400);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, []);

  useEffect(() => {
    if (phase !== 'speaking') return;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      const fallback = globalThis.setTimeout(() => setPhase('ready'), 2500);
      return () => globalThis.clearTimeout(fallback);
    }

    let finished = false;
    const markReady = () => {
      if (finished) return;
      finished = true;
      setPhase('ready');
    };

    const safetyTimer = window.setTimeout(markReady, 14000);

    const speakNow = () => {
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(AMARA_WELCOME_LINE);
        utterance.lang = 'en-NG';
        utterance.rate = 0.86;
        utterance.pitch = 1.0;
        const selected = pickNigerianFemaleVoice(window.speechSynthesis.getVoices());
        if (selected) utterance.voice = selected;
        utterance.onend = markReady;
        utterance.onerror = markReady;
        window.speechSynthesis.speak(utterance);
      } catch {
        markReady();
      }
    };

    if (window.speechSynthesis.getVoices().length > 0) {
      speakNow();
    } else {
      const onVoices = () => {
        window.speechSynthesis.removeEventListener('voiceschanged', onVoices);
        speakNow();
      };
      window.speechSynthesis.addEventListener('voiceschanged', onVoices);
      // Also trigger speakNow if voiceschanged doesn't fire within 400ms
      const quickFallback = window.setTimeout(() => {
        window.speechSynthesis.removeEventListener('voiceschanged', onVoices);
        speakNow();
      }, 400);
      return () => {
        window.clearTimeout(quickFallback);
        window.clearTimeout(safetyTimer);
        window.speechSynthesis.removeEventListener('voiceschanged', onVoices);
        window.speechSynthesis.cancel();
      };
    }

    return () => {
      window.clearTimeout(safetyTimer);
      window.speechSynthesis.cancel();
    };
  }, [phase]);

  return (
    <div
      className={`relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-white px-6 py-12 text-center text-[#062f65] ${
        isDark ? 'theme-dark' : ''
      }`}
    >
      {/* Flowing streams & mountain-ridge wave lines */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full opacity-75"
        fill="none"
      >
        {/* Soft mountain ridge silhouettes */}
        <motion.path
          d="M0 720 Q 220 560 460 660 T 940 610 T 1440 670 L 1440 900 L 0 900 Z"
          fill="#f0f4f9"
          animate={{
            d: [
              'M0 720 Q 220 560 460 660 T 940 610 T 1440 670 L 1440 900 L 0 900 Z',
              'M0 700 Q 240 590 480 640 T 960 635 T 1440 650 L 1440 900 L 0 900 Z',
              'M0 720 Q 220 560 460 660 T 940 610 T 1440 670 L 1440 900 L 0 900 Z',
            ],
          }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path
          d="M0 770 Q 320 650 640 740 T 1180 690 T 1440 740 L 1440 900 L 0 900 Z"
          fill="#e5edf7"
          animate={{
            d: [
              'M0 770 Q 320 650 640 740 T 1180 690 T 1440 740 L 1440 900 L 0 900 Z',
              'M0 755 Q 310 680 650 720 T 1160 715 T 1440 725 L 1440 900 L 0 900 Z',
              'M0 770 Q 320 650 640 740 T 1180 690 T 1440 740 L 1440 900 L 0 900 Z',
            ],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />

        {/* Flowing stream lines */}
        <motion.path
          d="M-60 220 C 260 120, 520 340, 840 210 S 1220 140, 1500 260"
          stroke="#9cb7db"
          strokeWidth="2"
          strokeDasharray="12 10"
          animate={{ strokeDashoffset: [0, -88] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
        />
        <motion.path
          d="M-60 280 C 280 380, 560 180, 880 310 S 1240 370, 1500 240"
          stroke="#2563eb"
          strokeOpacity="0.35"
          strokeWidth="2"
          strokeDasharray="18 14"
          animate={{ strokeDashoffset: [0, 96] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
        />
        <motion.path
          d="M-60 540 C 240 430, 540 620, 860 490 S 1200 420, 1500 540"
          stroke="#2563eb"
          strokeOpacity="0.45"
          strokeWidth="2.2"
          strokeDasharray="14 12"
          animate={{ strokeDashoffset: [0, -104] }}
          transition={{ duration: 6.5, repeat: Infinity, ease: 'linear' }}
        />
        <motion.path
          d="M-60 610 C 300 690, 620 490, 940 590 S 1260 650, 1500 520"
          stroke="#062f65"
          strokeOpacity="0.22"
          strokeWidth="1.8"
          strokeDasharray="8 12"
          animate={{ strokeDashoffset: [0, 80] }}
          transition={{ duration: 8.5, repeat: Infinity, ease: 'linear' }}
        />
      </svg>

      {/* Centered Amara Orb with Heartbeat / Pulsating Rings */}
      <div className="relative z-10 flex size-[260px] items-center justify-center">
        <motion.span
          animate={{
            scale: [1, 1.18, 1.04, 1.24, 1],
            opacity: [0.55, 0.18, 0.45, 0.12, 0.55],
          }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute inset-0 rounded-full border-2 border-[#2563eb]/40"
        />
        <motion.span
          animate={{
            scale: [1, 1.12, 1.02, 1.16, 1],
            opacity: [0.75, 0.35, 0.65, 0.25, 0.75],
          }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut', delay: 0.15 }}
          className="absolute inset-5 rounded-full border border-[#062f65]/35"
        />
        <motion.span
          animate={{
            scale: [1, 1.07, 1.01, 1.1, 1],
          }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut', delay: 0.25 }}
          className="absolute inset-10 rounded-full border border-[#dde5ef]"
        />
        <motion.div
          animate={{
            scale: phase === 'speaking' ? [1, 1.05, 1, 1.07, 1] : [1, 1.02, 1],
          }}
          transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
          className="relative size-[132px]"
        >
          <OrbitGraphic maskSize="98px 98px" maskPosition="-9px -14px" />
        </motion.div>
      </div>

      {phase === 'loading' && (
        <div className="relative z-20 mt-8 flex min-h-[110px] max-w-[540px] items-center justify-center">
          <AnimatePresence mode="wait">
            {loadingStep === 0 && (
              <motion.p
                key="step-0"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className="text-[13px] font-bold tracking-widest text-[#536477]"
              >
                SETTING UP {businessName.toUpperCase()}
              </motion.p>
            )}
            {loadingStep === 1 && (
              <motion.h1
                key="step-1"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className="text-[28px] font-medium leading-[1.3] text-[#062f65] sm:text-[32px]"
              >
                One moment! Amara is setting up your workspace.
              </motion.h1>
            )}
            {loadingStep === 2 && (
              <motion.p
                key="step-2"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35 }}
                className="text-[16px] leading-[1.5] text-[#536477]"
              >
                Preparing your AI assistant, workflow hub, and approval rules. We are almost done.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* During voicing (phase === 'speaking'), neither text nor button is visible. Once complete, only the button appears in front of the mountains. */}
      {phase === 'ready' && (
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="relative z-20 mt-10 flex items-center justify-center"
        >
          <button
            type="button"
            onClick={() => {
              if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
                window.speechSynthesis.cancel();
              }
              onComplete();
            }}
            className="h-[48px] cursor-pointer rounded-[10px] bg-gradient-to-r from-[#041e42] via-[#0a3673] to-[#1d4ed8] px-8 text-[15px] font-semibold text-white shadow-lg transition-transform hover:scale-[1.03]"
          >
            Continue to Solve AI →
          </button>
        </motion.div>
      )}
    </div>
  );
}
