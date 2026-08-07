import { motion } from 'framer-motion';
import { Terminal, Compass, Shield } from 'lucide-react';

export default function About() {
  const cardData = [
    {
      icon: Terminal,
      title: 'Why Java?',
      desc: 'Java provides absolute predictability, strict typing, and outstanding concurrent execution (virtual threads!). It is the ultimate foundation for building large-scale, bulletproof enterprise backend architectures.',
    },
    {
      icon: Shield,
      title: 'Spring Boot & Security',
      desc: 'Spring Boot simplifies enterprise configurations, while Spring Security enforces stateless authentication (JWT) and role-based access control, securing API resources from unauthorized access.',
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
              I'm Kshitij Shinde, a Third-Year Information Technology Engineering student passionate about backend software development. I specialize in Java, Spring Boot, Spring Security, Hibernate, REST APIs, and MySQL.
            </p>
            <p>
              I enjoy designing scalable backend architectures, implementing secure authentication systems, optimizing databases, and solving challenging problems through Data Structures & Algorithms.
            </p>
            <p>
              Currently, I am looking to bring this passion to forward-thinking software development teams where I can contribute to high-throughput backend services and collaborate on solving complex technical challenges.
            </p>

            <div className="pt-4 grid grid-cols-2 gap-4">
              <div className="glass-panel p-4 border border-white/5">
                <p className="text-2xl font-bold text-white tracking-tight">3rd Year</p>
                <p className="text-xs text-gray-500 uppercase font-semibold mt-1">IT Engineering Student</p>
              </div>
              <div className="glass-panel p-4 border border-white/5">
                <p className="text-2xl font-bold text-blue-400 tracking-tight">Java & Spring</p>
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
