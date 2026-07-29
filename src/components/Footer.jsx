import { useEffect, useState } from 'react';

export default function Footer() {
  const [time, setTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const options = {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      };
      setTime(new Intl.DateTimeFormat('en-US', options).format(new Date()));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="relative z-10 border-t border-white/5 bg-[#030303] py-12 px-6 md:px-12 lg:px-24">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6 text-xs font-mono text-gray-500">
        
        {/* Left: copyright & name */}
        <div className="text-center sm:text-left">
          <p>© {new Date().getFullYear()} Kshitij Shinde. Built with React & Tailwind v4.</p>
          <p className="text-[10px] text-gray-600 mt-1">Aspiring AI & Full Stack Developer portfolio.</p>
        </div>

        {/* Center: System uptime badge */}
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/[0.02] border border-white/5">
          <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
          <span className="text-[10px] text-gray-400">ALL SYSTEMS OPERATIONAL</span>
        </div>

        {/* Right: Live time Clock */}
        <div className="text-center sm:text-right">
          <span className="text-[10px] text-gray-600 block uppercase">Ahilyanagar, IN Local Time</span>
          <span className="text-sm font-semibold text-gray-300 tracking-wider mt-0.5 block">{time || '00:00:00'} IST</span>
        </div>

      </div>
    </footer>
  );
}
