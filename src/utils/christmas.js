import confetti from 'canvas-confetti';

export const triggerChristmasConfetti = () => {
  const colors = ['#D4AF37', '#FFD700', '#B91C1C', '#15803D', '#FFFFFF'];
  confetti({
    particleCount: 70,
    spread: 75,
    origin: { y: 0.25 },
    colors,
  });
  setTimeout(() => {
    confetti({
      particleCount: 45,
      angle: 60,
      spread: 55,
      origin: { x: 0.1, y: 0.5 },
      colors,
    });
    confetti({
      particleCount: 45,
      angle: 120,
      spread: 55,
      origin: { x: 0.9, y: 0.5 },
      colors,
    });
  }, 220);
};
