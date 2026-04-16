import React, { useEffect, useState } from 'react';

export const SmokeCanvas: React.FC = () => {
  const [particles, setParticles] = useState<Array<{ id: number; size: number; left: number; duration: number; delay: number }>>([]);

  useEffect(() => {
    const count = 12;
    const newParticles = Array.from({ length: count }, (_, i) => ({
      id: i,
      size: 80 + Math.random() * 200,
      left: Math.random() * 100,
      duration: 10 + Math.random() * 15,
      delay: Math.random() * 10,
    }));
    setParticles(newParticles);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {particles.map((p) => (
        <div
          key={p.id}
          className="smoke-particle absolute rounded-full"
          style={{
            width: `${p.size}px`,
            height: `${p.size}px`,
            left: `${p.left}%`,
            bottom: `-${p.size}px`,
            background: 'radial-gradient(circle, rgba(168, 176, 184, 0.12) 0%, transparent 70%)',
            filter: 'blur(8px)',
            animationDuration: `${p.duration}s`,
            animationDelay: `${p.delay}s`,
          }}
        />
      ))}
    </div>
  );
};
