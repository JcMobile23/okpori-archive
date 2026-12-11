import confetti from 'canvas-confetti';

export const triggerChristmasConfetti = () => {
  const colors = ['#D4AF37', '#FFD700', '#DC2626', '#16A34A', '#FFFFFF'];
  confetti({
    particleCount: 80,
    spread: 85,
    origin: { y: 0.55 },
    colors,
    zIndex: 250,
  });
  setTimeout(() => {
    confetti({
      particleCount: 50,
      angle: 60,
      spread: 60,
      origin: { x: 0.12, y: 0.6 },
      colors,
      zIndex: 250,
    });
    confetti({
      particleCount: 50,
      angle: 120,
      spread: 60,
      origin: { x: 0.88, y: 0.6 },
      colors,
      zIndex: 250,
    });
  }, 180);
};

export const playYuletideChime = () => {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    // Warm bell chord: E5, G#5, B5, E6
    const notes = [659.25, 830.61, 987.77, 1318.51];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.08);
      gain.gain.setValueAtTime(0.0001, ctx.currentTime + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.08, ctx.currentTime + idx * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + idx * 0.08 + 0.7);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.08);
      osc.stop(ctx.currentTime + idx * 0.08 + 0.75);
    });
  } catch {
    // Ignore audio errors if blocked by device policy
  }
};
