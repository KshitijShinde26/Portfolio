import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Sparkles, Terminal, Cpu, Code, Database, Play } from 'lucide-react';

const AI_PROMPTS = [
  {
    id: 'food',
    title: 'Surplus Food Marketplace Integration',
    prompt: 'AI, analyze surplus food listings and route to nearest NGO.',
    response: `Connecting to Spring AI Client...
[INFO] Scanning marketplace database for surplus listings...
[INFO] Querying NGO locations via PostgreSQL GIS...
[SUCCESS] Route optimized!
{
  "listings": "25kg bread from Ahilyanagar Bakers",
  "assigned_ngo": "Nourish India Foundation",
  "distance": "1.8 km",
  "eta": "12 mins",
  "impact": "Saved 50 CO2 equivalent emissions"
}`,
  },
  {
    id: 'springai',
    title: 'Spring AI Configuration',
    prompt: 'How is the ChatClient instantiated in Spring Boot?',
    response: `@Configuration
public class AIConfig {
    @Bean
    ChatClient chatClient(ChatClient.Builder builder) {
        return builder
            .defaultSystem("You are an expert food logistics agent...")
            .defaultAdvisors(new QuestionAnswerAdvisor(vectorStore))
            .build();
    }
}`,
  },
  {
    id: 'dsa',
    title: 'Optimal Routing Logic (Java 21)',
    prompt: 'Find shortest delivery route for 5 food collection points.',
    response: `// Implementing Dijkstra's algorithm for route optimization
public List<Node> getOptimalRoute(Graph routeMap, Node startNgo) {
    PriorityQueue<Node> pq = new PriorityQueue<>(Comparator.comparingInt(n -> n.distance));
    startNgo.distance = 0;
    pq.add(startNgo);
    // ...
    // [SUCCESS] Route generated in 0.4ms
    return path;
}`,
  }
];

export default function Hero() {
  const [selectedPrompt, setSelectedPrompt] = useState(AI_PROMPTS[0]);
  const [displayedResponse, setDisplayedResponse] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    setIsTyping(true);
    setDisplayedResponse('');
    let idx = 0;
    const responseText = selectedPrompt.response;
    
    const interval = setInterval(() => {
      if (idx < responseText.length) {
        setDisplayedResponse((prev) => prev + responseText.charAt(idx));
        idx++;
      } else {
        setIsTyping(false);
        clearInterval(interval);
      }
    }, 6); // fast typing speed

    return () => clearInterval(interval);
  }, [selectedPrompt]);

  const handleScrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center px-6 pt-24 pb-16 overflow-hidden md:px-12 lg:px-24">
      {/* Background radial glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Side Text Content */}
        <motion.div 
          className="lg:col-span-7 flex flex-col justify-center text-left"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          {/* Top Pill Accent */}
          <motion.div 
            className="inline-flex items-center gap-2 self-start px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-6"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Sparkles className="w-3.5 h-3.5 text-purple-400 animate-pulse" />
            <span className="text-xs font-medium text-purple-300 tracking-wider uppercase">Open to Internship Roles</span>
          </motion.div>

          {/* Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight text-white leading-[1.1] mb-6">
            KSHITIJ
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-indigo-200 to-blue-400 font-extrabold">
              SHINDE
            </span>
          </h1>

          <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-gray-200 mb-4 flex items-center gap-2">
            <Cpu className="w-5 h-5 text-indigo-400" />
            Aspiring AI & Full Stack Developer
          </h2>

          <p className="text-base sm:text-lg text-gray-400 max-w-xl leading-relaxed mb-8">
            Building scalable, intelligent, AI-powered web applications using{' '}
            <span className="text-white font-medium">Java, Spring Boot, Spring AI</span> and{' '}
            <span className="text-white font-medium">React</span>.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => handleScrollToSection('featured-project')}
              className="interactive relative group overflow-hidden px-6 py-3.5 rounded-xl bg-white text-black font-semibold text-sm transition duration-300 flex items-center gap-2 hover:scale-[1.02] active:scale-95"
            >
              Explore Work
              <ArrowRight className="w-4 h-4 text-black group-hover:translate-x-1 transition-transform" />
            </button>
            
            <button
              onClick={() => handleScrollToSection('contact')}
              className="interactive px-6 py-3.5 rounded-xl bg-white/5 border border-white/10 hover:border-white/20 text-white font-medium text-sm transition duration-300 flex items-center gap-2 hover:bg-white/[0.08] hover:scale-[1.02] active:scale-95"
            >
              Get in Touch
            </button>
          </div>
        </motion.div>

        {/* Right Side Glass Interactive Dashboard Widget */}
        <motion.div 
          className="lg:col-span-5 relative w-full aspect-square max-w-[480px] lg:max-w-none mx-auto"
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3, ease: 'easeOut' }}
        >
          {/* Ambient Glowing border */}
          <div className="absolute inset-0 bg-gradient-to-tr from-purple-500/20 to-blue-500/20 rounded-2xl blur-xl opacity-80 pointer-events-none" />

          {/* Main glass terminal */}
          <div className="relative w-full h-full rounded-2xl bg-[#09090b]/80 border border-white/10 backdrop-blur-xl shadow-2xl flex flex-col overflow-hidden">
            
            {/* Header bar */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/5">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-red-500/80" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <div className="w-3 h-3 rounded-full bg-green-500/80" />
              </div>
              <div className="flex items-center gap-1.5 text-xs text-gray-400 font-mono">
                <Terminal className="w-3.5 h-3.5 text-indigo-400" />
                spring-ai-playground.log
              </div>
              <div className="w-12" /> {/* spacing */}
            </div>

            {/* Selector triggers */}
            <div className="flex border-b border-white/5 bg-black/40 overflow-x-auto scrollbar-none">
              {AI_PROMPTS.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedPrompt(p)}
                  className={`px-4 py-2 text-xs font-medium font-mono whitespace-nowrap transition border-r border-white/5 ${
                    selectedPrompt.id === p.id 
                      ? 'bg-[#09090b]/80 text-purple-300 border-t border-t-purple-500/80' 
                      : 'text-gray-500 hover:bg-white/5 hover:text-gray-300'
                  }`}
                >
                  {p.title}
                </button>
              ))}
            </div>

            {/* Terminal Body */}
            <div className="flex-1 p-4 font-mono text-[11px] sm:text-xs text-left overflow-y-auto space-y-4 select-text">
              
              {/* Input field simulation */}
              <div className="flex gap-2 items-start text-gray-300">
                <span className="text-purple-400 font-bold">$</span>
                <div>
                  <span className="text-gray-500">POST /api/ai/query</span>
                  <p className="text-indigo-200 mt-1 italic">"{selectedPrompt.prompt}"</p>
                </div>
              </div>

              {/* Streaming Output */}
              <div className="border-t border-white/5 pt-3">
                <div className="flex items-center justify-between text-gray-500 mb-2">
                  <span>RESPONSE STREAM:</span>
                  {isTyping && (
                    <span className="flex items-center gap-1 text-[10px] text-purple-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-ping" />
                      Streaming...
                    </span>
                  )}
                </div>
                <pre className="text-gray-300 whitespace-pre-wrap leading-relaxed min-h-[120px]">
                  {displayedResponse}
                  {isTyping && <span className="w-1.5 h-4 bg-white/80 inline-block ml-0.5 animate-pulse" />}
                </pre>
              </div>

            </div>

            {/* Run Button indicator */}
            <div className="p-3 border-t border-white/10 bg-white/5 flex items-center justify-between">
              <span className="text-[10px] text-gray-500 font-mono">STATUS: 200 OK</span>
              <button 
                onClick={() => {
                  // Trigger typing restart
                  const current = selectedPrompt;
                  setSelectedPrompt({ ...current });
                }}
                className="px-3 py-1 rounded bg-purple-500/20 hover:bg-purple-500/35 border border-purple-500/40 text-purple-300 text-[10px] font-mono font-medium flex items-center gap-1.5 transition active:scale-95"
              >
                <Play className="w-2.5 h-2.5 fill-purple-300" />
                RE-RUN
              </button>
            </div>

          </div>

          {/* Floating UI Badges */}
          <div className="absolute -top-4 -right-4 w-12 h-12 rounded-xl bg-[#121214]/90 border border-white/10 shadow-lg flex items-center justify-center animate-bounce duration-3000">
            <Code className="w-5 h-5 text-indigo-400" />
          </div>
          
          <div className="absolute -bottom-4 -left-4 px-3 py-1.5 rounded-lg bg-[#121214]/90 border border-white/10 shadow-lg flex items-center gap-1.5 text-[10px] font-mono text-gray-300">
            <Database className="w-3.5 h-3.5 text-blue-400" />
            MySQL GIS Active
          </div>
        </motion.div>

      </div>
    </section>
  );
}
