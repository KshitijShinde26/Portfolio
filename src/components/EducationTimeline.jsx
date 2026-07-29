import { motion } from 'framer-motion';
import { GraduationCap, Award, CheckCircle, ExternalLink, Sparkles } from 'lucide-react';

const EDUCATION = [
  {
    title: 'Bachelor of Technology – Information Technology',
    institution: 'Sanjivani College of Engineering, Kopargaon (Autonomous)',
    duration: '2025 – 2028',
    status: 'In Progress',
    details: 'Focusing on advanced programming paradigms, Database Systems, GIS architectures, and machine learning integrations.'
  }
];

const CERTIFICATIONS = [
  {
    title: 'Java Full Stack Credential',
    details: 'Spring Boot, Spring AI, React, Stripe payments, AWS deployments.',
    platform: 'Full Stack Academy',
    verification: 'VERIFIED'
  },
  {
    title: 'Core Java Programming',
    details: 'OOP concepts, concurrency, stream API, and systems development.',
    platform: 'Oracle / Authorized Partner',
    verification: 'VERIFIED'
  },
  {
    title: 'Data Structures & Algorithms using Java',
    details: 'Complexity analysis, memory layouts, arrays, linked lists, graphs, Dijkstra routing.',
    platform: 'Coding Bootcamp',
    verification: 'VERIFIED'
  },
  {
    title: 'Data Structures & Algorithms',
    details: 'Advanced tree architectures, dynamic programming, backtracking, and hash mappings.',
    platform: 'Striver / A2Z Academy',
    verification: 'VERIFIED'
  }
];

export default function EducationTimeline() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: 'easeOut' }
    }
  };

  return (
    <section id="education-certifications" className="relative py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto overflow-hidden">
      
      {/* Ambient background glows */}
      <div className="absolute top-1/3 left-10 w-[300px] h-[300px] bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-purple-600/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Section Title */}
      <div className="text-left mb-16">
        <h2 className="text-xs font-mono text-purple-400 uppercase tracking-widest mb-3 flex items-center gap-2">
          <span>//</span> 05. Milestones & Credentials
        </h2>
        <h3 className="text-3xl sm:text-4xl font-bold text-white">
          Education & Certifications
        </h3>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* Left Column: Education Timeline (5 cols) */}
        <div className="lg:col-span-5 text-left relative">
          <span className="text-xs font-mono text-gray-500 uppercase tracking-widest block mb-8">ACADEMICS</span>
          
          <div className="relative pl-6 border-l border-white/10 space-y-12">
            {EDUCATION.map((edu, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="relative"
              >
                {/* Dotted indicator */}
                <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-[#030303] border-2 border-purple-500 flex items-center justify-center">
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-ping" />
                </div>

                <div className="flex items-center gap-2 text-xs font-mono text-purple-400 mb-2">
                  <GraduationCap className="w-4 h-4" />
                  <span>{edu.duration}</span>
                  <span className="px-2 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-[9px] font-bold">
                    {edu.status}
                  </span>
                </div>

                <h4 className="text-lg font-bold text-white mb-1.5 leading-snug">{edu.title}</h4>
                <p className="text-sm font-semibold text-gray-300 mb-3">{edu.institution}</p>
                <p className="text-xs text-gray-500 leading-relaxed">{edu.details}</p>
              </motion.div>
            ))}

            {/* Simulated Second Node - DSA Bootcamp */}
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="absolute -left-[31px] top-1 w-4 h-4 rounded-full bg-[#030303] border-2 border-indigo-500 flex items-center justify-center" />

              <div className="flex items-center gap-2 text-xs font-mono text-indigo-400 mb-2">
                <Sparkles className="w-4 h-4 animate-pulse" />
                <span>2025 - Present</span>
              </div>

              <h4 className="text-lg font-bold text-white mb-1.5 leading-snug">LeetCode & Striver A2Z Coding Run</h4>
              <p className="text-sm font-semibold text-gray-300 mb-3">Self-paced algorithmic specialization</p>
              <p className="text-xs text-gray-500 leading-relaxed">
                Refining graph connectivity, dynamic programming memoization models, and time/space complexity optimization patterns.
              </p>
            </motion.div>
          </div>
        </div>

        {/* Right Column: Certifications Grid (7 cols) */}
        <div className="lg:col-span-7 text-left">
          <span className="text-xs font-mono text-gray-500 uppercase tracking-widest block mb-8">PROFESSIONAL LICENSES</span>
          
          <motion.div 
            className="grid grid-cols-1 sm:grid-cols-2 gap-4"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
          >
            {CERTIFICATIONS.map((cert, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                className="group relative p-5 rounded-xl border border-white/5 bg-white/[0.01] hover:border-white/15 transition-all duration-300 backdrop-blur-md overflow-hidden flex flex-col justify-between"
              >
                {/* Radial Glow */}
                <div className="absolute -right-10 -top-10 w-24 h-24 rounded-full bg-purple-500/5 group-hover:bg-purple-500/10 blur-xl transition duration-500 pointer-events-none" />
                
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <div className="p-2 rounded bg-purple-500/10 border border-purple-500/20 text-purple-400">
                      <Award className="w-4 h-4" />
                    </div>
                    <span className="flex items-center gap-1 text-[9px] font-mono text-green-400 bg-green-500/10 px-2 py-0.5 rounded border border-green-500/20">
                      <CheckCircle className="w-2.5 h-2.5" />
                      {cert.verification}
                    </span>
                  </div>

                  <h5 className="text-sm font-bold text-white leading-snug mb-1.5">{cert.title}</h5>
                  <p className="text-[11px] text-gray-400 leading-normal mb-4">{cert.details}</p>
                </div>

                <div className="pt-3 border-t border-white/5 flex items-center justify-between text-[10px] font-mono text-gray-500">
                  <span>{cert.platform}</span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

      </div>

    </section>
  );
}
