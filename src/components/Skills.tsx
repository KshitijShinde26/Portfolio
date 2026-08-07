import { useState } from 'react';
import { Cpu, Terminal, Wrench, Shield, Database, BookOpen } from 'lucide-react';

const skillCategories = [
  {
    title: 'Languages',
    icon: Terminal,
    color: 'from-blue-500/20 to-blue-600/10',
    borderColor: 'group-hover:border-blue-400/30',
    skills: ['Java', 'SQL', 'C', 'Python'],
    score: 0.9, // for radar
  },
  {
    title: 'Backend',
    icon: Cpu,
    color: 'from-purple-500/20 to-purple-600/10',
    borderColor: 'group-hover:border-purple-400/30',
    skills: ['Spring Boot', 'Spring Security', 'Spring Data JPA', 'Hibernate', 'REST APIs', 'JWT Authentication', 'Maven'],
    score: 0.88,
  },
  {
    title: 'Database',
    icon: Database,
    color: 'from-pink-500/20 to-pink-600/10',
    borderColor: 'group-hover:border-pink-400/30',
    skills: ['MySQL', 'PostgreSQL', 'MongoDB'],
    score: 0.85,
  },
  {
    title: 'Tools',
    icon: Wrench,
    color: 'from-green-500/20 to-green-600/10',
    borderColor: 'group-hover:border-green-400/30',
    skills: ['Git', 'GitHub', 'Postman', 'VS Code', 'Eclipse'],
    score: 0.82,
  },
  {
    title: 'Other',
    icon: BookOpen,
    color: 'from-amber-500/20 to-amber-600/10',
    borderColor: 'group-hover:border-amber-400/30',
    skills: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'],
    score: 0.84,
  },
];

export default function Skills() {
  const [hoveredCategory, setHoveredCategory] = useState<number | null>(null);

  // Radar Chart calculation variables
  const width = 300;
  const height = 300;
  const cx = width / 2;
  const cy = height / 2;
  const maxRadius = 110;
  const sides = skillCategories.length; // 4 categories (quadrilateral grid)

  // Get coordinates for radar grid
  const getCoordinates = (index: number, value: number) => {
    const angle = (index * 2 * Math.PI) / sides - Math.PI / 2;
    const r = maxRadius * value;
    return {
      x: cx + r * Math.cos(angle),
      y: cy + r * Math.sin(angle),
    };
  };

  // Generate web levels
  const levels = [0.25, 0.5, 0.75, 1];

  // Radar chart polygon points
  const points = skillCategories
    .map((cat, idx) => {
      const { x, y } = getCoordinates(idx, cat.score);
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <section id="skills" className="py-24 relative select-none">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start text-left mb-12">
          <div className="flex items-center gap-2 mb-2 text-blue-500 font-bold uppercase tracking-wider text-xs">
            <Shield className="w-4 h-4" />
            <span>Competencies</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            Technical Superpowers
          </h2>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Categorized Cards */}
          <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6 order-2 lg:order-1">
            {skillCategories.map((cat, idx) => {
              const Icon = cat.icon;
              const isHovered = hoveredCategory === idx;
              return (
                <div
                  key={idx}
                  onMouseEnter={() => setHoveredCategory(idx)}
                  onMouseLeave={() => setHoveredCategory(null)}
                  className={`glass-panel p-6 text-left border border-white/5 transition-all group ${cat.borderColor} ${
                    isHovered ? 'bg-white/10 shadow-[0_0_20px_rgba(59,130,246,0.06)]' : ''
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center border border-white/10 mb-4 group-hover:scale-105 transition-transform`}>
                    <Icon className="w-5 h-5 text-gray-200" />
                  </div>
                  <h3 className="text-base font-semibold text-white mb-3 tracking-wide">{cat.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-2.5 py-1 text-xs rounded-md bg-white/5 border border-white/10 hover:border-blue-500/30 text-gray-300 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Custom Interactive SVG Radar Chart */}
          <div className="lg:col-span-4 flex flex-col items-center justify-center order-1 lg:order-2">
            <div className="glass-panel p-6 border border-white/5 w-full max-w-[340px] flex flex-col items-center justify-center relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-t from-blue-500/5 to-transparent pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <h3 className="text-sm font-semibold text-gray-400 mb-2 uppercase tracking-widest text-center">
                Skills Radar Chart
              </h3>

              {/* SVG Canvas */}
              <svg width={width} height={height} className="relative z-10">
                {/* Definitions for gradients and drop shadows */}
                <defs>
                  <radialGradient id="radarGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.4" />
                    <stop offset="70%" stopColor="#a855f7" stopOpacity="0.1" />
                    <stop offset="100%" stopColor="#a855f7" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Draw Radar Web Levels */}
                {levels.map((level, levelIdx) => (
                  <polygon
                    key={levelIdx}
                    points={skillCategories
                      .map((_, idx) => {
                        const { x, y } = getCoordinates(idx, level);
                        return `${x},${y}`;
                      })
                      .join(' ')}
                    fill="none"
                    stroke="rgba(255, 255, 255, 0.08)"
                    strokeWidth="1"
                  />
                ))}

                {/* Draw Axis Lines */}
                {skillCategories.map((_, idx) => {
                  const { x, y } = getCoordinates(idx, 1);
                  return (
                    <line
                      key={idx}
                      x1={cx}
                      y1={cy}
                      x2={x}
                      y2={y}
                      stroke="rgba(255, 255, 255, 0.08)"
                      strokeWidth="1"
                    />
                  );
                })}

                {/* Filled Radar Area */}
                <polygon
                  points={points}
                  fill="url(#radarGlow)"
                  stroke="#3b82f6"
                  strokeWidth="2.5"
                  className="transition-all duration-500"
                  style={{
                    filter: 'drop-shadow(0 0 8px rgba(59, 130, 246, 0.4))',
                  }}
                />

                {/* Category Anchor Dots */}
                {skillCategories.map((cat, idx) => {
                  const { x, y } = getCoordinates(idx, cat.score);
                  const isHovered = hoveredCategory === idx;
                  return (
                    <circle
                      key={idx}
                      cx={x}
                      cy={y}
                      r={isHovered ? 6 : 4}
                      fill={isHovered ? '#a855f7' : '#3b82f6'}
                      stroke="rgba(255, 255, 255, 0.8)"
                      strokeWidth="1.5"
                      className="transition-all duration-300 cursor-pointer"
                      onMouseEnter={() => setHoveredCategory(idx)}
                      onMouseLeave={() => setHoveredCategory(null)}
                    />
                  );
                })}

                {/* Labels */}
                {skillCategories.map((cat, idx) => {
                  const { x, y } = getCoordinates(idx, 1.25);
                  const isHovered = hoveredCategory === idx;
                  const labelAlign = x < cx - 10 ? 'end' : x > cx + 10 ? 'start' : 'middle';
                  return (
                    <text
                      key={idx}
                      x={x}
                      y={y + 4}
                      textAnchor={labelAlign}
                      fill={isHovered ? '#3b82f6' : '#9ca3af'}
                      fontSize="10px"
                      fontFamily="monospace"
                      fontWeight="bold"
                      className="transition-all duration-300 select-none cursor-pointer"
                      onMouseEnter={() => setHoveredCategory(idx)}
                      onMouseLeave={() => setHoveredCategory(null)}
                    >
                      {cat.title.split(' ')[0]}
                    </text>
                  );
                })}
              </svg>
              
              <div className="text-[10px] text-gray-500 text-center font-mono mt-2">
                Hover chart nodes or list categories to interact
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
