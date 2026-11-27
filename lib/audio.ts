let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!sharedAudioCtx) {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (AudioCtx) {
      sharedAudioCtx = new AudioCtx();
    }
  }
  if (sharedAudioCtx && sharedAudioCtx.state === "suspended") {
    void sharedAudioCtx.resume();
  }
  return sharedAudioCtx;
}

function playChimeTone(
  ctx: AudioContext,
  freq: number,
  startTime: number,
  duration = 1.6,
  gainLevel = 0.14
) {
  const osc = ctx.createOscillator();
  const oscHarmonic = ctx.createOscillator();
  const gainNode = ctx.createGain();
  const harmonicGain = ctx.createGain();
  const filter = ctx.createBiquadFilter();

  filter.type = "lowpass";
  filter.frequency.setValueAtTime(3600, startTime);
  filter.frequency.exponentialRampToValueAtTime(1200, startTime + duration);

  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, startTime);

  oscHarmonic.type = "sine";
  oscHarmonic.frequency.setValueAtTime(freq * 2.76, startTime);

  harmonicGain.gain.setValueAtTime(gainLevel * 0.35, startTime);
  harmonicGain.gain.exponentialRampToValueAtTime(
    0.0001,
    startTime + duration * 0.6
  );

  gainNode.gain.setValueAtTime(0.001, startTime);
  gainNode.gain.exponentialRampToValueAtTime(gainLevel, startTime + 0.02);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  osc.connect(gainNode);
  oscHarmonic.connect(harmonicGain);
  harmonicGain.connect(filter);
  gainNode.connect(filter);
  filter.connect(ctx.destination);

  osc.start(startTime);
  oscHarmonic.start(startTime);
  osc.stop(startTime + duration);
  oscHarmonic.stop(startTime + duration);
}

/**
 * Plays a celestial harp/celesta pentatonic glissando cascade.
 */
export function playCelestialChimeCascade() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes = [
      830.61, 987.77, 1108.73, 1318.51, 1479.98, 1661.22, 1975.53, 2217.46,
    ];
    notes.forEach((freq, idx) => {
      playChimeTone(ctx, freq, now + idx * 0.085, 1.8, 0.12 - idx * 0.007);
    });
  } catch {
    // Audio playback may be blocked until user interaction
  }
}

/**
 * Plays a gentle two-note confirmation celesta chime.
 */
export function playConfirmationChime() {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    playChimeTone(ctx, 1174.66, now, 1.2, 0.12);
    playChimeTone(ctx, 1760.0, now + 0.1, 1.4, 0.08);
  } catch {
    // Audio playback may be blocked until user interaction
  }
}
