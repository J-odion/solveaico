import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import imgMicIcon from '../assets/icon-mic.svg';
import imgSpeakerIcon from '../assets/icon-speaker.svg';
import imgSendIcon from '../assets/icon-send.svg';
import { AiWaveform } from './AiVisualPrimitives';
import { OrbitGraphic } from './OrbitGraphic';

export function AmaraLiveWidget() {
  const [minimized, setMinimized] = useState(true);
  const [muted, setMuted] = useState(false);
  const [speakerOff, setSpeakerOff] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const [channel, setChannel] = useState<'Web Voice' | 'Call' | 'WhatsApp'>('Web Voice');
  const [input, setInput] = useState('');

  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const speakBrief = (line: string) => {
    if (speakerOff || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(line);
    u.rate = 1.02;
    u.pitch = 1.06;
    u.onend = () => setSpeaking(false);
    u.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(u);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40" data-node-id="1:2919">
      <AnimatePresence mode="wait">
        {minimized ? (
          <motion.button
            key="amara-pill"
            type="button"
            initial={{ opacity: 0, scale: 0.9, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 12 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            onClick={() => {
              setMinimized(false);
              speakBrief('Hi, I am Amara. How can I help?');
            }}
            className="group relative flex cursor-pointer items-center gap-3 rounded-full border border-[#2563eb]/30 bg-gradient-to-r from-[#041e42] via-[#0a2f66] to-[#1d4ed8] px-4 py-2.5 text-white shadow-[0_14px_32px_-8px_rgba(29,78,216,0.55)]"
          >
            <motion.span
              animate={{ scale: [1, 1.35, 1], opacity: [0.45, 0, 0.45] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="pointer-events-none absolute -inset-1 rounded-full border border-[#60a5fa]/50"
            />
            <div className="size-[28px] shrink-0">
              <OrbitGraphic maskSize="22px 22px" maskPosition="-2px -3px" />
            </div>
            <span className="font-display text-[13.5px] font-semibold">Talk to Amara</span>
            <AiWaveform active bars={6} colorClass="bg-[#60a5fa]" heightClass="h-3.5" />
          </motion.button>
        ) : (
          <motion.div
            key="amara-card"
            initial={{ opacity: 0, scale: 0.92, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 18 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            className="flex w-[330px] flex-col gap-3.5 overflow-hidden rounded-[20px] border border-[#2563eb]/25 bg-white/95 p-4 shadow-[0_24px_60px_-16px_rgba(4,30,66,0.3)] backdrop-blur-md sm:w-[364px]"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                <div className="relative flex size-[44px] shrink-0 items-center justify-center">
                  {speaking && (
                    <motion.span
                      animate={{ scale: [1, 1.28, 1], opacity: [0.6, 0.1, 0.6] }}
                      transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                      className="absolute inset-0 rounded-full border-2 border-[#2563eb]"
                    />
                  )}
                  <OrbitGraphic maskSize="34px 34px" maskPosition="-3px -5px" />
                </div>
                <div>
                  <p className="font-display text-[15px] font-bold leading-tight text-[#041e42]">Amara</p>
                  <p className="font-mono text-[11px] text-[#2563eb]">
                    {speaking ? 'Speaking…' : muted ? 'Muted' : 'Listening'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setMuted((prev) => !prev)}
                  aria-label={muted ? 'Unmute microphone' : 'Mute microphone'}
                  className={`flex size-[32px] cursor-pointer items-center justify-center rounded-full transition-colors ${
                    muted ? 'bg-[#041e42]/15' : 'bg-[#f4f7fb] hover:bg-[#eff6ff]'
                  }`}
                >
                  <img alt="" className="size-[16px]" src={imgMicIcon} />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (!speakerOff && typeof window !== 'undefined' && 'speechSynthesis' in window) {
                      window.speechSynthesis.cancel();
                      setSpeaking(false);
                    }
                    setSpeakerOff((prev) => !prev);
                  }}
                  aria-label={speakerOff ? 'Unmute speaker' : 'Mute speaker'}
                  className={`flex size-[32px] cursor-pointer items-center justify-center rounded-full transition-colors ${
                    speakerOff ? 'bg-[#041e42]/15' : 'bg-[#f4f7fb] hover:bg-[#eff6ff]'
                  }`}
                >
                  <img alt="" className="size-[16px]" src={imgSpeakerIcon} />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
                      window.speechSynthesis.cancel();
                    }
                    setSpeaking(false);
                    setMinimized(true);
                  }}
                  aria-label="Minimize Amara"
                  className="flex size-[32px] cursor-pointer items-center justify-center rounded-full bg-[#f4f7fb] text-[13px] font-bold text-[#4b5e76] hover:bg-[#eff6ff] hover:text-[#041e42]"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Channel Switcher */}
            <div className="flex gap-1.5">
              {(['Web Voice', 'Call', 'WhatsApp'] as const).map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => {
                    setChannel(ch);
                    speakBrief(`Switched to ${ch}. Ready.`);
                  }}
                  className={`flex-1 cursor-pointer rounded-[8px] py-1.5 text-[11px] font-semibold transition-all ${
                    channel === ch
                      ? 'bg-[#041e42] text-white'
                      : 'border border-[#dbe4f0] bg-[#f8fafd] text-[#4b5e76] hover:text-[#041e42]'
                  }`}
                >
                  {ch}
                </button>
              ))}
            </div>

            {/* Voice Orb & Live Waveform Stage (No spoken text displayed) */}
            <button
              type="button"
              onClick={() => speakBrief('Amara here. Tell me what you need.')}
              className="flex cursor-pointer flex-col items-center justify-center gap-2.5 rounded-[14px] bg-gradient-to-br from-[#041e42] via-[#0a2f66] to-[#1d4ed8] py-5 text-white transition-transform active:scale-[0.99]"
            >
              <AiWaveform active={speaking} bars={20} colorClass="bg-[#60a5fa]" heightClass="h-6" />
              <span className="font-mono text-[10.5px] font-semibold tracking-wider text-[#bfdbfe]">
                {speaking ? 'AMARA SPEAKING' : `TAP TO SPEAK · ${channel.toUpperCase()}`}
              </span>
            </button>

            {/* Quick Prompt Input */}
            <form
              className="flex items-center gap-2 rounded-[10px] border border-[#dbe4f0] bg-[#f8fafd] px-3 py-1.5 focus-within:border-[#2563eb] focus-within:bg-white"
              onSubmit={(e) => {
                e.preventDefault();
                if (!input.trim()) return;
                speakBrief('Got it. Handled.');
                setInput('');
              }}
            >
              <input
                id="amara-widget-input"
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Prompt Amara…"
                className="w-full bg-transparent text-[13px] text-[#041e42] placeholder-[#4b5e76] outline-none"
              />
              <button
                type="submit"
                aria-label="Send to Amara"
                className="flex size-[30px] shrink-0 cursor-pointer items-center justify-center rounded-[8px] bg-[#041e42] text-white hover:bg-[#1d4ed8]"
              >
                <img alt="" className="size-[13px] brightness-0 invert" src={imgSendIcon} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
