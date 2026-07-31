import { motion } from 'framer-motion';
import { Terminal, Compass, Sparkles } from 'lucide-react';

export default function About() {
  const cardData = [
    {
      icon: Terminal,
      title: 'Why Java?',
      desc: 'Java provides absolute predictability, strict typing, and outstanding concurrent execution (virtual threads!). It is the ultimate foundation for building large-scale, bulletproof enterprise backend architectures.',
    },
    {
      icon: Sparkles,
      title: 'Why AI?',
      desc: 'AI is redefining how users interact with software. Using Spring AI, I build applications that don’t just store and retrieve data, but reason over it, execute intelligent workflows, and automate matching tasks.',
    },
  ];

  return (
    <section id="about" className="py-24 relative select-none">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="flex flex-col items-start text-left mb-12">
          <div className="flex items-center gap-2 mb-2 text-blue-500 font-bold uppercase tracking-wider text-xs">
            <Compass className="w-4 h-4" />
            <span>Story & Vision</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            Engineering with Purpose
          </h2>
        </div>

        {/* Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Narrative Column */}
          <div className="lg:col-span-7 text-left space-y-6 text-gray-400 font-light leading-relaxed text-sm md:text-base">
            <p>
              I am a third-year Information Technology Engineering student with an intense focus on backend scalability and modern frontends. I spend my time exploring database indexing, concurrent request handling, and RESTful API structures.
            </p>
            <p>
              My engineering philosophy revolves around <strong className="text-white font-medium">quality</strong> and <strong className="text-white font-medium">completeness</strong>. I believe that writing code is only 30% of the job—the other 70% is designing robust schemas, configuring secure gateways, testing edge cases, and building intuitive user flows.
            </p>
            <p>
              Currently, I am looking to bring this mindset to forward-thinking engineering teams where I can design high-performance Spring Boot architectures and create responsive React clients that solve concrete customer problems.
            </p>

            <div className="pt-4 grid grid-cols-2 gap-4">
              <div className="glass-panel p-4 border border-white/5">
                <p className="text-2xl font-bold text-white tracking-tight">3rd Year</p>
                <p className="text-xs text-gray-500 uppercase font-semibold mt-1">IT Engineering Student</p>
              </div>
              <div className="glass-panel p-4 border border-white/5">
                <p className="text-2xl font-bold text-blue-400 tracking-tight">Java + AI</p>
                <p className="text-xs text-gray-500 uppercase font-semibold mt-1">Primary Core Stack</p>
              </div>
            </div>
          </div>

          {/* Cards Column */}
          <div className="lg:col-span-5 space-y-6">
            {cardData.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="glass-panel p-6 text-left border border-white/5 hover:border-blue-500/20 hover:shadow-[0_0_20px_rgba(59,130,246,0.05)] transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-600/10 flex items-center justify-center border border-blue-500/20 group-hover:border-blue-500/40 transition-colors mb-4">
                    <Icon className="w-5 h-5 text-blue-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
                  <p className="text-xs md:text-sm text-gray-400 font-light leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
