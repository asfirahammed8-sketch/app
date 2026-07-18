import React from 'react';

const floatingHighlights = [
  { top: '8%', left: '6%', size: '18rem', opacity: 0.14, delay: '0s' },
  { top: '12%', right: '4%', size: '14rem', opacity: 0.1, delay: '0.8s' },
  { bottom: '12%', left: '10%', size: '20rem', opacity: 0.12, delay: '1.4s' },
  { bottom: '18%', right: '8%', size: '16rem', opacity: 0.08, delay: '0.4s' },
];

export default function ParticleHeroBackground() {
  return (
    <div className="absolute inset-0 z-0 select-none overflow-hidden pointer-events-none">
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(circle at top left, rgba(255, 255, 255, 0.18), transparent 28%), linear-gradient(135deg, #00184b 0%, #012d7a 45%, #0b2e73 100%)',
        }}
      />

      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(90deg, rgba(255,255,255,0.08), transparent 50%, rgba(255,255,255,0.04))',
        }}
      />

      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(circle at 15% 20%, rgba(255,255,255,0.16), transparent 24%), radial-gradient(circle at 80% 35%, rgba(255,255,255,0.08), transparent 18%)',
        }}
      />

      {floatingHighlights.map((dot, index) => (
        <div
          key={index}
          className="absolute rounded-full blur-3xl animate-float-drift"
          style={{
            top: (dot as any).top,
            right: (dot as any).right,
            left: (dot as any).left,
            bottom: (dot as any).bottom,
            width: dot.size,
            height: dot.size,
            opacity: dot.opacity,
            background: 'radial-gradient(circle, rgba(255,255,255,0.35), transparent 65%)',
            animationDelay: dot.delay,
          }}
        />
      ))}
    </div>
  );
}
