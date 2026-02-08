import { useMemo } from 'react';

const GlitterEffect = () => {
  const particles = useMemo(
    () =>
      Array.from({ length: 40 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 6,
        duration: 4 + Math.random() * 5,
        size: 2 + Math.random() * 4,
        opacity: 0.4 + Math.random() * 0.5,
      })),
    []
  );

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-10">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.left}%`,
            top: '-2%',
            width: p.size,
            height: p.size,
            background: `radial-gradient(circle, hsl(240 15% 95%) 0%, hsl(270 20% 88%) 50%, hsl(240 10% 80%) 100%)`,
            animation: `fall ${p.duration}s linear ${p.delay}s infinite`,
            opacity: p.opacity,
          }}
        />
      ))}
    </div>
  );
};

export default GlitterEffect;
