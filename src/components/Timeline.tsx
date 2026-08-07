import { motion } from 'framer-motion';
import { GraduationCap, Award, Brain, Milestone, BookOpen } from 'lucide-react';

const timelineData = [
  {
    date: '2023 - Present',
    title: 'Bachelor of Engineering in Information Technology',
    subtitle: 'University Education',
    desc: 'Focusing on core computer science subjects: Data Structures, Algorithms, Database Management Systems, Operating Systems, and Software Engineering. Maintained strong academic standing.',
    icon: GraduationCap,
    color: 'text-blue-400 bg-blue-500/10 border-blue-500/20',
  },
  {
    date: 'Mid 2024',
    title: 'Java OOP & Database Foundations',
    subtitle: 'Learning Journey Milestone',
    desc: 'Mastered object-oriented design patterns, collections framework, exception handling, multithreading, and relational database schemas with complex SQL query optimization.',
    icon: BookOpen,
    color: 'text-green-400 bg-green-500/10 border-green-500/20',
  },
  {
    date: 'Early 2025',
    title: 'Spring Boot Ecosystem & Security',
    subtitle: 'Backend Specialization',
    desc: 'Learned to build enterprise-grade REST APIs. Deep-dived into Spring Security (JWT authentication, role-based authorization), Spring Data JPA, Hibernate ORM, and database transaction management.',
    icon: Brain,
    color: 'text-purple-400 bg-purple-500/10 border-purple-500/20',
  },
  {
    date: 'Late 2025 - Present',
    title: 'Advanced Java Backend Development',
    subtitle: 'Scalable Systems',
    desc: 'Focused on developing scalable backend applications using Java and Spring Boot while strengthening Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, and backend architecture through personal projects and continuous learning.',
    icon: Milestone,
    color: 'text-pink-400 bg-pink-500/10 border-pink-500/20',
  },
];

export default function Timeline() {
  return (
    <section id="timeline" className="py-24 relative select-none">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start text-left mb-16">
          <div className="flex items-center gap-2 mb-2 text-blue-500 font-bold uppercase tracking-wider text-xs">
            <Award className="w-4 h-4" />
            <span>Timeline</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            Academic & Coding Journey
          </h2>
        </div>

        {/* Timeline Path */}
        <div className="relative border-l border-white/10 pl-6 ml-4 space-y-12 text-left">
          {timelineData.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative"
              >
                {/* Node Dot */}
                <div className={`absolute -left-[35px] top-1.5 w-6 h-6 rounded-full flex items-center justify-center border shadow-md ${item.color} bg-[#050816]`}>
                  <Icon className="w-3.5 h-3.5" />
                </div>

                {/* Card */}
                <div className="glass-panel p-6 border border-white/5 hover:border-white/10 transition-colors">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-3">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-blue-400 bg-blue-500/5 px-2 py-0.5 rounded border border-blue-500/10">
                        {item.subtitle}
                      </span>
                      <h3 className="text-base md:text-lg font-bold text-white mt-1.5 tracking-wide">
                        {item.title}
                      </h3>
                    </div>
                    <span className="text-xs font-mono font-bold text-gray-500 bg-white/5 px-2.5 py-1 rounded border border-white/5 self-start sm:self-center">
                      {item.date}
                    </span>
                  </div>
                  <p className="text-xs md:text-sm text-gray-400 font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
