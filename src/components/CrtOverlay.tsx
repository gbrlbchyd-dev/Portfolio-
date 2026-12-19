import { useRetro } from '../context/RetroContext';

export function CrtOverlay() {
  const { crtEnabled, prefersReducedMotion } = useRetro();

  if (!crtEnabled || prefersReducedMotion) {
    return null;
  }

  return <div className="crt-overlay" aria-hidden="true" />;
}
