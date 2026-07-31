import { useState, useEffect } from 'react';
import { Terminal, Command, Menu, X } from 'lucide-react';

export default function Navbar({
  onOpenCommandPalette,
  onOpenTerminal
}: {
  onOpenCommandPalette: () => void;
  onOpenTerminal: () => void;
}) {
  const [activeSection, setActiveSection] = useState('hero');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: 'Hero', href: 'hero' },
    { label: 'About', href: 'about' },
    { label: 'Skills', href: 'skills' },
    { label: 'Projects', href: 'project' },
    { label: 'Timeline', href: 'timeline' },
    { label: 'Contact', href: 'contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Calculate Scroll Progress
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.scrollY / totalScroll) * 100);
      }

      // Calculate Active Section
      let current = 'hero';
      for (const link of navLinks) {
        const el = document.getElementById(link.href);
        if (el) {
          const rect = el.getBoundingClientRect();
          // If the section top is close to the viewport top
          if (rect.top <= 120 && rect.bottom >= 120) {
            current = link.href;
            break;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const el = document.getElementById(href);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-[#050816]/75 backdrop-blur-md border-b border-white/5 shadow-[0_4px_30px_rgba(0,0,0,0.3)]">
      {/* Scroll Progress Bar */}
      <div
        className="h-[2px] bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 transition-all duration-75 origin-left"
        style={{ width: `${scrollProgress}%` }}
      />

      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#hero"
          onClick={(e) => handleLinkClick(e, 'hero')}
          className="flex items-center gap-2 group font-semibold text-lg text-white font-sans"
        >
          <div className="relative w-8 h-8 rounded-lg bg-blue-600/10 flex items-center justify-center border border-blue-500/20 group-hover:border-blue-500/50 transition-colors">
            <span className="text-xs text-blue-400 font-bold select-none">&lt;/&gt;</span>
            <div className="absolute inset-0 rounded-lg bg-blue-500/5 opacity-0 group-hover:opacity-100 blur transition-all" />
          </div>
          <span className="tracking-tight hover:text-blue-400 transition-colors">
            Kshitij<span className="text-blue-500">.java</span>
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1.5">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={`#${link.href}`}
              onClick={(e) => handleLinkClick(e, link.href)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide uppercase transition-all ${
                activeSection === link.href
                  ? 'text-blue-400 bg-blue-500/8 border border-blue-500/15'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-white/5 border border-transparent'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Action Widgets */}
        <div className="hidden md:flex items-center gap-3">
          {/* Retro Shell Trigger */}
          <button
            onClick={onOpenTerminal}
            title="Open Developer Console (Easter Egg)"
            className="p-2 rounded-lg bg-white/5 border border-white/10 hover:border-green-500/30 text-gray-400 hover:text-green-400 transition-all hover:bg-green-500/5"
          >
            <Terminal className="w-4 h-4" />
          </button>

          {/* Command Palette Trigger */}
          <button
            onClick={onOpenCommandPalette}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:border-blue-500/30 hover:bg-blue-500/5 text-gray-400 hover:text-blue-400 transition-all group font-mono text-xs"
          >
            <Command className="w-3.5 h-3.5 group-hover:rotate-12 transition-transform" />
            <span>Search</span>
            <kbd className="text-[10px] bg-white/5 px-1.5 py-0.5 rounded border border-white/10 text-gray-500">
              Ctrl+K
            </kbd>
          </button>
        </div>

        {/* Mobile Toggle */}
        <div className="flex items-center gap-3 md:hidden">
          <button
            onClick={onOpenTerminal}
            className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-green-400 hover:border-green-500/30"
          >
            <Terminal className="w-4 h-4" />
          </button>
          
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel border-x-0 border-b border-white/10 mx-4 my-2 px-4 py-3 space-y-2 absolute top-16 left-0 right-0 z-30">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={`#${link.href}`}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all block ${
                  activeSection === link.href
                    ? 'text-blue-400 bg-blue-500/10 border border-blue-500/20'
                    : 'text-gray-300 hover:bg-white/5'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
          <div className="pt-2 border-t border-white/5 flex gap-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCommandPalette();
              }}
              className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 font-medium text-sm"
            >
              <Command className="w-4 h-4" />
              <span>Command Menu</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
