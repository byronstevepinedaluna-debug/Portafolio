import React from 'react';
import dukeImg from '../assets/duke.png';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

const PARTICLES = [
  { id: 1, left: '6%', duration: '18s', delay: '-2s', size: 22 },
  { id: 2, left: '19%', duration: '24s', delay: '-9s', size: 16 },
  { id: 3, left: '37%', duration: '21s', delay: '-5s', size: 20 },
  { id: 4, left: '61%', duration: '26s', delay: '-11s', size: 18 },
  { id: 5, left: '83%', duration: '19s', delay: '-4s', size: 22 },
  { id: 6, left: '93%', duration: '23s', delay: '-14s', size: 16 },
];

export default function SnowTotoroBackground() {
  const prefersReducedMotion = usePrefersReducedMotion();
  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0 opacity-[0.09] select-none"
    >
      <style>{`
        @keyframes dukeFall {
          0% { transform: translate3d(0, -10vh, 0) rotate(0deg); }
          100% { transform: translate3d(18px, 110vh, 0) rotate(24deg); }
        }
      `}</style>
      {PARTICLES.map((p) => (
        <img
          key={p.id}
          src={dukeImg}
          alt=""
          style={{
            position: 'absolute',
            top: 0,
            left: p.left,
            width: p.size,
            height: 'auto',
            animation: `dukeFall ${p.duration} linear ${p.delay} infinite`,
          }}
        />
      ))}
    </div>
  );
}
