import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { 
  Award, 
  ShieldCheck, 
  ExternalLink, 
  Eye, 
  Download, 
  X, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  Sparkles,
  Calendar
} from 'lucide-react';

interface Certification {
  title: string;
  issuer: string;
  credential: string;
  skills: string[];
  date: string;
  category: string;
  credentialId: string;
  verifyUrl: string;
  image: string;
  downloadUrl: string;
  provider: 'udemy' | 'internshala' | 'nsdc' | 'simplilearn' | 'brainovision';
}

const certs: Certification[] = [
  {
    title: 'Core Java Programming',
    issuer: 'Internshala Trainings',
    credential: 'Certificate of Training',
    skills: ['Java', 'Object-Oriented Programming', 'Collections Framework', 'Exception Handling'],
    date: 'July 2025',
    category: 'Java',
    credentialId: '6p8w1soewdm',
    verifyUrl: 'https://trainings.internshala.com/verify_certificate',
    image: '/certificates/core_java_internshala.jpg',
    downloadUrl: '/certificates/core_java_internshala.jpg',
    provider: 'internshala',
  },
  {
    title: 'Core Java Certification',
    issuer: 'NSDC + Skill India',
    credential: 'Certification in Core Java',
    skills: ['Core Java', 'OOP', 'Java Fundamentals'],
    date: 'July 2025',
    category: 'Java',
    credentialId: 'r0h9xn4r8hbgwpu',
    verifyUrl: 'https://skillindia.gov.in/',
    image: '/certificates/core_java_nsdc.jpg',
    downloadUrl: '/certificates/core_java_nsdc.jpg',
    provider: 'nsdc',
  },
  {
    title: 'Full Stack Java Development',
    issuer: 'Udemy',
    credential: 'Certificate of Completion',
    skills: ['Java', 'Spring Boot', 'Spring Security', 'Hibernate', 'React', 'REST APIs', 'JWT', 'Maven'],
    date: 'April 2026',
    category: 'Backend',
    credentialId: 'UC-59b825b8-6dc8-4c60-b6d4-9457a06170d3',
    verifyUrl: 'https://ude.my/UC-59b825b8-6dc8-4c60-b6d4-9457a06170d3',
    image: '/certificates/full_stack.png',
    downloadUrl: '/certificates/full_stack.pdf',
    provider: 'udemy',
  },
  {
    title: 'Git Training',
    issuer: 'Simplilearn SkillUp',
    credential: 'Certificate of Completion',
    skills: ['Git', 'GitHub', 'Version Control', 'Branching'],
    date: 'November 2025',
    category: 'Tools',
    credentialId: '9431155',
    verifyUrl: 'https://www.simplilearn.com/verify-certificate',
    image: '/certificates/git_simplilearn.jpg',
    downloadUrl: '/certificates/git_simplilearn.jpg',
    provider: 'simplilearn',
  },
  {
    title: 'Internship & Job Preparation',
    issuer: 'Internshala',
    credential: 'Certificate of Training',
    skills: ['Resume', 'Communication', 'Interview Preparation', 'Professional Skills'],
    date: 'May 2025',
    category: 'Career',
    credentialId: '2rffc2d8xufn',
    verifyUrl: 'https://trainings.internshala.com/verify_certificate',
    image: '/certificates/job_prep_internshala.jpg',
    downloadUrl: '/certificates/job_prep_internshala.jpg',
    provider: 'internshala',
  },
  {
    title: 'Data Structures & Algorithms Using Java',
    issuer: 'Udemy',
    credential: 'Certificate of Completion',
    skills: ['Java', 'Data Structures', 'Algorithms', 'Problem Solving'],
    date: 'October 2025',
    category: 'DSA',
    credentialId: 'UC-3b694c7a-b036-4303-8dfe-dd57e1db3b95',
    verifyUrl: 'https://ude.my/UC-3b694c7a-b036-4303-8dfe-dd57e1db3b95',
    image: '/certificates/dsa_udemy.jpg',
    downloadUrl: '/certificates/dsa_udemy.jpg',
    provider: 'udemy',
  },
  {
    title: 'DSA for DeepTech Bootcamp',
    issuer: 'Brainovision × AICTE',
    credential: 'Certificate of Participation',
    skills: ['Data Structures', 'Algorithms', 'DeepTech', 'Problem Solving'],
    date: 'May 2026',
    category: 'DSA',
    credentialId: 'DSA-BOV-AVIT-453',
    verifyUrl: 'https://brainovision.in/verify',
    image: '/certificates/dsa_deeptech_brainovision.png',
    downloadUrl: '/certificates/dsa_deeptech_brainovision.pdf',
    provider: 'brainovision',
  },
];

const categories = ['All', 'Java', 'Backend', 'DSA', 'Tools', 'Career'];

const skillsList = [
  'Java', 'Spring Boot', 'Spring Security', 'Hibernate', 'REST APIs', 
  'JWT', 'Git', 'GitHub', 'Maven', 'MySQL', 'React', 'DSA', 
  'OOP', 'Collections', 'Exception Handling', 'Problem Solving'
];

interface CounterProps {
  value: string;
  duration?: number;
  suffix?: string;
  prefix?: string;
}

function AnimatedCounter({ value, duration = 1.2, suffix = '', prefix = '' }: CounterProps) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;
    const cleanValue = value.replace(/[^0-9]/g, '');
    const end = parseInt(cleanValue);
    if (isNaN(end)) return;

    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      setCount(Math.floor(progress * end));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    };
    window.requestAnimationFrame(step);
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className="font-mono text-2xl md:text-3xl font-extrabold text-white tracking-tight">
      {prefix}{count}{suffix}
    </span>
  );
}

export default function Certifications() {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [, setIsHovered] = useState<number | null>(null);

  // Filtered certifications list
  const filteredCerts = activeFilter === 'All' 
    ? certs 
    : certs.filter(cert => cert.category.toLowerCase() === activeFilter.toLowerCase());

  // Logo lookup
  const getProviderLogo = (provider: string) => {
    switch (provider) {
      case 'udemy':
        return (
          <span className="w-7 h-7 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
            <svg className="w-4.5 h-4.5 text-[#a435f0]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L4 6v8c0 4.42 3.58 8 8 8s8-3.58 8-8V6l-8-4zm3.5 12.5h-7V11h7v3.5z" />
            </svg>
          </span>
        );
      case 'internshala':
        return (
          <span className="w-7 h-7 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
            <svg className="w-4.5 h-4.5 text-[#1295c9]" viewBox="0 0 24 24" fill="currentColor">
              <path d="M2 21l21-9L2 3v7l15 2-15 2v7z" />
            </svg>
          </span>
        );
      case 'nsdc':
        return (
          <span className="w-7 h-7 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
            <svg className="w-4.5 h-4.5 text-orange-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <path d="M8 12h8" />
              <path d="M12 8v8" />
            </svg>
          </span>
        );
      case 'simplilearn':
        return (
          <span className="w-7 h-7 rounded-lg bg-teal-500/10 border border-teal-500/20 flex items-center justify-center">
            <svg className="w-4.5 h-4.5 text-teal-400" viewBox="0 0 24 24" fill="currentColor">
              <path d="M4 4h4v16H4V4zm6 0h4v16h-4V4zm6 0h4v16h-4V4z" />
            </svg>
          </span>
        );
      case 'brainovision':
        return (
          <span className="w-7 h-7 rounded-lg bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
            <svg className="w-4.5 h-4.5 text-purple-400" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15.5h-2V13H7v-2h4V7.5h2V11h4v2h-4v4.5z" />
            </svg>
          </span>
        );
      default:
        return (
          <span className="w-7 h-7 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
            <Award className="w-4 h-4 text-blue-400" />
          </span>
        );
    }
  };

  // Keyboard navigation for modal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!selectedCert) return;
      if (e.key === 'Escape') setSelectedCert(null);
      if (e.key === '=' || e.key === '+') setZoomLevel(z => Math.min(z + 0.5, 3));
      if (e.key === '-') setZoomLevel(z => Math.max(z - 0.5, 1));
      if (e.key === '0') setZoomLevel(1);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCert]);

  return (
    <section id="certifications" className="py-24 relative select-none">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start text-left mb-16">
          <div className="flex items-center gap-2 mb-3 text-blue-500 font-bold uppercase tracking-wider text-xs">
            <ShieldCheck className="w-4.5 h-4.5 text-glow-blue" />
            <span>Credentials Showcase</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-white tracking-tight">
            Certifications
          </h2>
          <p className="text-gray-400 font-light mt-3 max-w-3xl text-left leading-relaxed text-sm md:text-base">
            Professional certifications and training that strengthened my expertise in Java, Backend Development, Spring Boot, Git, and Data Structures & Algorithms.
          </p>
        </div>

        {/* Statistics Counters Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          <div className="glass-panel p-5 text-left border border-white/5 relative overflow-hidden group hover:border-blue-500/10 hover:shadow-lg transition-all duration-300">
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-bl-full blur-xl pointer-events-none" />
            <div className="flex flex-col">
              <AnimatedCounter value="7" suffix="+" />
              <span className="text-[10px] md:text-xs text-gray-500 uppercase font-semibold mt-2 tracking-wider">
                Professional Certifications
              </span>
            </div>
          </div>

          <div className="glass-panel p-5 text-left border border-white/5 relative overflow-hidden group hover:border-blue-500/10 hover:shadow-lg transition-all duration-300">
            <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-bl-full blur-xl pointer-events-none" />
            <div className="flex flex-col">
              <AnimatedCounter value="150" suffix="+" />
              <span className="text-[10px] md:text-xs text-gray-500 uppercase font-semibold mt-2 tracking-wider">
                Hours of Learning
              </span>
            </div>
          </div>

          <div className="glass-panel p-5 text-left border border-white/5 relative overflow-hidden group hover:border-blue-500/10 hover:shadow-lg transition-all duration-300">
            <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 rounded-bl-full blur-xl pointer-events-none" />
            <div className="flex flex-col">
              <AnimatedCounter value="5" suffix="+" />
              <span className="text-[10px] md:text-xs text-gray-500 uppercase font-semibold mt-2 tracking-wider">
                Organizations
              </span>
            </div>
          </div>

          <div className="glass-panel p-5 text-left border border-white/5 relative overflow-hidden group hover:border-blue-500/10 hover:shadow-lg transition-all duration-300">
            <div className="absolute top-0 right-0 w-24 h-24 bg-purple-500/5 rounded-bl-full blur-xl pointer-events-none" />
            <div className="flex flex-col">
              <span className="font-mono text-2xl md:text-3xl font-extrabold text-white tracking-tight">2025–2026</span>
              <span className="text-[10px] md:text-xs text-gray-500 uppercase font-semibold mt-2 tracking-wider">
                Learning Journey
              </span>
            </div>
          </div>
        </div>

        {/* Search & Filter Section */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10 pb-4 border-b border-white/5">
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-1">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-4 py-2 text-xs font-semibold rounded-lg border transition-all duration-300 cursor-pointer shrink-0 ${
                  activeFilter === category
                    ? 'bg-blue-500/10 border-blue-500/30 text-blue-400 shadow-[0_0_15px_rgba(59,130,246,0.1)]'
                    : 'bg-white/3 border-white/5 text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          <div className="text-gray-500 text-xs font-mono font-light shrink-0 text-left">
            Showing {filteredCerts.length} of {certs.length} certificates
          </div>
        </div>

        {/* Certificate Cards Responsive Grid */}
        <motion.div 
          layout
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: { staggerChildren: 0.08 }
            }
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredCerts.map((cert, index) => (
              <motion.div
                layout
                key={cert.title}
                variants={{
                  hidden: { opacity: 0, y: 30, scale: 0.95 },
                  visible: { opacity: 1, y: 0, scale: 1 }
                }}
                transition={{ type: 'spring', stiffness: 100, damping: 15, duration: 0.6 }}
                onMouseEnter={() => setIsHovered(index)}
                onMouseLeave={() => setIsHovered(null)}
                className="bg-white/[0.015] border border-white/5 hover:border-blue-500/30 backdrop-blur-md rounded-2xl p-5 shadow-[0_4px_30px_rgba(0,0,0,0.3)] hover:shadow-[0_20px_50px_rgba(59,130,246,0.12)] transition-all duration-500 flex flex-col justify-between group cursor-pointer hover:-translate-y-2 relative overflow-hidden"
              >
                {/* Accent Radial Background Glow on Hover */}
                <div 
                  className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(59,130,246,0.06)_0%,transparent_60%)] opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" 
                />
                
                <div>
                  {/* Certificate Large Preview Container */}
                  <div 
                    onClick={() => {
                      setSelectedCert(cert);
                      setZoomLevel(1);
                    }}
                    className="relative aspect-[4/3] rounded-xl overflow-hidden bg-black/40 border border-white/5 group-hover:border-blue-500/20 transition-colors duration-500"
                  >
                    <img
                      src={cert.image}
                      alt={`${cert.title} Certificate Preview issued by ${cert.issuer}`}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    {/* Hover Overlay Visual Feedback */}
                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-2">
                      <span className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-blue-500 text-white flex items-center gap-1.5 shadow-lg shadow-blue-500/30 transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                        <Eye className="w-3.5 h-3.5" />
                        View Certificate
                      </span>
                    </div>

                    {/* Category badge */}
                    <span className="absolute top-2.5 right-2.5 px-2 py-0.5 text-[9px] uppercase font-mono tracking-wider bg-[#070b1e]/80 backdrop-blur border border-white/10 text-blue-400 rounded-md">
                      {cert.category}
                    </span>
                  </div>

                  {/* Header/Meta Row */}
                  <div className="flex items-start justify-between mt-5 gap-3">
                    <h3 className="text-sm md:text-base font-bold text-white tracking-wide leading-snug line-clamp-2 group-hover:text-blue-400 transition-colors duration-300">
                      {cert.title}
                    </h3>
                    {getProviderLogo(cert.provider)}
                  </div>

                  {/* Provider Info */}
                  <div className="flex items-center gap-1.5 text-xs text-gray-400 mt-1 font-medium">
                    <span>{cert.issuer}</span>
                    <span className="w-1 h-1 rounded-full bg-gray-600" />
                    <span>{cert.credential}</span>
                  </div>

                  {/* Completion Date */}
                  <div className="flex items-center gap-1.5 text-[10px] text-gray-500 font-mono mt-2">
                    <Calendar className="w-3 h-3 text-gray-600" />
                    <span>{cert.date}</span>
                    <span className="w-1 h-1 rounded-full bg-gray-700" />
                    <span>ID: {cert.credentialId}</span>
                  </div>

                  {/* Skills badges */}
                  <div className="flex flex-wrap gap-1 mt-4">
                    {cert.skills.map((skill) => (
                      <span 
                        key={skill}
                        className="px-2 py-0.5 text-[9px] font-mono tracking-wide rounded bg-white/3 border border-white/5 text-gray-400 group-hover:border-blue-500/10 group-hover:text-gray-300 transition-all"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Actions Row */}
                <div className="mt-6 pt-4 border-t border-white/5 flex gap-2 w-full">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedCert(cert);
                      setZoomLevel(1);
                    }}
                    className="flex-1 py-2 text-[11px] font-semibold rounded-lg bg-white/5 border border-white/5 text-white hover:bg-blue-500/10 hover:border-blue-500/20 hover:text-blue-400 transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Preview</span>
                  </button>

                  <a
                    href={cert.downloadUrl}
                    download
                    onClick={(e) => e.stopPropagation()}
                    className="px-3.5 py-2 text-[11px] font-semibold rounded-lg bg-white/5 border border-white/5 text-gray-300 hover:bg-white/10 hover:text-white transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer"
                    aria-label={`Download ${cert.title} certificate`}
                  >
                    <Download className="w-3.5 h-3.5" />
                  </a>

                  {cert.verifyUrl && (
                    <a
                      href={cert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="px-3.5 py-2 text-[11px] font-semibold rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 hover:bg-blue-500 hover:text-white transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer"
                      title="Verify Credential Online"
                      aria-label={`Verify ${cert.title} online`}
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Technologies Learned Section */}
        <div className="mt-24 pt-16 border-t border-white/5">
          <div className="flex flex-col items-center justify-center text-center max-w-xl mx-auto mb-10">
            <div className="flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider text-blue-500 font-bold mb-2">
              <Sparkles className="w-3 h-3" />
              <span>Core Knowledge Map</span>
            </div>
            <h3 className="text-xl font-bold text-white tracking-tight">
              Technologies Mastered
            </h3>
            <p className="text-xs text-gray-500 mt-2 font-light leading-relaxed">
              Synthesized and proven expertise spanning across core frameworks, design principles, database querying, data structures, and architectural patterns.
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2 max-w-3xl mx-auto">
            {skillsList.map((skill) => (
              <span
                key={skill}
                className="px-3 py-1.5 text-xs font-mono font-medium rounded-xl bg-white/[0.02] border border-white/5 text-gray-300 hover:border-blue-500/30 hover:text-blue-400 transition-all duration-300 cursor-default hover:shadow-[0_0_15px_rgba(59,130,246,0.05)]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

      </div>

      {/* Lightbox / Interactive Detail Modal */}
      <AnimatePresence>
        {selectedCert && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 select-none">
            {/* Backdrop Blur overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedCert(null)}
              className="absolute inset-0 bg-black/85 backdrop-blur-sm cursor-zoom-out"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="bg-[#060918]/95 border border-white/10 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col shadow-2xl relative z-10"
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-title"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-black/20 shrink-0">
                <div className="text-left">
                  <h4 id="modal-title" className="text-sm md:text-base font-bold text-white leading-tight">
                    {selectedCert.title}
                  </h4>
                  <p className="text-xs text-gray-500 mt-0.5">
                    {selectedCert.issuer} • {selectedCert.date}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedCert(null)}
                  className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:bg-white/10 flex items-center justify-center transition-all cursor-pointer"
                  aria-label="Close modal"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Preview Area */}
              <div className="flex-1 overflow-auto bg-black/40 flex items-center justify-center p-4 relative min-h-[300px]">
                <div className="relative overflow-hidden w-full h-full flex items-center justify-center">
                  <motion.img
                    src={selectedCert.image}
                    alt={`${selectedCert.title} Certificate Full Preview`}
                    style={{
                      transform: `scale(${zoomLevel})`,
                      transformOrigin: 'center center',
                    }}
                    transition={{ type: 'tween', duration: 0.2 }}
                    className="max-w-full max-h-[60vh] md:max-h-[65vh] object-contain rounded-lg shadow-lg select-none pointer-events-none"
                  />
                </div>
              </div>

              {/* Modal Control Toolbar */}
              <div className="px-6 py-4 border-t border-white/10 bg-black/30 shrink-0 flex flex-wrap items-center justify-between gap-3">
                {/* Left: Zoom Controls */}
                <div className="flex items-center gap-1.5 bg-white/5 rounded-lg p-1 border border-white/5">
                  <button
                    onClick={() => setZoomLevel(z => Math.max(z - 0.5, 1))}
                    disabled={zoomLevel <= 1}
                    className="w-8 h-8 rounded-md hover:bg-white/5 text-gray-400 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent flex items-center justify-center transition-colors cursor-pointer"
                    title="Zoom Out (-)"
                  >
                    <ZoomOut className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-mono px-2 text-gray-300 select-none min-w-[40px] text-center">
                    {zoomLevel.toFixed(1)}x
                  </span>
                  <button
                    onClick={() => setZoomLevel(z => Math.min(z + 0.5, 3))}
                    disabled={zoomLevel >= 3}
                    className="w-8 h-8 rounded-md hover:bg-white/5 text-gray-400 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent flex items-center justify-center transition-colors cursor-pointer"
                    title="Zoom In (+)"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setZoomLevel(1)}
                    disabled={zoomLevel === 1}
                    className="w-8 h-8 rounded-md hover:bg-white/5 text-gray-400 hover:text-white disabled:opacity-30 disabled:hover:bg-transparent flex items-center justify-center transition-colors cursor-pointer"
                    title="Reset Zoom (0)"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Right: Actions */}
                <div className="flex items-center gap-2">
                  <a
                    href={selectedCert.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-4 py-2 text-xs font-semibold rounded-lg bg-white/5 border border-white/5 text-gray-300 hover:bg-white/10 hover:text-white transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Open in New Tab</span>
                  </a>

                  <a
                    href={selectedCert.downloadUrl}
                    download
                    className="px-4 py-2 text-xs font-semibold rounded-lg bg-blue-500 hover:bg-blue-600 text-white transition-all flex items-center gap-1.5 shadow-lg shadow-blue-500/20 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download</span>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
