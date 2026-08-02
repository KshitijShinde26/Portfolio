import { motion } from 'framer-motion';
import { Terminal, Download, ArrowRight, MessageSquareCode } from 'lucide-react';

export default function Hero({
  onDownloadResume,
  onOpenTerminal
}: {
  onDownloadResume: () => void;
  onOpenTerminal: () => void;
}) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } }
  };


  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden select-none">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Side: Copywriting */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col items-start text-left space-y-6"
        >
          {/* Animated Status Tag */}
          <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping inline-block" />
            <span>Open to Java & Full Stack Opportunities</span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1] font-sans"
          >
            Building{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-blue-500 to-purple-500">
              Intelligent
            </span>{' '}
            Full Stack Applications with{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 font-semibold text-glow-purple">
              Java & AI
            </span>
          </motion.h1>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-gray-400 text-base sm:text-lg max-w-xl leading-relaxed font-sans font-light"
          >
            I build scalable backend architectures, interactive web interfaces, and AI-powered workflows using Java, Spring Boot, Spring AI, React, PostgreSQL, and cloud deployments.
          </motion.p>

          {/* Actions */}
          <motion.div variants={itemVariants} className="flex flex-wrap gap-4 w-full sm:w-auto">
            <button
              onClick={() => scrollToSection('project')}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm transition-all shadow-[0_0_20px_rgba(59,130,246,0.3)] hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] group"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onDownloadResume}
              className="flex-1 sm:flex-initial flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white/5 hover:bg-white/10 text-gray-200 border border-white/15 hover:border-white/20 font-medium text-sm transition-all"
            >
              <Download className="w-4 h-4" />
              <span>Resume</span>
            </button>

            <button
              onClick={onOpenTerminal}
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#0c0c0c]/80 hover:bg-[#121212]/80 text-green-400 border border-green-500/25 hover:border-green-500/40 text-xs font-mono transition-all"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>sh terminal.sh</span>
            </button>
          </motion.div>
        </motion.div>

        {/* Right Side: Portrait Portrait Photo Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex justify-center relative group"
        >
          {/* Circular Glowing Ambient Spotlights */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-blue-500/20 blur-[60px] group-hover:bg-blue-500/30 transition-all duration-700 -z-10" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-purple-500/10 blur-[70px] group-hover:bg-purple-500/20 transition-all duration-700 -z-10 animate-pulse-slow" />

          {/* Premium Glassmorphism Outer Circle Frame */}
          <div className="relative w-72 h-72 sm:w-80 sm:h-80 rounded-full p-2.5 bg-gradient-to-tr from-blue-500/20 via-purple-500/10 to-white/5 border border-white/10 group-hover:border-blue-500/30 group-hover:shadow-[0_0_30px_rgba(59,130,246,0.25)] transition-all duration-500 animate-float">
            
            {/* Soft inner glow border */}
            <div className="absolute inset-2.5 rounded-full border border-white/5 group-hover:border-purple-500/20 transition-colors" />

            {/* LinkedIn Photo Component */}
            <div className="w-full h-full rounded-full overflow-hidden bg-[#0c0f1d] relative">
              <img
                src="/photo.png"
                alt="Kshitij Shinde portrait"
                className="w-full h-full object-cover scale-105 group-hover:scale-110 transition-transform duration-500 ease-out"
                draggable={false}
              />
              
              {/* Overlay shading to blend */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#050816]/40 via-transparent to-transparent pointer-events-none" />
            </div>

            {/* Small Floating Micro Badge on image */}
            <div className="absolute bottom-2.5 right-6 bg-[#0c0c16]/90 border border-white/10 px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-lg shadow-black/50 hover:border-blue-400/50 transition-colors">
              <MessageSquareCode className="w-3.5 h-3.5 text-blue-400" />
              <span className="text-[10px] text-gray-300 font-mono whitespace-nowrap">Kshitij Shinde</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
