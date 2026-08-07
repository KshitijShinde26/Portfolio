import { useState } from 'react';
import { Star, GitFork, BookMarked, Eye } from 'lucide-react';

const GithubIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const pinnedRepos = [
  {
    name: 'surplus-food-marketplace-backend',
    desc: 'Secure backend system for a surplus food marketplace that connects businesses and NGOs to minimize waste. Implemented with Spring Boot, Spring Security, Hibernate, MySQL, and WebSockets.',
    lang: 'Java',
    langColor: 'bg-green-600',
    stars: 48,
    forks: 12,
  },
  {
    name: 'spring-security-jwt-boilerplate',
    desc: 'Production-ready REST security boilerplate utilizing modern stateless JWT validation filters and user role authorization setups.',
    lang: 'Java',
    langColor: 'bg-green-600',
    stars: 32,
    forks: 7,
  },
  {
    name: 'distributed-task-queue',
    desc: 'Lightweight distributed execution engine built with Java and Spring Boot, leveraging Redis for state persistence and asynchronous task queuing.',
    lang: 'Java',
    langColor: 'bg-green-600',
    stars: 28,
    forks: 5,
  },
];

// Generate fake GitHub contributions grid
// 7 rows (days of week) by 24 columns (weeks)
const generateGridData = () => {
  const grid = [];
  const levels = ['bg-zinc-900', 'bg-emerald-950', 'bg-emerald-800', 'bg-emerald-600', 'bg-emerald-400'];
  for (let r = 0; r < 7; r++) {
    const row = [];
    for (let c = 0; c < 24; c++) {
      // Pick random density favoring mid-level activities
      const rand = Math.random();
      const level = rand < 0.3 ? 0 : rand < 0.6 ? 1 : rand < 0.8 ? 2 : rand < 0.95 ? 3 : 4;
      row.push(levels[level]);
    }
    grid.push(row);
  }
  return grid;
};

export default function GithubDashboard() {
  const [grid] = useState(generateGridData());

  const stats = [
    { label: 'Total Contributions', value: '1,424 commits' },
    { label: 'Repositories', value: '18 active' },
    { label: 'PRs Merged', value: '54 merged' },
    { label: 'GitHub Stars', value: '108 stars' },
  ];

  const languages = [
    { name: 'Java', percent: 65, color: 'bg-green-500' },
    { name: 'TypeScript', percent: 20, color: 'bg-blue-400' },
    { name: 'JavaScript', percent: 10, color: 'bg-yellow-400' },
    { name: 'Other', percent: 5, color: 'bg-gray-500' },
  ];

  return (
    <section id="github" className="py-24 relative select-none">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start text-left mb-12">
          <div className="flex items-center gap-2 mb-2 text-blue-500 font-bold uppercase tracking-wider text-xs">
            <GithubIcon className="w-4 h-4" />
            <span>Open Source</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            GitHub Developer Console
          </h2>
        </div>

        {/* Layout: Graph & Stats Top, Repos Bottom */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-8">
          {/* Left: Stats & Contribution grid */}
          <div className="lg:col-span-8 space-y-6">
            
            {/* Contribution Box */}
            <div className="glass-panel p-6 border border-white/5 text-left">
              <h3 className="text-xs font-mono text-gray-400 mb-4 flex items-center gap-1.5 uppercase">
                <BookMarked className="w-3.5 h-3.5" />
                Commit Grid Activity (Past 24 Weeks)
              </h3>
              
              {/* Responsive scroll container for grid */}
              <div className="overflow-x-auto pb-2 scrollbar-thin">
                <div className="grid grid-rows-7 grid-flow-col gap-[3px] min-w-[380px]">
                  {grid.map((row, rIdx) =>
                    row.map((levelClass, cIdx) => (
                      <div
                        key={`${rIdx}-${cIdx}`}
                        className={`w-[10px] h-[10px] rounded-[1px] transition-all hover:scale-125 duration-100 ${levelClass}`}
                        title="Contribution activity"
                      />
                    ))
                  )}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between text-[10px] text-gray-500 font-mono">
                <span>Less</span>
                <div className="flex gap-[3px] items-center">
                  <div className="w-[10px] h-[10px] rounded-[1px] bg-zinc-900" />
                  <div className="w-[10px] h-[10px] rounded-[1px] bg-emerald-950" />
                  <div className="w-[10px] h-[10px] rounded-[1px] bg-emerald-800" />
                  <div className="w-[10px] h-[10px] rounded-[1px] bg-emerald-600" />
                  <div className="w-[10px] h-[10px] rounded-[1px] bg-emerald-400" />
                </div>
                <span>More</span>
              </div>
            </div>

            {/* Language Breakdown */}
            <div className="glass-panel p-6 border border-white/5 text-left">
              <h3 className="text-xs font-mono text-gray-400 mb-4 uppercase">Language distribution</h3>
              
              {/* Compound progress bar */}
              <div className="h-3.5 rounded-full overflow-hidden flex bg-white/5">
                {languages.map((lang) => (
                  <div
                    key={lang.name}
                    style={{ width: `${lang.percent}%` }}
                    className={`${lang.color} h-full`}
                    title={`${lang.name}: ${lang.percent}%`}
                  />
                ))}
              </div>

              {/* Badges details */}
              <div className="flex flex-wrap gap-x-6 gap-y-2 mt-4 font-mono text-xs">
                {languages.map((lang) => (
                  <div key={lang.name} className="flex items-center gap-1.5">
                    <span className={`w-2.5 h-2.5 rounded-full ${lang.color}`} />
                    <span className="text-gray-300 font-medium">{lang.name}</span>
                    <span className="text-gray-500">{lang.percent}%</span>
                  </div>
                ))}
              </div>
            </div>

          </div>

          {/* Right: Stats Counter Column */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-4">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className="glass-panel p-5 text-left border border-white/5 flex flex-col justify-center"
              >
                <span className="text-xl md:text-2xl font-bold text-white tracking-tight">{stat.value}</span>
                <span className="text-[10px] text-gray-500 font-semibold uppercase mt-1 tracking-wider">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Pinned Repos Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pinnedRepos.map((repo) => (
            <div
              key={repo.name}
              className="glass-panel p-5 text-left border border-white/5 hover:border-blue-500/20 hover:shadow-lg transition-all flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <BookMarked className="w-4 h-4 text-blue-400" />
                    <span className="text-sm font-semibold text-white tracking-wide group-hover:text-blue-400 transition-colors">
                      {repo.name}
                    </span>
                  </div>
                  <Eye className="w-3.5 h-3.5 text-gray-600" />
                </div>
                <p className="text-xs text-gray-400 font-light leading-relaxed mb-4 line-clamp-3">
                  {repo.desc}
                </p>
              </div>

              <div className="flex items-center justify-between text-[11px] font-mono text-gray-500 pt-3 border-t border-white/5">
                <div className="flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full ${repo.langColor}`} />
                  <span>{repo.lang}</span>
                </div>
                <div className="flex gap-3">
                  <span className="flex items-center gap-0.5 hover:text-yellow-400 transition-colors">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    {repo.stars}
                  </span>
                  <span className="flex items-center gap-0.5">
                    <GitFork className="w-3.5 h-3.5" />
                    {repo.forks}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
