import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Navigation, Cpu, Sparkles, Send, CheckCircle2 } from 'lucide-react';

const STATS = [
  { label: 'Latency matching', value: '< 250ms' },
  { label: 'Food Saved (Mock)', value: '1,240 kg' },
  { label: 'Active NGOs (Mock)', value: '18 Connected' },
  { label: 'Authentication', value: 'JWT / HTTPS' }
];

const MATCH_SCENARIOS = [
  {
    food: '30kg Fresh Bread',
    from: 'Ahilyanagar Bakers',
    steps: [
      'Authenticating supplier token via Spring Security JWT...',
      'Spring AI matching listings against NGO capacities...',
      'Matching to "Nourish India" (Capacity: 150kg, Location: 1.2km away).',
      'PostgreSQL GIS calculating delivery path...',
      'Notification dispatched to NGO dashboard successfully!'
    ]
  },
  {
    food: '15kg Organic Veggies',
    from: 'Greenways Farm Shop',
    steps: [
      'Supplier authenticated successfully.',
      'Spring AI identifying perishable list rules...',
      'Matching to "Hope Orphanage" (Capacity: 50kg, Location: 3.4km away).',
      'Route optimized via Dijkstra algorithms.',
      'Notification dispatched to NGO agent successfully!'
    ]
  }
];

export default function FeaturedProject() {
  const [selectedScenario, setSelectedScenario] = useState(MATCH_SCENARIOS[0]);
  const [currentStep, setCurrentStep] = useState(-1);
  const [isRunning, setIsRunning] = useState(false);

  const startSimulation = (scenario) => {
    setSelectedScenario(scenario);
    setCurrentStep(0);
    setIsRunning(true);
    
    let step = 0;
    const interval = setInterval(() => {
      step += 1;
      if (step < scenario.steps.length) {
        setCurrentStep(step);
      } else {
        clearInterval(interval);
        setIsRunning(false);
      }
    }, 1500);
  };

  return (
    <section id="featured-project" className="relative py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto overflow-hidden">
      
      {/* Background spotlights */}
      <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-indigo-600/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[300px] h-[300px] bg-purple-600/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Section Title */}
      <div className="text-left mb-16">
        <h2 className="text-xs font-mono text-purple-400 uppercase tracking-widest mb-3 flex items-center gap-2">
          <span>//</span> 03. Featured Project
        </h2>
        <h3 className="text-3xl sm:text-4xl font-bold text-white">
          Surplus Food Marketplace & Donation Tracker
        </h3>
        <p className="text-gray-400 text-sm mt-3 max-w-2xl leading-relaxed">
          An AI-powered logistics framework matching real-time food surplus from commercial suppliers to non-profit distribution hubs.
        </p>
      </div>

      {/* Laptop and Floating Mobile Mockups */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
        
        {/* Laptop Web Dashboard Mockup (7 cols) */}
        <div className="lg:col-span-8 relative">
          {/* Ambient Glow */}
          <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/10 to-indigo-500/10 rounded-2xl blur-lg pointer-events-none" />
          
          <div className="relative rounded-xl border border-white/10 bg-[#09090b]/90 backdrop-blur-md shadow-2xl overflow-hidden aspect-[16/10]">
            {/* Window header */}
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/10 bg-white/5">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
                <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
                <div className="w-2.5 h-2.5 rounded-full bg-white/10" />
              </div>
              <div className="text-[10px] font-mono text-gray-500">https://surplus-marketplace.app/dashboard</div>
              <div className="w-10" />
            </div>

            {/* Dashboard Mock Content */}
            <div className="p-4 sm:p-6 h-full flex flex-col justify-between text-left font-mono">
              <div className="space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-white/5">
                  <div>
                    <h4 className="text-xs text-gray-500">SYSTEM STACK</h4>
                    <p className="text-sm font-bold text-white">Java 21 + Spring Boot</p>
                  </div>
                  <span className="px-2.5 py-1 rounded bg-green-500/10 border border-green-500/20 text-[10px] text-green-400 font-bold flex items-center gap-1 animate-pulse">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-400" />
                    LIVE ENGINE
                  </span>
                </div>

                {/* Simulated Table */}
                <div className="space-y-2">
                  <div className="text-[10px] text-gray-500 grid grid-cols-4 pb-1">
                    <span>LISTING</span>
                    <span>SUPPLIER</span>
                    <span>DISTANCE</span>
                    <span>STATUS</span>
                  </div>
                  
                  <div className="text-[11px] text-gray-300 grid grid-cols-4 py-2 border-b border-white/5">
                    <span className="font-semibold text-purple-300">30kg Fresh Bread</span>
                    <span>Ahilyanagar Bakers</span>
                    <span>1.2 km</span>
                    <span className="text-green-400">Matched</span>
                  </div>
                  
                  <div className="text-[11px] text-gray-300 grid grid-cols-4 py-2 border-b border-white/5">
                    <span className="font-semibold text-purple-300">15kg Veggies</span>
                    <span>Greenways Farm</span>
                    <span>3.4 km</span>
                    <span className="text-green-400">Matched</span>
                  </div>

                  <div className="text-[11px] text-gray-400 grid grid-cols-4 py-2 opacity-55">
                    <span>10L Milk</span>
                    <span>Dairyland</span>
                    <span>2.1 km</span>
                    <span>Searching...</span>
                  </div>
                </div>
              </div>

              {/* Botton mock widgets */}
              <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-white/5 text-left">
                <div className="p-2.5 rounded bg-white/5 border border-white/5">
                  <span className="text-[9px] text-gray-500 block">SPRING AI LINK</span>
                  <span className="text-xs text-white font-bold">Connected</span>
                </div>
                <div className="p-2.5 rounded bg-white/5 border border-white/5">
                  <span className="text-[9px] text-gray-500 block">GIS GEO ENGINE</span>
                  <span className="text-xs text-white font-bold">MySQL Spatial</span>
                </div>
                <div className="p-2.5 rounded bg-white/5 border border-white/5">
                  <span className="text-[9px] text-gray-500 block">SECURITY LAYER</span>
                  <span className="text-xs text-indigo-300 font-bold">JWT Signed</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Mobile Companion Mockup (4 cols) */}
        <div className="lg:col-span-4 relative flex justify-center">
          {/* Ambient Glow */}
          <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/10 to-purple-500/10 rounded-3xl blur-md pointer-events-none" />
          
          <div className="relative w-[230px] aspect-[9/18] rounded-3xl border border-white/15 bg-[#0e0e11]/95 shadow-2xl p-3 flex flex-col justify-between overflow-hidden">
            {/* Speaker & camera slot */}
            <div className="w-16 h-3 bg-black rounded-full mx-auto mb-2" />
            
            {/* Screen Content */}
            <div className="flex-1 rounded-2xl border border-white/5 bg-black/40 p-3 font-mono text-[10px] text-left flex flex-col justify-between">
              
              {/* Top status */}
              <div className="flex justify-between items-center text-gray-500 pb-1.5 border-b border-white/5">
                <span>NGO AGENT APP</span>
                <span>LTE</span>
              </div>

              {/* Push notifications */}
              <div className="space-y-2.5 my-3">
                <div className="p-2 rounded bg-purple-500/10 border border-purple-500/20 text-purple-200">
                  <div className="font-bold text-white text-[9px] flex justify-between">
                    <span>NEW MATCH DETECTED</span>
                    <span className="text-[8px] opacity-75">Now</span>
                  </div>
                  <p className="mt-0.5 leading-snug">30kg fresh bread assigned. View route.</p>
                </div>

                <div className="p-2 rounded bg-white/5 border border-white/5 text-gray-400">
                  <div className="font-bold text-gray-300 text-[9px]">COMPLETED DELIVERY</div>
                  <p className="mt-0.5 leading-snug">Greenways Farm delivery confirmed.</p>
                </div>
              </div>

              {/* Dispatch Action */}
              <div className="p-2 rounded-xl bg-white text-black text-center font-bold font-sans text-[11px] cursor-pointer hover:bg-gray-100 transition">
                CONFIRM PICKUP
              </div>

            </div>
          </div>
        </div>

      </div>

      {/* Tech Stack Chips & Stats */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-16 items-start">
        
        {/* Chips (7 cols) */}
        <div className="md:col-span-7 text-left">
          <span className="text-xs font-mono text-gray-500 uppercase tracking-widest block mb-4">SYSTEM TECHNOLOGIES</span>
          <div className="flex flex-wrap gap-2.5">
            {['Java 21', 'Spring Boot 3.x', 'Spring AI', 'React.js', 'MySQL Spatial', 'PostgreSQL GIS', 'Spring Security JWT', 'Cloudinary API', 'RESTful API'].map((t, idx) => (
              <span 
                key={idx} 
                className="px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 hover:border-white/20 text-xs text-gray-300 font-mono transition duration-300"
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        {/* Stats (5 cols) */}
        <div className="md:col-span-5 grid grid-cols-2 gap-4">
          {STATS.map((s, idx) => (
            <div key={idx} className="p-4 rounded-xl bg-white/[0.01] border border-white/5 text-left font-mono">
              <span className="text-[10px] text-gray-500 uppercase block mb-1">{s.label}</span>
              <span className="text-sm sm:text-base font-bold text-white">{s.value}</span>
            </div>
          ))}
        </div>

      </div>

      {/* Interactive Simulation Dashboard Widget */}
      <div className="rounded-xl border border-white/10 bg-[#070709] p-6 text-left">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-white/10 mb-6">
          <div>
            <h4 className="text-base font-bold text-white flex items-center gap-2">
              <Cpu className="w-5 h-5 text-purple-400" />
              Real-time Matching Simulator
            </h4>
            <p className="text-xs text-gray-500 mt-1">Select a surplus listing item below to trigger the Java Spring AI allocation pipeline.</p>
          </div>

          {/* Trigger buttons */}
          <div className="flex gap-2">
            {MATCH_SCENARIOS.map((sc, idx) => (
              <button
                key={idx}
                disabled={isRunning}
                onClick={() => startSimulation(sc)}
                className={`px-3 py-1.5 rounded text-xs font-mono font-medium transition ${
                  selectedScenario.food === sc.food
                    ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                    : 'bg-white/5 text-gray-400 border border-white/5 hover:bg-white/10 hover:text-white'
                } disabled:opacity-50`}
              >
                {sc.food}
              </button>
            ))}
          </div>
        </div>

        {/* Output console */}
        <div className="rounded-lg bg-black/60 p-4 border border-white/5 font-mono text-xs text-gray-300 min-h-[160px] flex flex-col justify-between">
          <div className="space-y-2">
            {currentStep >= 0 ? (
              selectedScenario.steps.slice(0, currentStep + 1).map((s, i) => (
                <div key={i} className="flex gap-2.5 items-start">
                  {i === selectedScenario.steps.length - 1 ? (
                    <CheckCircle2 className="w-4 h-4 text-green-400 shrink-0 mt-0.5 animate-bounce" />
                  ) : (
                    <span className="text-purple-400 font-bold shrink-0 mt-0.5 animate-pulse">→</span>
                  )}
                  <span className={i === selectedScenario.steps.length - 1 ? "text-green-300 font-semibold" : "text-gray-300"}>
                    {s}
                  </span>
                </div>
              ))
            ) : (
              <div className="text-gray-500 italic flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-400 animate-spin" />
                Select a listing scenario above and click run.
              </div>
            )}
          </div>

          {currentStep === -1 && (
            <button
              onClick={() => startSimulation(selectedScenario)}
              className="mt-6 self-start px-4 py-2 rounded bg-white text-black font-bold text-xs flex items-center gap-1.5 transition active:scale-95"
            >
              <Send className="w-3.5 h-3.5" />
              RUN SIMULATOR
            </button>
          )}
        </div>
      </div>

    </section>
  );
}
