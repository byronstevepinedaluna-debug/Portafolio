import dukeImg from '../assets/duke.png';
import { usePrefersReducedMotion } from '../hooks/usePrefersReducedMotion';

export default function SnowTotoroBackground() {
  const prefersReducedMotion = usePrefersReducedMotion();
  if (prefersReducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0 opacity-[0.06] select-none"
    >
      <img
        src={dukeImg}
        alt=""
        style={{ position: 'fixed', bottom: 96, right: 26, width: 32, height: 'auto' }}
      />
      <img
        src={dukeImg}
        alt=""
        style={{ position: 'fixed', top: 112, left: 20, width: 20, height: 'auto', opacity: 0.7 }}
      />
    </div>
  );
}
