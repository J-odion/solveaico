/**
 * Plays a delicate Web Audio micro-chime for confirmations, approvals, or mode shifts.
 */
export function playSonicChime(type: 'confirm' | 'shift' = 'confirm'): void {
  try {
    if (typeof window === 'undefined') return;
    const win = window as Window & {
      AudioContext?: typeof AudioContext;
      webkitAudioContext?: typeof AudioContext;
    };
    const AudioCtx = win.AudioContext || win.webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    const now = ctx.currentTime;
    const notes = type === 'confirm' ? [587.33, 880] : [523.25];

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      gain.gain.setValueAtTime(0.001, now + idx * 0.08);
      gain.gain.linearRampToValueAtTime(0.045, now + idx * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + idx * 0.08 + 0.34);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.36);
    });

    globalThis.setTimeout(() => {
      void ctx.close();
    }, 600);
  } catch {
    // Ignore audio context errors when autoplay is restricted
  }
}
