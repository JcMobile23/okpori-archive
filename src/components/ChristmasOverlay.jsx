import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, TreePine } from 'lucide-react';
import { triggerChristmasConfetti, playYuletideChime } from '../utils/christmas';

export const ChristmasSnowfall = ({ enabled = true }) => {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!enabled) return;
    if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const isMobile = window.innerWidth < 768;
    const count = isMobile ? 42 : 75;
    const flakes = Array.from({ length: count }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 1.1 + Math.random() * 2.6,
      speedY: 0.45 + Math.random() * 1.05,
      speedX: (Math.random() - 0.5) * 0.45,
      swayPhase: Math.random() * Math.PI * 2,
      opacity: 0.25 + Math.random() * 0.55,
      isGold: Math.random() < 0.22,
    }));

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (const f of flakes) {
        f.swayPhase += 0.015;
        f.y += f.speedY;
        f.x += f.speedX + Math.sin(f.swayPhase) * 0.3;

        if (f.y > canvas.height + 6) {
          f.y = -6;
          f.x = Math.random() * canvas.width;
        }
        if (f.x > canvas.width + 6) f.x = -6;
        if (f.x < -6) f.x = canvas.width + 6;

        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = f.isGold
          ? `rgba(212, 175, 55, ${f.opacity})`
          : `rgba(255, 250, 240, ${f.opacity})`;
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-30"
    />
  );
};

const BULB_COLORS = [
  { bg: '#FFD700', shadow: 'rgba(255, 215, 0, 0.85)' },
  { bg: '#DC2626', shadow: 'rgba(220, 38, 38, 0.85)' },
  { bg: '#16A34A', shadow: 'rgba(22, 163, 74, 0.85)' },
  { bg: '#FFF8E7', shadow: 'rgba(255, 248, 231, 0.85)' },
];

export const ChristmasLightsBar = () => {
  const bulbs = Array.from({ length: 24 }, (_, i) => ({
    ...BULB_COLORS[i % BULB_COLORS.length],
    delay: `${(i % 4) * 0.55}s`,
  }));

  return (
    <div
      aria-hidden="true"
      className="fixed top-[42px] sm:top-[44px] left-0 right-0 z-30 flex justify-around items-start px-2 pointer-events-none overflow-hidden"
    >
      {bulbs.map((bulb, idx) => (
        <div
          key={idx}
          className={`flex flex-col items-center ${idx > 13 ? 'hidden sm:flex' : 'flex'}`}
        >
          <div className="w-px h-1.5 bg-gold/30" />
          <span
            className="w-2 h-2.5 rounded-full christmas-bulb"
            style={{
              backgroundColor: bulb.bg,
              boxShadow: `0 0 8px ${bulb.shadow}`,
              animationDelay: bulb.delay,
            }}
          />
        </div>
      ))}
    </div>
  );
};

const YULETIDE_BLESSINGS = [
  'Ndụ, Udo na Ọṅụ — Life, peace, and Christmas joy upon every Okpori household!',
  'Cheers to the Okpori Dynasty across Oguta, Nigeria, and the Diaspora!',
  'Double Grace: Celebrating Christmas and the Dec 26 Knighthood at St. Mary’s, Oguta!',
  'May the Ancestral Flame shine brightly with good health and favor in 2027!',
];

export const YuletideModal = ({ isOpen, onClose, onViewNkem }) => {
  const [cheerCount, setCheerCount] = useState(() => {
    try {
      return Number(localStorage.getItem('okpori_yuletide_cheers')) || 0;
    } catch {
      return 0;
    }
  });
  const [showCheerFlash, setShowCheerFlash] = useState(false);

  const handleSendCheer = () => {
    triggerChristmasConfetti();
    playYuletideChime();
    setCheerCount((prev) => {
      const next = prev + 1;
      try {
        localStorage.setItem('okpori_yuletide_cheers', String(next));
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
    setShowCheerFlash(true);
  };

  const activeBlessing = YULETIDE_BLESSINGS[(cheerCount > 0 ? cheerCount - 1 : 0) % YULETIDE_BLESSINGS.length];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 16 }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg rounded-2xl bg-gradient-to-b from-[#160b0b] via-[#0c120d] to-[#0a0a0a] border border-gold/40 p-6 sm:p-8 shadow-[0_0_60px_rgba(212,175,55,0.2)] text-center overflow-hidden"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#991b1b] via-gold to-[#166534]" />

            <button
              onClick={onClose}
              aria-label="Close Christmas Greeting"
              className="absolute top-4 right-4 text-parchment/50 hover:text-gold transition-colors p-1 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex justify-center items-center gap-3 mb-4">
              <span className="text-2xl">🎄</span>
              <img
                src="/crest.png"
                alt="Okpori Royal Crest"
                className="w-14 h-14 object-contain drop-shadow-[0_0_16px_rgba(212,175,55,0.45)]"
              />
              <span className="text-2xl">✨</span>
            </div>

            <p className="text-[10px] uppercase tracking-[0.4em] text-gold font-sans font-semibold mb-2">
              Yuletide 2026 • Okpori Royal House
            </p>
            <h2 className="text-3xl sm:text-4xl font-serif italic gold-gradient mb-4">
              Merry Christmas &amp; Joyous Homecoming
            </h2>

            <p className="text-parchment/80 font-serif italic text-base sm:text-lg leading-relaxed mb-5">
              &ldquo;May the radiant light of Christ fill every Okpori household, at home and
              abroad, with enduring peace, unity, abundant grace, and festive joy this Christmas
              season.&rdquo;
            </p>

            <div className="bg-black/45 border border-gold/25 rounded-xl p-4 mb-6 text-left space-y-2">
              <div className="flex items-center gap-2 text-gold text-[10px] uppercase tracking-[0.25em] font-bold">
                <TreePine className="w-3.5 h-3.5 text-emerald-400" />
                <span>December Celebration Highlight</span>
              </div>
              <p className="text-xs sm:text-sm text-parchment/85 font-serif leading-relaxed">
                This <span className="text-gold font-semibold">December 26th, 2026</span>, the
                Okpori Dynasty rejoices as <span className="text-gold font-semibold">Barr. Nkem Udom</span> and{' '}
                <span className="text-gold font-semibold">Mrs. Isabella Udom</span> are invested as
                Knight &amp; Lady of St. Christopher at St. Mary&rsquo;s, Oguta.
              </p>
              {onViewNkem && (
                <button
                  onClick={() => {
                    onClose();
                    onViewNkem();
                  }}
                  className="mt-1 inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-gold hover:underline font-semibold cursor-pointer"
                >
                  <span>Explore His Branch in the Tree &rarr;</span>
                </button>
              )}
            </div>

            <AnimatePresence mode="wait">
              {showCheerFlash && (
                <motion.div
                  key={cheerCount}
                  initial={{ opacity: 0, y: 8, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="mb-4 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#7f1d1d]/40 via-gold/15 to-[#14532d]/40 border border-gold/40 text-xs font-serif italic text-gold shadow-[0_0_20px_rgba(212,175,55,0.2)]"
                >
                  🥂 {activeBlessing}
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <motion.button
                whileTap={{ scale: 0.94 }}
                onClick={handleSendCheer}
                className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#8b1a1a] via-[#a17d1f] to-[#14532d] text-white text-[11px] uppercase tracking-[0.2em] font-semibold border border-gold/40 hover:brightness-110 transition-all shadow-lg cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-gold" />
                <span>
                  Send Yuletide Cheer {cheerCount > 0 ? `(${cheerCount})` : ''}
                </span>
              </motion.button>
              <button
                onClick={onClose}
                className="px-5 py-2.5 rounded-full border border-gold/30 text-parchment/80 hover:text-gold hover:border-gold text-[11px] uppercase tracking-[0.2em] transition-all cursor-pointer"
              >
                Continue Exploring
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
