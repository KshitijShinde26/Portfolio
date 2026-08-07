import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Compass, Download, ShieldAlert, Cpu, Mail, FileText, Code2 } from 'lucide-react';

interface PaletteItem {
  id: string;
  title: string;
  subtitle: string;
  category: string;
  icon: React.ComponentType<any>;
  action: () => void;
}

export default function CommandPalette({
  isOpen,
  onClose,
  onNavigate,
  onTriggerEasterEgg,
  onDownloadResume
}: {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
  onTriggerEasterEgg: () => void;
  onDownloadResume: () => void;
}) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const items: PaletteItem[] = [
    {
      id: 'section-hero',
      title: 'Go to Hero Section',
      subtitle: 'Back to the main presentation and profile photo',
      category: 'Navigation',
      icon: Compass,
      action: () => { onNavigate('hero'); onClose(); }
    },
    {
      id: 'section-about',
      title: 'Go to About Me',
      subtitle: 'Read about Kshitij’s background and backend development story',
      category: 'Navigation',
      icon: FileText,
      action: () => { onNavigate('about'); onClose(); }
    },
    {
      id: 'section-skills',
      title: 'Go to Technical Skills',
      subtitle: 'View languages, backend architectures, and radar chart',
      category: 'Navigation',
      icon: Cpu,
      action: () => { onNavigate('skills'); onClose(); }
    },
    {
      id: 'section-project',
      title: 'Go to Flagship Project',
      subtitle: 'Examine Surplus Food Marketplace & interactive API Flow',
      category: 'Navigation',
      icon: Code2,
      action: () => { onNavigate('project'); onClose(); }
    },
    {
      id: 'section-contact',
      title: 'Go to Contact',
      subtitle: 'Send an email or connect on LinkedIn/GitHub',
      category: 'Navigation',
      icon: Mail,
      action: () => { onNavigate('contact'); onClose(); }
    },
    {
      id: 'download-resume',
      title: 'Download Resume',
      subtitle: 'Download resume.pdf and log recruiter analytics',
      category: 'Actions',
      icon: Download,
      action: () => { onDownloadResume(); onClose(); }
    },
    {
      id: 'easter-egg',
      title: 'Run Recruiter Portal (Easter Egg)',
      subtitle: 'Open retro developer terminal using commands',
      category: 'Actions',
      icon: ShieldAlert,
      action: () => { onTriggerEasterEgg(); onClose(); }
    }
  ];

  const filtered = items.filter(
    (item) =>
      item.title.toLowerCase().includes(query.toLowerCase()) ||
      item.subtitle.toLowerCase().includes(query.toLowerCase()) ||
      item.category.toLowerCase().includes(query.toLowerCase())
  );

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;

      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % filtered.length);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev - 1 + filtered.length) % filtered.length);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filtered[selectedIndex]) {
          filtered[selectedIndex].action();
        }
      } else if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filtered, selectedIndex]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-[15vh] px-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#02040a]/80 backdrop-blur-sm"
          />

          {/* Dialog Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2, ease: 'easeOut' }}
            className="relative w-full max-w-xl glass-panel border border-white/10 overflow-hidden shadow-2xl flex flex-col max-h-[450px]"
          >
            {/* Search Input Bar */}
            <div className="flex items-center gap-3 px-4 border-b border-white/5 h-14">
              <Search className="w-5 h-5 text-gray-500 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Type a command or section..."
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                className="w-full h-full bg-transparent text-sm text-gray-200 outline-none placeholder-gray-500 font-sans"
              />
              <kbd className="hidden sm:inline-flex items-center gap-0.5 text-[10px] text-gray-500 bg-white/5 border border-white/10 px-1.5 py-0.5 rounded">
                ESC
              </kbd>
            </div>

            {/* List Results */}
            <div className="overflow-y-auto flex-1 py-2 divide-y divide-white/5 scrollbar-thin">
              {filtered.length > 0 ? (
                filtered.map((item, idx) => {
                  const Icon = item.icon;
                  const isSelected = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      onClick={item.action}
                      onMouseEnter={() => setSelectedIndex(idx)}
                      className={`w-full text-left px-4 py-3 flex items-center justify-between transition-colors gap-3 ${
                        isSelected ? 'bg-blue-500/10 text-white' : 'text-gray-400'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <Icon className={`w-5 h-5 shrink-0 ${isSelected ? 'text-blue-400' : 'text-gray-500'}`} />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold uppercase text-gray-500 tracking-wider">
                            {item.category}
                          </p>
                          <p className={`text-sm ${isSelected ? 'text-white' : 'text-gray-200'} font-medium`}>
                            {item.title}
                          </p>
                          <p className="text-xs text-gray-500 truncate">{item.subtitle}</p>
                        </div>
                      </div>
                      {isSelected && (
                        <span className="text-[10px] text-blue-400 bg-blue-500/10 border border-blue-500/20 px-1.5 py-0.5 rounded font-mono">
                          ENTER
                        </span>
                      )}
                    </button>
                  );
                })
              ) : (
                <div className="px-4 py-6 text-center text-sm text-gray-500">
                  No commands found matching "{query}"
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
