import { motion } from 'framer-motion';
import { Code, Layers, Database, Wrench } from 'lucide-react';

const SKILL_CATEGORIES = [
  {
    id: 'programming',
    title: 'Programming',
    icon: Code,
    color: 'from-blue-500/20 to-cyan-500/20',
    borderColor: 'group-hover:border-blue-500/30',
    glowColor: 'bg-blue-500/10',
    skills: [
      { name: 'Java', level: 90 },
      { name: 'Python', level: 75 },
      { name: 'C', level: 70 },
      { name: 'JavaScript', level: 80 },
      { name: 'SQL', level: 85 },
      { name: 'HTML5/CSS3', level: 90 }
    ]
  },
  {
    id: 'frameworks',
    title: 'Frameworks & Tech',
    icon: Layers,
    color: 'from-purple-500/20 to-pink-500/20',
    borderColor: 'group-hover:border-purple-500/30',
    glowColor: 'bg-purple-500/10',
    skills: [
      { name: 'Spring Boot', level: 90 },
      { name: 'Spring Security', level: 80 },
      { name: 'Spring AI', level: 85 },
      { name: 'React.js', level: 85 },
      { name: 'Hibernate', level: 75 },
      { name: 'REST APIs', level: 90 },
      { name: 'JWT Auth', level: 85 }
    ]
  },
  {
    id: 'databases',
    title: 'Databases',
    icon: Database,
    color: 'from-green-500/20 to-emerald-500/20',
    borderColor: 'group-hover:border-green-500/30',
    glowColor: 'bg-green-500/10',
    skills: [
      { name: 'MySQL', level: 85 },
      { name: 'PostgreSQL', level: 80 },
      { name: 'MongoDB', level: 70 }
    ]
  },
  {
    id: 'tools',
    title: 'Tools & DevOps',
    icon: Wrench,
    color: 'from-yellow-500/20 to-amber-500/20',
    borderColor: 'group-hover:border-yellow-500/30',
    glowColor: 'bg-yellow-500/10',
    skills: [
      { name: 'Git & GitHub', level: 90 },
      { name: 'Maven', level: 80 },
      { name: 'Postman', level: 85 },
      { name: 'Eclipse IDE', level: 75 },
      { name: 'VS Code', level: 90 }
    ]
  }
];

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: 'easeOut' }
    }
  };

  return (
    <section id="skills" className="relative py-24 px-6 md:px-12 lg:px-24 max-w-7xl mx-auto overflow-hidden">
      
      {/* Background glow */}
      <div className="absolute bottom-1/4 left-10 w-[300px] h-[300px] bg-purple-600/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Section Title */}
      <div className="text-left mb-16">
        <h2 className="text-xs font-mono text-purple-400 uppercase tracking-widest mb-3 flex items-center gap-2">
          <span>//</span> 02. Technical Toolkit
        </h2>
        <h3 className="text-3xl sm:text-4xl font-bold text-white">
          Architecting Scalable and Fast Ecosystems.
        </h3>
      </div>

      {/* Grid of Skill Cards */}
      <motion.div 
        className="grid grid-cols-1 md:grid-cols-2 gap-8"
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-100px' }}
      >
        {SKILL_CATEGORIES.map((category) => {
          const IconComponent = category.icon;
          return (
            <motion.div
              key={category.id}
              variants={cardVariants}
              className={`group relative p-8 rounded-2xl bg-white/[0.01] border border-white/5 transition-all duration-500 backdrop-blur-md overflow-hidden flex flex-col justify-between hover:scale-[1.01] hover:-translate-y-0.5 ${category.borderColor}`}
            >
              {/* Radial gradient glow surrounding cursor-follow mesh */}
              <div className={`absolute -right-20 -top-20 w-48 h-48 rounded-full blur-3xl opacity-20 transition-opacity duration-500 group-hover:opacity-40 pointer-events-none ${category.glowColor}`} />
              
              <div>
                {/* Header */}
                <div className="flex items-center gap-3 mb-6">
                  <div className={`p-2.5 rounded-lg bg-gradient-to-tr ${category.color} border border-white/10`}>
                    <IconComponent className="w-5 h-5 text-white" />
                  </div>
                  <h4 className="text-lg font-bold text-white tracking-wide">{category.title}</h4>
                </div>

                {/* Skills listing */}
                <div className="space-y-5">
                  {category.skills.map((skill, index) => (
                    <div key={index} className="space-y-1.5">
                      <div className="flex justify-between items-center text-xs">
                        <span className="text-gray-300 font-mono font-medium">{skill.name}</span>
                        <span className="text-gray-500 font-mono">{skill.level}%</span>
                      </div>
                      
                      {/* Premium Progress Bar */}
                      <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
                        <motion.div 
                          className="h-full bg-gradient-to-r from-purple-500 to-indigo-400 rounded-full"
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          transition={{ duration: 1, ease: 'easeOut', delay: index * 0.05 }}
                          viewport={{ once: true }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Decorative bottom indicator line */}
              <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-white/5 to-transparent mt-8 group-hover:via-white/20 transition duration-500" />
            </motion.div>
          );
        })}
      </motion.div>

    </section>
  );
}
