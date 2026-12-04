let activeUtterance: SpeechSynthesisUtterance | null = null;

/**
 * Plays a real spoken audio preview using the browser SpeechSynthesis API,
 * falling back to a brief Web Audio tone if speech synthesis is unavailable.
 */
export function playVoicePreview(
  text: string,
  onEnd?: () => void,
  options?: { rate?: number; pitch?: number }
): () => void {
  stopVoicePreview();

  if (typeof window !== 'undefined' && typeof window.speechSynthesis !== 'undefined') {
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = options?.rate ?? 1;
    utterance.pitch = options?.pitch ?? 1.03;
    utterance.onend = () => {
      if (activeUtterance === utterance) {
        activeUtterance = null;
      }
      onEnd?.();
    };
    utterance.onerror = () => {
      if (activeUtterance === utterance) {
        activeUtterance = null;
      }
      onEnd?.();
    };
    activeUtterance = utterance;
    window.speechSynthesis.speak(utterance);
    return () => {
      if (activeUtterance === utterance) {
        stopVoicePreview();
      }
    };
  }

  try {
    if (typeof window !== 'undefined') {
      const win = window as Window & { AudioContext?: typeof AudioContext; webkitAudioContext?: typeof AudioContext };
      const AudioCtx = win.AudioContext || win.webkitAudioContext;
      if (AudioCtx) {
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(523.25, ctx.currentTime);
        gain.gain.setValueAtTime(0.06, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.6);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.6);
        const timer = globalThis.setTimeout(() => {
          void ctx.close();
          onEnd?.();
        }, 650);
        return () => {
          globalThis.clearTimeout(timer);
          void ctx.close();
        };
      }
    }
  } catch {
    // Ignore audio context errors in restricted environments
  }

  const timer = globalThis.setTimeout(() => onEnd?.(), 400);
  return () => globalThis.clearTimeout(timer);
}

export function stopVoicePreview(): void {
  activeUtterance = null;
  if (typeof window !== 'undefined' && typeof window.speechSynthesis !== 'undefined') {
    window.speechSynthesis.cancel();
  }
}
