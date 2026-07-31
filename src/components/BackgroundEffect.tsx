import React, { useEffect, useRef, useState } from 'react';

export default function BackgroundEffect() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [particles, setParticles] = useState<{ id: number; x: number; y: number; size: number; duration: number }[]>([]);

  useEffect(() => {
    // Generate floating particles
    const newParticles = Array.from({ length: 40 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      duration: Math.random() * 15 + 10,
    }));
    setParticles(newParticles);

    // Mouse spotlight tracking
    const handleMouseMove = (e: MouseEvent) => {
      if (containerRef.current) {
        const rect = containerRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        containerRef.current.style.setProperty('--mouse-x', `${x}px`);
        containerRef.current.style.setProperty('--mouse-y', `${y}px`);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#050816]"
      style={{
        // Set fallback values
        ...({ '--mouse-x': '50%', '--mouse-y': '50%' } as React.CSSProperties),
      }}
    >
      {/* Sleek digital grid */}
      <div className="absolute inset-0 bg-grid-glow bg-repeat opacity-60" />

      {/* Mouse Spotlight effect */}
      <div
        className="absolute inset-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px circle at var(--mouse-x) var(--mouse-y), rgba(59, 130, 246, 0.08), rgba(168, 85, 247, 0.05) 50%, transparent 80%)`,
        }}
      />

      {/* Radial ambient glow in top-right and bottom-left */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-blue-900/10 blur-[120px] pointer-events-none animate-pulse-slow" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-purple-900/10 blur-[130px] pointer-events-none animate-pulse-slow" />

      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden">
        {particles.map((p) => (
          <div
            key={p.id}
            className="absolute rounded-full bg-white opacity-20 pointer-events-none"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animation: `floatParticle ${p.duration}s linear infinite`,
            }}
          />
        ))}
      </div>

      {/* Style element for inline keyframe since we want randomized particles */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes floatParticle {
          0% {
            transform: translateY(0) translateX(0) scale(1);
            opacity: 0.1;
          }
          50% {
            transform: translateY(-40px) translateX(20px) scale(1.3);
            opacity: 0.4;
          }
          100% {
            transform: translateY(-80px) translateX(0) scale(1);
            opacity: 0.1;
          }
        }
      `}} />
    </div>
  );
}
