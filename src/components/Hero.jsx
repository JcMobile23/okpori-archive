import React, { useRef, useEffect, useState, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const generateParticles = (count) => {
  const temp = [];
  for (let i = 0; i < count; i++) {
    const t = Math.random() * 100;
    const factor = 20 + Math.random() * 100;
    const speed = 0.01 + Math.random() / 200;
    const xFactor = -50 + Math.random() * 100;
    const yFactor = -50 + Math.random() * 100;
    const zFactor = -50 + Math.random() * 100;
    temp.push({ t, factor, speed, xFactor, yFactor, zFactor, mx: 0, my: 0 });
  }
  return temp;
};

const generateSnowflakes = (count) => {
  const flakes = [];
  for (let i = 0; i < count; i++) {
    flakes.push({
      x: (Math.random() - 0.5) * 90,
      y: (Math.random() - 0.5) * 70,
      z: (Math.random() - 0.5) * 60 - 10,
      speedY: 0.035 + Math.random() * 0.06,
      swayOffset: Math.random() * Math.PI * 2,
      swaySpeed: 0.015 + Math.random() * 0.02,
      size: 0.14 + Math.random() * 0.2,
    });
  }
  return flakes;
};

const Particles = () => {
  const count = 240;
  const snowCount = 160;
  const mesh = useRef();
  const snowMesh = useRef();
  const dummy = useMemo(() => new THREE.Object3D(), []);
  const [particles] = useState(() => generateParticles(count));
  const [snowflakes] = useState(() => generateSnowflakes(snowCount));

  useFrame((_, delta) => {
    void delta;
    if (mesh.current) {
      particles.forEach((particle, i) => {
        let { t, factor, speed, xFactor, yFactor, zFactor } = particle;
        t = (particle.t += speed / 2);
        const a = Math.cos(t) + Math.sin(t * 1) / 10;
        const b = Math.sin(t) + Math.cos(t * 2) / 10;
        const s = Math.cos(t);

        dummy.position.set(
          (particle.mx / 10) * a + xFactor + Math.cos((t / 10) * factor) + (Math.sin(t * 1) * factor) / 10,
          (particle.my / 10) * b + yFactor + Math.sin((t / 10) * factor) + (Math.cos(t * 2) * factor) / 10,
          (particle.my / 10) * b + zFactor + Math.cos((t / 10) * factor) + (Math.sin(t * 3) * factor) / 10
        );
        dummy.scale.set(s, s, s);
        dummy.rotation.set(s * 5, s * 5, s * 5);
        dummy.updateMatrix();
        mesh.current.setMatrixAt(i, dummy.matrix);
      });
      mesh.current.instanceMatrix.needsUpdate = true;
    }

    if (snowMesh.current) {
      snowflakes.forEach((flake, i) => {
        flake.y -= flake.speedY;
        flake.swayOffset += flake.swaySpeed;
        if (flake.y < -35) {
          flake.y = 35;
          flake.x = (Math.random() - 0.5) * 90;
        }
        dummy.position.set(
          flake.x + Math.sin(flake.swayOffset) * 1.4,
          flake.y,
          flake.z
        );
        dummy.scale.set(flake.size, flake.size, flake.size);
        dummy.rotation.set(0, 0, 0);
        dummy.updateMatrix();
        snowMesh.current.setMatrixAt(i, dummy.matrix);
      });
      snowMesh.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <>
      <instancedMesh ref={mesh} args={[null, null, count]}>
        <sphereGeometry args={[0.2, 8, 8]} />
        <meshBasicMaterial color="#D4AF37" transparent opacity={0.65} />
      </instancedMesh>
      <instancedMesh ref={snowMesh} args={[null, null, snowCount]}>
        <sphereGeometry args={[1, 8, 8]} />
        <meshBasicMaterial color="#FFFDF5" transparent opacity={0.75} />
      </instancedMesh>
    </>
  );
};

const Hero = ({ onEnter }) => {
  useEffect(() => {
    const handle = () => {};
    return () => handle();
  }, []);

  return (
    <div className="relative h-screen w-full flex flex-col items-center justify-center bg-charcoal overflow-hidden">
      <div className="absolute inset-0 z-0 bg-black">
        <Canvas camera={{ position: [0, 0, 30], fov: 75 }}>
          <ambientLight intensity={0.5} />
          <Particles />
        </Canvas>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--color-gold-glow)_0%,_transparent_70%)] opacity-40 animate-pulse pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(153,27,27,0.18)_0%,_transparent_45%)] pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,_rgba(22,101,52,0.18)_0%,_transparent_45%)] pointer-events-none" />
        <div className="absolute inset-0 bg-black/50 z-10 pointer-events-none" />
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=2000')] bg-cover bg-center brightness-50 contrast-125 grayscale-[40%] animate-subtle-zoom opacity-20 pointer-events-none" />
      </div>

      <div className="z-20 text-center px-4 max-w-4xl animate-fade-in">
        <div className="mb-6 flex flex-col items-center gap-4 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gradient-to-r from-[#7f1d1d]/40 via-black/70 to-[#14532d]/40 border border-gold/35 backdrop-blur-sm shadow-[0_0_20px_rgba(212,175,55,0.18)]">
            <span className="text-xs">🎄</span>
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.28em] text-gold font-sans font-medium">
              Yuletide Season • Merry Christmas 2026
            </span>
            <span className="text-xs">❄️</span>
          </div>
          <img
            src="/crest.png"
            alt="Okpori Family Crest"
            className="w-32 h-32 md:w-44 md:h-44 object-contain drop-shadow-[0_0_30px_rgba(212,175,55,0.35)] filter brightness-110"
          />
        </div>

        <p className="text-gold-muted uppercase text-xs mb-6 font-sans font-light tracking-[0.5em] opacity-100 animate-fade-in">
          Preserving the Ancestral Flame
        </p>

        <h1 className="text-8xl md:text-[12rem] font-serif gold-gradient mb-8 leading-none select-none tracking-tight">
          Okpori
        </h1>

        <div className="space-y-8">
          <p className="max-w-2xl mx-auto text-parchment/70 font-serif italic text-xl md:text-2xl leading-relaxed animate-fade-in">
            "Roots that reach deep into the earth, branches that touch the heavens. The story of us,
            beginning with him."
          </p>

          <div className="flex flex-col items-center gap-6 pt-8">
            <button
              onClick={onEnter}
              className="group relative px-12 py-5 overflow-hidden hover:scale-[1.02] active:scale-[0.98] transition-transform"
            >
              <div className="absolute inset-0 border border-gold/40 transition-colors group-hover:border-gold" />
              <div className="absolute inset-0 bg-gold/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <span className="relative z-10 text-gold uppercase tracking-[0.3em] text-sm font-sans font-medium transition-all group-hover:tracking-[0.4em]">
                Explore the Great Tree
              </span>
            </button>

            <div className="animate-bounce mt-4">
              <div className="w-px h-16 bg-gradient-to-b from-gold/60 to-transparent" />
            </div>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,_transparent_0%,_black_90%)] z-[15]" />
    </div>
  );
};

export default Hero;
