import { useEffect, useRef } from 'react';

export default function BackgroundGrid() {
  const containerRef = useRef(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!containerRef.current) return;
      const { clientX, clientY } = e;
      containerRef.current.style.setProperty('--mouse-x', `${clientX}px`);
      containerRef.current.style.setProperty('--mouse-y', `${clientY}px`);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden bg-[#030303]"
    >
      {/* Dynamic Cursor Spotlight */}
      <div 
        className="absolute inset-0 opacity-30 transition-opacity duration-300"
        style={{
          background: `radial-gradient(800px circle at var(--mouse-x, 50vw) var(--mouse-y, 30vh), rgba(139, 92, 246, 0.15), rgba(59, 130, 246, 0.08), transparent 60%)`
        }}
      />

      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem]"
        style={{
          maskImage: 'radial-gradient(circle 800px at var(--mouse-x, 50vw) var(--mouse-y, 30vh), black 30%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(circle 800px at var(--mouse-x, 50vw) var(--mouse-y, 30vh), black 30%, transparent 80%)'
        }}
      />

      {/* General radial ambient mesh */}
      <div 
        className="absolute inset-0 opacity-15"
        style={{
          background: `radial-gradient(ellipse 60% 60% at 50% -10%, rgba(139, 92, 246, 0.25), transparent 70%)`
        }}
      />

      {/* Ambient Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-purple-900/10 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[10%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-indigo-900/10 blur-[180px] pointer-events-none" />
      <div className="absolute top-[40%] left-[20%] w-[35vw] h-[35vw] rounded-full bg-blue-900/5 blur-[120px] pointer-events-none" />
    </div>
  );
}
