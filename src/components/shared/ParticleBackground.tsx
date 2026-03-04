/**
 * ECOFLOW AI – Smart Water Monitoring Dashboard
 * ParticleBackground – Water ripple particle effect using tsparticles.
 * Creates the immersive cyber-water atmosphere across the entire app.
 */
import { useEffect, useMemo, useState } from 'react';
import Particles, { initParticlesEngine } from '@tsparticles/react';
import { type ISourceOptions, MoveDirection } from '@tsparticles/engine';
import { loadSlim } from '@tsparticles/slim';

export function ParticleBackground() {
  const [init, setInit] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => setInit(true));
  }, []);

  const options: ISourceOptions = useMemo(() => ({
        fullScreen: { enable: true, zIndex: 0 },
        fpsLimit: 60,
        particles: {
          number: { value: 40, density: { enable: true } },
          color: { value: ['#059669', '#0891b2', '#6366f1'] },
          shape: { type: 'circle' },
          opacity: {
            value: { min: 0.04, max: 0.12 },
            animation: { enable: true, speed: 0.5, sync: false },
          },
          size: {
            value: { min: 1, max: 3 },
            animation: { enable: true, speed: 1, sync: false },
          },
          move: {
            enable: true,
            speed: { min: 0.3, max: 0.8 },
            direction: MoveDirection.none,
            random: true,
            straight: false,
            outModes: { default: 'out' },
          },
          links: {
            enable: true,
            distance: 150,
            color: '#0891b2',
            opacity: 0.06,
            width: 1,
          },
        },
        interactivity: {
          events: {
            onHover: { enable: true, mode: 'grab' },
          },
          modes: {
            grab: { distance: 140, links: { opacity: 0.2 } },
          },
        },
        detectRetina: true,
    }), []);

  if (!init) return null;

  return (
    <Particles
      id="tsparticles"
      options={options}
      className="pointer-events-none"
    />
  );
}
