import { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X, FileText } from 'lucide-react';

// Components
import CustomCursor from './components/CustomCursor';
import BackgroundGrid from './components/BackgroundGrid';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import FeaturedProject from './components/FeaturedProject';
import TechStack from './components/TechStack';
import EducationTimeline from './components/EducationTimeline';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll Progress Bar
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', id: 'about' },
    { name: 'Skills', id: 'skills' },
    { name: 'Project', id: 'featured-project' },
    { name: 'Architecture', id: 'tech-stack' },
    { name: 'Education', id: 'education-certifications' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleScrollTo = (id) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen text-gray-200 bg-[#030303] selection:bg-purple-500/30 selection:text-white">
      {/* Scroll Progress */}
      <motion.div 
        style={{ scaleX }} 
        className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500 origin-left z-[9999]" 
      />

      {/* Globals */}
      <CustomCursor />
      <BackgroundGrid />

      {/* Sticky Header Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-[999] transition-all duration-300 ${
        scrolled 
          ? 'py-4 bg-[#030303]/85 border-b border-white/5 backdrop-blur-md shadow-lg' 
          : 'py-6 bg-transparent border-b border-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo / Brand */}
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 group cursor-pointer text-left"
          >
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-purple-500 to-indigo-600 flex items-center justify-center font-bold text-white text-sm shadow-[0_0_10px_rgba(168,85,247,0.3)] group-hover:scale-105 transition">
              KS
            </div>
            <div>
              <span className="font-bold text-white font-mono text-sm tracking-tight">KSHITIJ SHINDE</span>
              <span className="flex items-center gap-1 text-[9px] text-gray-500 font-mono">
                <span className="w-1 h-1 rounded-full bg-green-500 animate-pulse" />
                SECURE INSTANCE
              </span>
            </div>
          </button>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8 text-sm">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleScrollTo(link.id)}
                className="text-gray-400 hover:text-white transition cursor-pointer font-medium"
              >
                {link.name}
              </button>
            ))}

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-lg bg-white/5 border border-white/10 hover:border-white/20 text-white font-medium text-xs flex items-center gap-1.5 transition hover:bg-white/[0.08]"
            >
              <FileText className="w-3.5 h-3.5" />
              Resume
            </a>
          </div>

          {/* Mobile hamburger menu toggle */}
          <div className="md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="text-gray-400 hover:text-white transition p-2"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <motion.div 
            className="absolute top-full left-0 right-0 border-b border-white/5 bg-[#030303]/95 backdrop-blur-xl p-6 flex flex-col gap-4 text-left z-50 shadow-2xl md:hidden"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleScrollTo(link.id)}
                className="text-gray-300 hover:text-white py-2 text-sm border-b border-white/5 w-full text-left"
              >
                {link.name}
              </button>
            ))}

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="px-4 py-3 rounded-lg bg-white/5 border border-white/10 text-white font-medium text-xs flex items-center justify-center gap-1.5 transition mt-2"
            >
              <FileText className="w-4 h-4" />
              Download Resume (PDF)
            </a>
          </motion.div>
        )}
      </nav>

      {/* Content wrapper with layout triggers */}
      <main className="relative z-10 pt-10">
        
        {/* Hero Section */}
        <Hero />

        {/* Separator line */}
        <div className="max-w-7xl mx-auto px-6 md:px-12"><div className="h-[1px] w-full bg-white/5" /></div>

        {/* About Section */}
        <About />

        {/* Separator line */}
        <div className="max-w-7xl mx-auto px-6 md:px-12"><div className="h-[1px] w-full bg-white/5" /></div>

        {/* Skills Section */}
        <Skills />

        {/* Separator line */}
        <div className="max-w-7xl mx-auto px-6 md:px-12"><div className="h-[1px] w-full bg-white/5" /></div>

        {/* Featured Project Section */}
        <FeaturedProject />

        {/* Separator line */}
        <div className="max-w-7xl mx-auto px-6 md:px-12"><div className="h-[1px] w-full bg-white/5" /></div>

        {/* Tech Stack Section */}
        <TechStack />

        {/* Separator line */}
        <div className="max-w-7xl mx-auto px-6 md:px-12"><div className="h-[1px] w-full bg-white/5" /></div>

        {/* Education Timeline Section */}
        <EducationTimeline />

        {/* Separator line */}
        <div className="max-w-7xl mx-auto px-6 md:px-12"><div className="h-[1px] w-full bg-white/5" /></div>

        {/* Contact Section */}
        <Contact />

      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
