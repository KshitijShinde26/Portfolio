import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ExternalLink, MessageSquareCode } from 'lucide-react';

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export default function FeaturedProject() {
  const [activeTab, setActiveTab] = useState<'details' | 'architecture' | 'apiflow'>('details');
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  const techStack = [
    'Java 21',
    'Spring Boot 3.3',
    'Spring AI',
    'Spring Security',
    'Spring Data JPA',
    'PostgreSQL',
    'React',
    'Tailwind CSS',
    'WebSockets',
  ];


  const metrics = [
    { label: 'Surplus Food Saved', value: '1,250+ kg' },
    { label: 'API Processing Latency', value: '12ms' },
    { label: 'AI Match Recommendation', value: '98.7%' },
    { label: 'Registered NGOs & Donors', value: '45+' },
  ];

  const nodeDescriptions: Record<string, string> = {
    client: 'React Client: Provides donor dashboards, shelter maps, and interactive lists using Tailwind styling.',
    gateway: 'Spring Security Gateway: Standard JWT filters that secure endpoints and manage user roles (Donor, Shelter, Admin).',
    backend: 'Spring Boot Service: Main business log layer managing food listing states, WebSockets, and database persistence.',
    ai: 'Spring AI Engine: Integrates with LLMs to automatically parse listing descriptions, predict shelf-life, and rank shelters.',
    db: 'PostgreSQL & Hibernate: Handles high-integrity storage for listings, user profiles, claims, and spatial indices.',
  };

  return (
    <section id="project" className="py-24 relative select-none">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Title */}
        <div className="flex flex-col items-start text-left mb-12">
          <div className="flex items-center gap-2 mb-2 text-blue-500 font-bold uppercase tracking-wider text-xs">
            <Sparkles className="w-4 h-4" />
            <span>Flagship Project</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            Surplus Food Marketplace
          </h2>
          <p className="text-gray-400 font-light mt-2 max-w-2xl text-left text-sm md:text-base">
            Real-time surplus food sharing platform connecting restaurants and grocers directly with local shelters to prevent waste.
          </p>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-white/10 mb-8 max-w-sm">
          {(['details', 'architecture', 'apiflow'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 pb-3 text-xs font-semibold uppercase tracking-wider transition-all border-b-2 capitalize text-center ${
                activeTab === tab
                  ? 'border-blue-500 text-blue-400'
                  : 'border-transparent text-gray-500 hover:text-gray-300'
              }`}
            >
              {tab === 'apiflow' ? 'API Flow' : tab}
            </button>
          ))}
        </div>

        {/* Tab Content Panels */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start min-h-[420px]">
          
          {/* Left / Info Side */}
          <div className="lg:col-span-6 flex flex-col gap-6 text-left">
            <AnimatePresence mode="wait">
              {activeTab === 'details' && (
                <motion.div
                  key="details"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-6"
                >
                  {/* Problem & Solution */}
                  <div className="space-y-4">
                    <div>
                      <h4 className="text-xs uppercase font-bold text-red-400 tracking-wider mb-1">The Problem</h4>
                      <p className="text-xs md:text-sm text-gray-400 font-light leading-relaxed">
                        Edible surplus food from corporate events and restaurants is thrown away because there is no direct channel to notify nearby shelters before the food spoils.
                      </p>
                    </div>
                    <div>
                      <h4 className="text-xs uppercase font-bold text-green-400 tracking-wider mb-1">The Solution</h4>
                      <p className="text-xs md:text-sm text-gray-400 font-light leading-relaxed">
                        An automated marketplace that matches donor listings with local shelters in real-time, optimizing routes and scheduling pickup slots before items degrade.
                      </p>
                    </div>
                  </div>

                  {/* AI Integration Highlight */}
                  <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/10">
                    <h4 className="text-xs uppercase font-bold text-blue-400 tracking-wider mb-2 flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      Key AI Integrations
                    </h4>
                    <p className="text-xs md:text-sm text-gray-300 font-light leading-relaxed">
                      Leverages **Spring AI** to extract food items, estimate shelf-life based on humidity/temp parameters, and perform semantic classification of listings to match dietary specifications.
                    </p>
                  </div>
                </motion.div>
              )}

              {activeTab === 'architecture' && (
                <motion.div
                  key="architecture"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-4"
                >
                  <h4 className="text-xs uppercase font-bold text-blue-400 tracking-wider">System Architecture</h4>
                  <p className="text-xs md:text-sm text-gray-400 font-light leading-relaxed">
                    Designed as a robust three-tier application. When you hover over the nodes in the SVG diagram on the right, you will see a detailed description of the respective component.
                  </p>
                  <div className="p-4 rounded-xl bg-white/3 border border-white/5 min-h-[100px] flex items-center justify-center">
                    <p className="text-xs md:text-sm text-gray-300 italic">
                      {hoveredNode ? nodeDescriptions[hoveredNode] : 'Hover over any system component to view detail.'}
                    </p>
                  </div>
                </motion.div>
              )}

              {activeTab === 'apiflow' && (
                <motion.div
                  key="apiflow"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="space-y-4"
                >
                  <h4 className="text-xs uppercase font-bold text-purple-400 tracking-wider">API & WebSocket Workflow</h4>
                  <ol className="list-decimal list-inside space-y-2 text-xs md:text-sm text-gray-400 leading-relaxed font-light">
                    <li>
                      <strong className="text-white font-medium">Donor Listing:</strong> React client sends POST to `/api/listings` authenticated via JWT.
                    </li>
                    <li>
                      <strong className="text-white font-medium">AI Analysis:</strong> Spring AI service processes details to categorize tags and predict food shelf life.
                    </li>
                    <li>
                      <strong className="text-white font-medium">WebSocket Alert:</strong> System fires WebSocket alerts to shelters matching location constraints within 5km.
                    </li>
                    <li>
                      <strong className="text-white font-medium">Claim Lock:</strong> Shelter locks pickup slot; Spring Boot handles concurrency with DB locking.
                    </li>
                  </ol>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Links and Stack */}
            <div className="pt-6 border-t border-white/5 space-y-4">
              <div className="flex flex-wrap gap-1.5">
                {techStack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2.5 py-1 text-[10px] uppercase font-mono tracking-wider rounded bg-white/5 border border-white/10 text-gray-400"
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="flex gap-4">
                <a
                  href="https://github.com/KshitijShinde26"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs font-semibold text-gray-300 hover:text-white transition-colors bg-white/5 border border-white/10 hover:border-white/20 px-4 py-2 rounded-lg"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>GitHub Repository</span>
                </a>
                <a
                  href="https://github.com/KshitijShinde26"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-xs font-semibold text-blue-400 hover:text-blue-300 transition-colors bg-blue-500/10 border border-blue-500/25 hover:border-blue-500/40 px-4 py-2 rounded-lg"
                >
                  <ExternalLink className="w-4 h-4" />
                  <span>Live Sandbox Demo</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right / Visual Diagram Side */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            
            {/* SVG Interactive Architecture / Graphics */}
            <div className="glass-panel p-6 border border-white/5 aspect-video w-full flex items-center justify-center bg-black/40 relative overflow-hidden group">
              <div className="absolute top-2 right-3 text-[9px] font-mono text-gray-600">interactive diagram</div>
              
              {activeTab === 'architecture' ? (
                /* Architecture SVG Diagram */
                <svg viewBox="0 0 400 240" className="w-full h-full text-white">
                  {/* React Client Node */}
                  <g
                    className="cursor-pointer group/node"
                    onMouseEnter={() => setHoveredNode('client')}
                    onMouseLeave={() => setHoveredNode(null)}
                  >
                    <rect x="20" y="90" width="70" height="50" rx="6" fill="#0c1020" stroke={hoveredNode === 'client' ? '#3b82f6' : 'rgba(255,255,255,0.1)'} strokeWidth="1.5" />
                    <text x="55" y="120" textAnchor="middle" fill="#3b82f6" fontSize="10" fontWeight="bold">React Client</text>
                  </g>

                  {/* Flow line Client -> Security */}
                  <path d="M 90 115 L 125 115" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" markerEnd="url(#arrow)" />

                  {/* Security/Gateway Node */}
                  <g
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredNode('gateway')}
                    onMouseLeave={() => setHoveredNode(null)}
                  >
                    <rect x="125" y="90" width="60" height="50" rx="6" fill="#120c22" stroke={hoveredNode === 'gateway' ? '#a855f7' : 'rgba(255,255,255,0.1)'} strokeWidth="1.5" />
                    <text x="155" y="115" textAnchor="middle" fill="#a855f7" fontSize="9" fontWeight="bold">JWT Security</text>
                    <text x="155" y="127" textAnchor="middle" fill="#8b5cf6" fontSize="8">Gateway</text>
                  </g>

                  {/* Flow line Security -> Spring Boot */}
                  <path d="M 185 115 L 220 115" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" markerEnd="url(#arrow)" />

                  {/* Spring Boot Server Node */}
                  <g
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredNode('backend')}
                    onMouseLeave={() => setHoveredNode(null)}
                  >
                    <rect x="220" y="90" width="70" height="50" rx="6" fill="#0d1f14" stroke={hoveredNode === 'backend' ? '#22c55e' : 'rgba(255,255,255,0.1)'} strokeWidth="1.5" />
                    <text x="255" y="115" textAnchor="middle" fill="#22c55e" fontSize="9" fontWeight="bold">Spring Boot</text>
                    <text x="255" y="127" textAnchor="middle" fill="#22c55e" fontSize="8">Core Server</text>
                  </g>

                  {/* Flow line Spring Boot -> AI */}
                  <path d="M 255 90 L 255 50" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" markerEnd="url(#arrow)" />

                  {/* Spring AI Node (top) */}
                  <g
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredNode('ai')}
                    onMouseLeave={() => setHoveredNode(null)}
                  >
                    <rect x="220" y="10" width="70" height="40" rx="6" fill="#1e1b4b" stroke={hoveredNode === 'ai' ? '#38bdf8' : 'rgba(255,255,255,0.1)'} strokeWidth="1.5" />
                    <text x="255" y="34" textAnchor="middle" fill="#38bdf8" fontSize="9" fontWeight="bold">Spring AI</text>
                  </g>

                  {/* Flow line Spring Boot -> DB */}
                  <path d="M 290 115 L 320 115" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" markerEnd="url(#arrow)" />

                  {/* Database Node (right) */}
                  <g
                    className="cursor-pointer"
                    onMouseEnter={() => setHoveredNode('db')}
                    onMouseLeave={() => setHoveredNode(null)}
                  >
                    <rect x="320" y="90" width="60" height="50" rx="6" fill="#1c1917" stroke={hoveredNode === 'db' ? '#e7e5e4' : 'rgba(255,255,255,0.1)'} strokeWidth="1.5" />
                    <text x="350" y="115" textAnchor="middle" fill="#e7e5e4" fontSize="9" fontWeight="bold">PostgreSQL</text>
                    <text x="350" y="127" textAnchor="middle" fill="#a8a29e" fontSize="8">Hibernate</text>
                  </g>

                  {/* Markers */}
                  <defs>
                    <marker id="arrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                      <path d="M 0 2 L 8 5 L 0 8 z" fill="rgba(255,255,255,0.3)" />
                    </marker>
                  </defs>
                </svg>
              ) : (
                /* Simple aesthetic illustration showing Java Spring Boot app console */
                <div className="w-full h-full flex flex-col justify-between font-mono text-xs text-left text-gray-500">
                  <div className="flex items-center gap-1.5 border-b border-white/5 pb-2 text-[10px] uppercase tracking-wider text-gray-600">
                    <MessageSquareCode className="w-3.5 h-3.5 text-blue-500" />
                    <span>Real-time Console logs</span>
                  </div>
                  <div className="flex-1 space-y-1 py-4 overflow-y-auto max-h-[110px] text-[10px] md:text-xs">
                    <p className="text-gray-600">2026-07-31 19:50:12.443 INFO - DispatcherServlet: Initialized successfully.</p>
                    <p className="text-green-500">2026-07-31 19:50:12.871 DEBUG - SpringAIClient: Generating completion for listing "Fresh bakery bread".</p>
                    <p className="text-blue-500">2026-07-31 19:50:13.102 INFO - WebSocketDispatcher: Broadcasted listing ID #491 to 14 client connections.</p>
                    <p className="text-yellow-500">2026-07-31 19:50:14.056 WARN - ShelterClaimLock: Concurrency locks claimed on Listing #491. Resolving lock...</p>
                  </div>
                  <div className="border-t border-white/5 pt-2 flex items-center justify-between text-[9px] text-gray-600">
                    <span>Active connections: 45</span>
                    <span>Database pool: HikariCP [10/10]</span>
                  </div>
                </div>
              )}
            </div>

            {/* Metrics Row */}
            <div className="grid grid-cols-2 gap-4">
              {metrics.map((metric, idx) => (
                <div
                  key={idx}
                  className="glass-panel p-4 text-left border border-white/5 hover:border-blue-500/10 hover:shadow-lg transition-all"
                >
                  <p className="text-xl md:text-2xl font-bold text-white tracking-tight">{metric.value}</p>
                  <p className="text-[10px] md:text-xs text-gray-500 uppercase font-semibold mt-1 truncate">{metric.label}</p>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
