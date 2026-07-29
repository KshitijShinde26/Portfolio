import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { GraduationCap, Award, MapPin, Calendar, Flame, Code2, Heart, ExternalLink } from 'lucide-react';

function Counter({ value, duration = 2, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    if (isInView) {
      let start = 0;
      const end = parseInt(value);
      if (start === end) return;

      let totalMiliseconds = duration * 1000;
      let incrementTime = Math.max(Math.floor(totalMiliseconds / end), 20);
      
      const timer = setInterval(() => {
        start += 1;
        setCount(start);
        if (start === end) clearInterval(timer);
      }, incrementTime);

      return () => clearInterval(timer);
    }
  }, [isInView, value, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  return (
    <section id="about" className="relative py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto overflow-hidden">
      
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Section Title */}
      <div className="text-left mb-16">
        <h2 className="text-xs font-mono text-purple-400 uppercase tracking-widest mb-3 flex items-center gap-2">
          <span>//</span> 01. About Me & Stats
        </h2>
        <h3 className="text-3xl sm:text-4xl font-bold text-white">
          Designing Solutions, Solving Complexities.
        </h3>
      </div>

      {/* Bento Grid */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-3 gap-6"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        
        {/* Cell 1: Big Bio Card (2 cols wide) */}
        <motion.div 
          className="md:col-span-2 relative p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition duration-300 backdrop-blur-md flex flex-col justify-between overflow-hidden group"
          variants={itemVariants}
        >
          {/* Subtle hover gradient */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Code2 className="w-5 h-5 text-purple-400" />
              <span className="text-sm font-semibold text-gray-200 uppercase tracking-wider">Background</span>
            </div>
            <p className="text-gray-300 text-base sm:text-lg leading-relaxed mb-6">
              I am an <span className="text-white font-medium">Aspiring AI & Full Stack Developer</span> driven by the challenge of connecting robust backend systems with intelligent machine intelligence. 
              With hands-on experience in Java, Spring Boot, Spring AI, and modern React architectures, I focus on building responsive applications that resolve real-world logistical and operational bottlenecks.
            </p>
            <p className="text-gray-400 text-sm leading-relaxed">
              Seeking internship opportunities to build scalable, AI-powered web applications and continuously expand my software engineering capabilities alongside top-tier product engineering teams.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-white/5 flex flex-wrap gap-4 text-xs font-mono text-gray-400">
            <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-purple-400" /> Ahilyanagar, India</span>
            <span className="flex items-center gap-1.5"><Heart className="w-3.5 h-3.5 text-red-400 animate-pulse" /> AI & Clean Code Enthusiast</span>
          </div>
        </motion.div>

        {/* Cell 2: LeetCode Streak (1 col wide) */}
        <motion.div 
          className="relative p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition duration-300 backdrop-blur-md flex flex-col justify-between overflow-hidden group"
          variants={itemVariants}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-orange-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div>
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-2">
                <Flame className="w-5 h-5 text-orange-500 animate-pulse" />
                <span className="text-sm font-semibold text-gray-200 uppercase tracking-wider">LeetCode</span>
              </div>
              <a 
                href="https://leetcode.com/u/kgshinde/" 
                target="_blank" 
                rel="noreferrer" 
                className="text-gray-500 hover:text-white transition"
              >
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
            
            <div className="text-5xl font-extrabold text-white tracking-tight mb-2">
              <Counter value="50" suffix="-Day" />
            </div>
            <p className="text-sm text-gray-300 font-medium mb-1">Active Coding Streak Badge</p>
            <p className="text-xs text-gray-500 leading-relaxed">
              Consistently refining data structures and algorithm design patterns.
            </p>
          </div>

          <div className="mt-8 p-3 rounded-xl bg-orange-500/10 border border-orange-500/20 text-xs font-mono text-orange-300 flex items-center justify-between">
            <span>Striver's A2Z DSA Sheet</span>
            <span className="font-bold">Practicing</span>
          </div>
        </motion.div>

        {/* Cell 3: Education card (1.5 col wide or 1 col) */}
        <motion.div 
          className="relative p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition duration-300 backdrop-blur-md flex flex-col justify-between overflow-hidden group"
          variants={itemVariants}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div>
            <div className="flex items-center gap-2 mb-6">
              <GraduationCap className="w-5 h-5 text-blue-400" />
              <span className="text-sm font-semibold text-gray-200 uppercase tracking-wider">Education</span>
            </div>
            
            <h4 className="text-base font-bold text-white mb-1">Bachelor of Technology</h4>
            <p className="text-xs text-purple-300 font-mono mb-4">Information Technology (2025 – 2028)</p>
            
            <p className="text-sm text-gray-300">
              Sanjivani College of Engineering
            </p>
            <p className="text-xs text-gray-500 mt-1">Kopargaon (Autonomous)</p>
          </div>

          <div className="mt-8 flex items-center gap-2 text-xs font-mono text-gray-400">
            <Calendar className="w-4 h-4 text-blue-400" />
            <span>Currently Enrolled</span>
          </div>
        </motion.div>

        {/* Cell 4: Live radar map style / India Coordinates (1 col) */}
        <motion.div 
          className="relative p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition duration-300 backdrop-blur-md flex flex-col justify-between overflow-hidden group"
          variants={itemVariants}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div className="h-full flex flex-col justify-between">
            <div className="flex items-center gap-2 mb-4">
              <MapPin className="w-5 h-5 text-cyan-400" />
              <span className="text-sm font-semibold text-gray-200 uppercase tracking-wider">Coordinates</span>
            </div>

            {/* Radar layout mockup */}
            <div className="relative w-full aspect-[2/1] rounded-xl border border-white/5 bg-black/40 overflow-hidden flex items-center justify-center">
              {/* Radar sweeps */}
              <div className="absolute w-[200%] h-[200%] rounded-full border border-cyan-500/10 animate-ping duration-3000 pointer-events-none" />
              <div className="absolute w-[80%] h-[80%] rounded-full border border-cyan-500/5 pointer-events-none" />
              <div className="absolute w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              
              <div className="absolute bottom-2 left-2 text-[9px] font-mono text-cyan-400/70">
                19.5937° N, 74.6496° E
              </div>
            </div>

            <div className="mt-4">
              <p className="text-xs text-gray-300 font-mono">Ahilyanagar, IN</p>
              <p className="text-[10px] text-gray-500 mt-0.5">Timezone: UTC +05:30</p>
            </div>
          </div>
        </motion.div>

        {/* Cell 5: Achievements Counter (1 col) */}
        <motion.div 
          className="relative p-8 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/10 transition duration-300 backdrop-blur-md flex flex-col justify-between overflow-hidden group"
          variants={itemVariants}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          <div>
            <div className="flex items-center gap-2 mb-6">
              <Award className="w-5 h-5 text-yellow-400" />
              <span className="text-sm font-semibold text-gray-200 uppercase tracking-wider">Metrics</span>
            </div>
            
            <div className="text-5xl font-extrabold text-white tracking-tight mb-2">
              <Counter value="200" suffix="+" />
            </div>
            <p className="text-sm text-gray-300 font-medium mb-1">DSA Problems Solved</p>
            <p className="text-xs text-gray-500 leading-relaxed">
              Consistently strengthening analytical logic and algorithmic efficiency.
            </p>
          </div>

          <div className="mt-8 text-left">
            <span className="text-[10px] text-gray-500 font-mono uppercase">COMPLETED ASSIGNMENTS</span>
            <div className="h-1.5 w-full bg-white/5 rounded-full mt-2 overflow-hidden">
              <motion.div 
                className="h-full bg-gradient-to-r from-yellow-500 to-amber-400 rounded-full"
                initial={{ width: 0 }}
                whileInView={{ width: '85%' }}
                transition={{ duration: 1, ease: 'easeOut' }}
                viewport={{ once: true }}
              />
            </div>
          </div>
        </motion.div>

      </motion.div>
    </section>
  );
}
