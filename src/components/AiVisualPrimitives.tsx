import { motion } from 'framer-motion';

/**
 * Animated multi-bar AI audio/neural waveform.
 */
export function AiWaveform({
  active = true,
  bars = 18,
  colorClass = 'bg-[#60a5fa]',
  heightClass = 'h-6',
}: {
  active?: boolean;
  bars?: number;
  colorClass?: string;
  heightClass?: string;
}) {
  return (
    <div className={`flex items-center gap-[3px] ${heightClass}`} aria-hidden="true">
      {Array.from({ length: bars }).map((_, idx) => {
        const base = 28 + ((idx * 19) % 58);
        return (
          <motion.span
            key={idx}
            className={`w-[2.5px] rounded-full ${colorClass}`}
            animate={
              active
                ? {
                    height: [`${base}%`, `${Math.min(100, base + 38)}%`, `${Math.max(18, base - 20)}%`, `${base}%`],
                    opacity: [0.55, 1, 0.7, 0.55],
                  }
                : { height: '28%', opacity: 0.4 }
            }
            transition={{
              duration: 1.1 + (idx % 5) * 0.18,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: idx * 0.05,
            }}
          />
        );
      })}
    </div>
  );
}

/**
 * Compact AI telemetry strip showing model, latency, confidence, and guardrails.
 */
export function AiTelemetryStrip({
  model = 'Amara-Core v2.4',
  latency = '310ms',
  confidence = '97.8%',
  guardrails = '3 Active',
  dark = false,
}: {
  model?: string;
  latency?: string;
  confidence?: string;
  guardrails?: string;
  dark?: boolean;
}) {
  const pillClass = dark
    ? 'border-white/15 bg-white/8 text-white/90'
    : 'border-[#dbe4f0] bg-white/90 text-[#041e42] shadow-2xs';
  const labelClass = dark ? 'text-[#93c5fd]' : 'text-[#4b5e76]';

  return (
    <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
      <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 ${pillClass}`}>
        <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" />
        <span className={labelClass}>MODEL</span>
        <span className="font-semibold">{model}</span>
      </span>
      <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 ${pillClass}`}>
        <span className={labelClass}>LATENCY</span>
        <span className="font-semibold">{latency}</span>
      </span>
      <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 ${pillClass}`}>
        <span className={labelClass}>CONFIDENCE</span>
        <span className="font-semibold text-emerald-500">{confidence}</span>
      </span>
      <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 ${pillClass}`}>
        <span className={labelClass}>GUARDRAILS</span>
        <span className="font-semibold">{guardrails}</span>
      </span>
    </div>
  );
}

/**
 * Live Neural Routing Pipeline visualizing Signal -> Reasoning -> Guardrails -> Action.
 */
export function AiNeuralPipeline({
  activeStage = 1,
}: {
  activeStage?: 0 | 1 | 2 | 3;
}) {
  const nodes = [
    { id: 0, tag: 'INPUT', title: 'Voice & WhatsApp', metric: 'Live stream' },
    { id: 1, tag: 'REASONING', title: 'Intent & Memory', metric: '98.2% match' },
    { id: 2, tag: 'POLICY', title: 'Approval Gate', metric: '3 rules active' },
    { id: 3, tag: 'EXECUTION', title: 'Book / Escalate', metric: '<1s dispatch' },
  ];

  return (
    <div className="relative overflow-hidden rounded-[14px] border border-white/15 bg-[#041633]/80 p-4 text-white backdrop-blur-md">
      <div className="mb-3 flex items-center justify-between">
        <span className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#93c5fd]">
          Live Neural Execution Graph
        </span>
        <AiWaveform active bars={12} colorClass="bg-[#34d399]" heightClass="h-4" />
      </div>
      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
        {nodes.map((node, idx) => {
          const isCurrent = idx === activeStage;
          return (
            <div
              key={node.id}
              className={`relative rounded-[10px] border p-2.5 transition-all ${
                isCurrent
                  ? 'border-[#60a5fa] bg-[#1d4ed8]/30 shadow-[0_0_20px_-4px_rgba(96,165,250,0.5)]'
                  : 'border-white/12 bg-white/5'
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[9.5px] font-bold text-[#93c5fd]">{node.tag}</span>
                {isCurrent && <span className="size-1.5 animate-ping rounded-full bg-[#34d399]" />}
              </div>
              <p className="mt-1 text-[12px] font-semibold text-white">{node.title}</p>
              <p className="mt-0.5 font-mono text-[10px] text-white/65">{node.metric}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}
