import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Monitor, ShieldCheck, Bot, Database, Server, RefreshCw } from 'lucide-react';

const ARCHITECTURE_NODES = [
  {
    id: 'client',
    title: 'Presentation Layer',
    icon: Monitor,
    techs: ['React.js', 'Tailwind CSS', 'Framer Motion'],
    description: 'Renders the responsive dashboard and tracks user location. Passes JWT bearer tokens to REST headers.',
    details: 'Leverages React hooks to subscribe to SSE (Server-Sent Events) or REST streams from backend matching services, enabling visual real-time logs.'
  },
  {
    id: 'gateway',
    title: 'Gateway & Security',
    icon: ShieldCheck,
    techs: ['Spring Security', 'JWT Auth', 'Spring Boot REST'],
    description: 'Validates roles (Supplier vs. NGO) and handles API routing and authorization filters.',
    details: 'Uses stateless JWT tokens to authenticate role-based endpoints, guarding AI triggers and SQL queries from unauthorized access.'
  },
  {
    id: 'ai',
    title: 'AI Logic Engine',
    icon: Bot,
    techs: ['Spring AI Client', 'LLM Advisors', 'Embeddings API'],
    description: 'Queries language models using system parameters to match surplus items to nearby NGO profiles.',
    details: 'Injects ChatClient with system rules. Embeddings are created for listings and evaluated against vector indices for capacity optimization.'
  },
  {
    id: 'storage',
    title: 'Data & GIS Infrastructure',
    icon: Database,
    techs: ['MySQL Spatial', 'PostgreSQL GIS', 'MongoDB'],
    description: 'Stores listing metadata, NGO capacities, and processes distance calculation algorithms.',
    details: 'Leverages MySQL Spatial functions (ST_Distance_Sphere) to calculate route matrices between food suppliers and active non-profit hubs.'
  }
];

export default function TechStack() {
  const [activeNode, setActiveNode] = useState(ARCHITECTURE_NODES[0]);

  return (
    <section id="tech-stack" className="relative py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-[120px] pointer-events-none" />

      {/* Section Title */}
      <div className="text-left mb-16">
        <h2 className="text-xs font-mono text-purple-400 uppercase tracking-widest mb-3 flex items-center gap-2">
          <span>//</span> 04. Full-Stack AI Architecture
        </h2>
        <h3 className="text-3xl sm:text-4xl font-bold text-white">
          System Dataflow Integration
        </h3>
        <p className="text-gray-400 text-sm mt-3 max-w-2xl leading-relaxed">
          Hover over each system layer below to see how components communicate across the transaction stack.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        
        {/* Left Side: Interconnected Flow Columns (7 cols) */}
        <div className="lg:col-span-7 space-y-4">
          {ARCHITECTURE_NODES.map((node, index) => {
            const Icon = node.icon;
            const isActive = activeNode.id === node.id;
            return (
              <div
                key={node.id}
                onMouseEnter={() => setActiveNode(node)}
                className={`relative p-5 rounded-xl transition-all duration-300 cursor-pointer border flex items-center gap-5 select-none ${
                  isActive 
                    ? 'bg-purple-950/20 border-purple-500/50 shadow-[0_0_15px_rgba(168,85,247,0.15)]' 
                    : 'bg-white/[0.01] border-white/5 hover:border-white/10'
                }`}
              >
                {/* Visual Connection line indicator */}
                {index < ARCHITECTURE_NODES.length - 1 && (
                  <div className={`absolute left-9 top-14 w-[1px] h-10 border-l border-dashed transition duration-300 ${
                    isActive ? 'border-purple-500/50' : 'border-white/10'
                  }`} />
                )}

                {/* Node Icon */}
                <div className={`p-3 rounded-lg border transition ${
                  isActive ? 'bg-purple-500/20 border-purple-500/30 text-purple-300' : 'bg-white/5 border-white/10 text-gray-400'
                }`}>
                  <Icon className="w-5 h-5" />
                </div>

                {/* Info summary */}
                <div className="text-left flex-1">
                  <h4 className="text-sm font-bold text-white font-mono">{node.title}</h4>
                  <div className="flex flex-wrap gap-1.5 mt-1.5">
                    {node.techs.map((t, idx) => (
                      <span key={idx} className="text-[10px] text-gray-500 font-mono">
                        {t} {idx < node.techs.length - 1 ? '•' : ''}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Status Indicator */}
                <div className="flex items-center gap-1.5 text-[10px] text-gray-500 font-mono">
                  {isActive ? (
                    <RefreshCw className="w-3.5 h-3.5 text-purple-400 animate-spin" />
                  ) : (
                    <div className="w-1.5 h-1.5 rounded-full bg-white/20" />
                  )}
                  {isActive ? 'ACTIVE' : 'IDLE'}
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Side: Architectural specifications Card (5 cols) */}
        <div className="lg:col-span-5 relative h-[360px] lg:h-auto">
          {/* Ambient Card light */}
          <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/10 to-indigo-500/10 rounded-2xl blur-md pointer-events-none" />
          
          <AnimatePresence mode="wait">
            <motion.div
              key={activeNode.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.25 }}
              className="relative h-full rounded-2xl border border-white/10 bg-[#09090b]/95 p-8 text-left flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] font-mono text-purple-400 uppercase tracking-widest block mb-1">
                  INTEGRATION SPEC
                </span>
                <h4 className="text-xl font-bold text-white mb-4">{activeNode.title}</h4>
                
                <p className="text-sm text-gray-300 leading-relaxed mb-6">
                  {activeNode.description}
                </p>

                <div className="p-4 rounded-xl bg-white/[0.02] border border-white/5 text-xs text-gray-400 leading-relaxed font-mono">
                  <span className="text-purple-300 block mb-1.5 font-bold">// Implementation Detail</span>
                  {activeNode.details}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-gray-500 font-mono">
                <span>PROTOCOL: REST / JSON</span>
                <span>STATUS: SECURED</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>

    </section>
  );
}
