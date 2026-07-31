import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import BackgroundEffect from './components/BackgroundEffect';
import Navbar from './components/Navbar';
import LoadingScreen from './components/LoadingScreen';
import CommandPalette from './components/CommandPalette';
import EasterEgg from './components/EasterEgg';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import FeaturedProject from './components/FeaturedProject';
import Timeline from './components/Timeline';
import Certifications from './components/Certifications';
import GithubDashboard from './components/GithubDashboard';
import CodingStats from './components/CodingStats';
import Contact from './components/Contact';
import AiAssistant from './components/AiAssistant';
import NotFound from './components/NotFound';
import { ShieldCheck } from 'lucide-react';

interface Toast {
  id: string;
  message: string;
  type: 'info' | 'success';
}

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [show404Page, setShow404Page] = useState(false);
  const [toasts, setToasts] = useState<Toast[]>([]);

  // Register command palette global shortcut (Ctrl + K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const addToast = (message: string, type: 'info' | 'success' = 'info') => {
    const id = Math.random().toString(36).substr(2, 9);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4500);
  };

  const handleDownloadResume = () => {
    // Log analytical toast
    addToast('Securing download connection...', 'info');
    
    setTimeout(() => {
      const link = document.createElement('a');
      link.href = '/resume.pdf';
      link.download = 'Kshitij_Shinde_Resume.pdf';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      addToast('Resume downloaded! Visit event pushed to Kshitij’s local analytics system.', 'success');
    }, 800);
  };

  const handleNavigate = (sectionId: string) => {
    if (show404Page) {
      setShow404Page(false);
      // Wait for transition before scrolling
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(sectionId);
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
    }
  };

  return (
    <>
      {/* Background spotlights & visual grids */}
      <BackgroundEffect />

      {/* Compiler Preloader */}
      <AnimatePresence>
        {isLoading && (
          <LoadingScreen onFinished={() => {
            setIsLoading(false);
            addToast('JVM application loaded. Recruiter telemetry initialized.', 'info');
          }} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <div className="flex flex-col min-h-screen relative z-10 selection:bg-blue-500/20 selection:text-blue-300">
          
          {/* Top Glass Navigation bar */}
          <Navbar
            onOpenCommandPalette={() => setIsCommandPaletteOpen(true)}
            onOpenTerminal={() => setIsTerminalOpen(true)}
          />

          {/* Main Layout Views */}
          <AnimatePresence mode="wait">
            {show404Page ? (
              <motion.div
                key="404"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <NotFound onGoHome={() => setShow404Page(false)} />
              </motion.div>
            ) : (
              <motion.main
                key="main-portfolio"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5 }}
                className="flex-1 max-w-6xl mx-auto w-full pt-16 px-4 divide-y divide-white/5"
              >
                {/* Sections */}
                <Hero
                  onDownloadResume={handleDownloadResume}
                  onOpenTerminal={() => setIsTerminalOpen(true)}
                />
                <About />
                <Skills />
                <FeaturedProject />
                <Timeline />
                <Certifications />
                <GithubDashboard />
                <CodingStats />
                <Contact onDownloadResume={handleDownloadResume} />
              </motion.main>
            )}
          </AnimatePresence>

          {/* Footer bar */}
          <footer className="border-t border-white/5 py-8 mt-12 text-center text-xs text-gray-500 max-w-6xl mx-auto w-full px-6 flex flex-col sm:flex-row justify-between items-center gap-4">
            <p>© {new Date().getFullYear()} Kshitij Shinde. All rights reserved.</p>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-500 inline-block" />
              <span className="font-mono text-[10px]">App Version 2.0.1 (prod-release)</span>
            </div>
          </footer>

          {/* Command Palette search overlay (Ctrl + K) */}
          <CommandPalette
            isOpen={isCommandPaletteOpen}
            onClose={() => setIsCommandPaletteOpen(false)}
            onNavigate={handleNavigate}
            onTriggerEasterEgg={() => setIsTerminalOpen(true)}
            onDownloadResume={handleDownloadResume}
          />

          {/* Retro recruiter terminal easter egg */}
          <EasterEgg
            isOpen={isTerminalOpen}
            onClose={() => setIsTerminalOpen(false)}
          />

          {/* Floating AI assistant widget */}
          <AiAssistant />

          {/* Toast Notification Container */}
          <div className="fixed top-20 right-6 z-50 flex flex-col gap-3 pointer-events-none max-w-sm w-full">
            <AnimatePresence>
              {toasts.map((toast) => (
                <motion.div
                  key={toast.id}
                  initial={{ opacity: 0, x: 50, y: -10 }}
                  animate={{ opacity: 1, x: 0, y: 0 }}
                  exit={{ opacity: 0, x: 50 }}
                  className="glass-panel p-4 border border-white/10 shadow-lg text-left pointer-events-auto flex items-start gap-3 relative overflow-hidden"
                >
                  <div className="absolute top-0 bottom-0 left-0 w-1 bg-blue-500" />
                  <div className="w-5 h-5 rounded-md bg-blue-500/10 border border-blue-500/20 flex items-center justify-center shrink-0 mt-0.5">
                    <ShieldCheck className="w-3.5 h-3.5 text-blue-400" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">System Notice</h4>
                    <p className="text-[11px] text-gray-300 leading-snug mt-1 font-sans">{toast.message}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

        </div>
      )}
    </>
  );
}
