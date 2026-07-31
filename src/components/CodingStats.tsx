import { Award, Zap, Code2, CheckCircle2 } from 'lucide-react';

export default function CodingStats() {
  const problemsSolved = {
    total: 380,
    easy: 180,
    medium: 160,
    hard: 40,
  };

  const platforms = [
    {
      name: 'LeetCode',
      rating: 'Max Rating: 1620 (Top 15%)',
      solved: '320+ solved',
      badge: '50-Days Badge 2025',
      accentColor: 'text-yellow-500 border-yellow-500/20 bg-yellow-500/5',
    },
    {
      name: 'CodeChef',
      rating: 'Rating: 1540 (3-Star)',
      solved: '60+ solved',
      badge: 'Gold Batch Contestant',
      accentColor: 'text-orange-500 border-orange-500/20 bg-orange-500/5',
    },
  ];

  return (
    <section id="coding-stats" className="py-16 relative select-none">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-start text-left mb-12">
          <div className="flex items-center gap-2 mb-2 text-blue-500 font-bold uppercase tracking-wider text-xs">
            <Zap className="w-4 h-4" />
            <span>Competitive Programming</span>
          </div>
          <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight">
            Problem Solving Statistics
          </h2>
        </div>

        {/* Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Solved Problems Circular Stats Box (6 Cols) */}
          <div className="lg:col-span-6 glass-panel p-6 border border-white/5 flex flex-col justify-between text-left">
            <div>
              <h3 className="text-xs font-mono text-gray-400 mb-6 uppercase flex items-center gap-1.5">
                <Code2 className="w-4 h-4" />
                Problem Resolution Analytics
              </h3>
              
              <div className="grid grid-cols-3 gap-4 items-center">
                
                {/* Easy */}
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-mono text-green-400 font-bold">Easy</span>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500" style={{ width: '80%' }} />
                  </div>
                  <p className="text-sm font-semibold text-white font-mono">{problemsSolved.easy} Solved</p>
                </div>

                {/* Medium */}
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-mono text-yellow-500 font-bold">Medium</span>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-yellow-500" style={{ width: '70%' }} />
                  </div>
                  <p className="text-sm font-semibold text-white font-mono">{problemsSolved.medium} Solved</p>
                </div>

                {/* Hard */}
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-mono text-red-500 font-bold">Hard</span>
                  <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                    <div className="h-full bg-red-500" style={{ width: '30%' }} />
                  </div>
                  <p className="text-sm font-semibold text-white font-mono">{problemsSolved.hard} Solved</p>
                </div>

              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between text-xs font-mono text-gray-500">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-blue-400" />
                <span className="text-gray-300">Total Solved: {problemsSolved.total}</span>
              </div>
              <span>Data cached locally</span>
            </div>
          </div>

          {/* Platform Breakdown Cards (6 Cols) */}
          <div className="lg:col-span-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            {platforms.map((platform) => (
              <div
                key={platform.name}
                className="glass-panel p-6 border border-white/5 flex flex-col justify-between text-left hover:border-blue-500/10 transition-all"
              >
                <div>
                  <span className="text-xs font-mono text-blue-400 uppercase tracking-widest block mb-2">
                    {platform.name}
                  </span>
                  <h4 className="text-base font-bold text-white tracking-wide">
                    {platform.rating}
                  </h4>
                  <p className="text-xs text-gray-400 font-light mt-1">
                    {platform.solved}
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-white/5 flex items-center gap-2">
                  <div className={`px-2.5 py-1 rounded text-[10px] font-mono font-bold border flex items-center gap-1.5 ${platform.accentColor}`}>
                    <Award className="w-3.5 h-3.5" />
                    <span>{platform.badge}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

        </div>

      </div>
    </section>
  );
}
