import { useEffect, useState } from 'react';

const consoleLines = [
  'Initializing Java Virtual Machine (JVM)...',
  'Scanning d:/Portfolio/src/main/java/com/kshitij...',
  'Loading dependencies [Spring Boot 3.3.1, Spring Security, Hibernate]...',
  'Connecting to SurplusFoodMarketplaceDatabase (MySQL)...',
  'Initializing Database Connection Pools & HikariCP...',
  'Compiling KshitijShinde.java (12 classes success)...',
  'Starting KshitijPortfolioApplication on port 8080...',
  'Ready! Rendered premium portfolio interface in 143ms.'
];

export default function LoadingScreen({ onFinished }: { onFinished: () => void }) {
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [textLines, setTextLines] = useState<string[]>([]);

  useEffect(() => {
    if (currentLineIndex < consoleLines.length) {
      const delay = currentLineIndex === 0 ? 300 : Math.random() * 250 + 100;
      const timer = setTimeout(() => {
        setTextLines((prev) => [...prev, consoleLines[currentLineIndex]]);
        setCurrentLineIndex((prev) => prev + 1);
      }, delay);
      return () => clearTimeout(timer);
    } else {
      const timer = setTimeout(() => {
        onFinished();
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [currentLineIndex]);

  return (
    <div className="fixed inset-0 bg-[#050816] z-50 flex items-center justify-center p-6 font-mono selection:bg-blue-500/30">
      <div className="w-full max-w-xl glass-panel p-6 border border-white/5 relative overflow-hidden">
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500" />
        
        {/* Terminal Header */}
        <div className="flex items-center justify-between mb-4 border-b border-white/5 pb-3">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
          </div>
          <span className="text-[11px] text-gray-500">kshitij-java-compiler.sh</span>
        </div>

        {/* Terminal Content */}
        <div className="space-y-2 text-xs md:text-sm text-gray-300 min-h-[180px]">
          {textLines.map((line, idx) => {
            const isSuccess = line.startsWith('Ready!') || line.includes('SUCCESS') || line.includes('Ready');
            return (
              <div key={idx} className="flex gap-2">
                <span className="text-blue-500 font-bold select-none">&gt;</span>
                <span className={isSuccess ? 'text-green-400 font-semibold' : ''}>{line}</span>
              </div>
            );
          })}
          {currentLineIndex < consoleLines.length && (
            <div className="flex gap-2 items-center">
              <span className="text-blue-500 font-bold select-none">&gt;</span>
              <span className="w-2 h-4 bg-blue-500 animate-pulse" />
            </div>
          )}
        </div>

        {/* Status indicator */}
        <div className="mt-6 flex justify-between items-center text-[10px] text-gray-500 border-t border-white/5 pt-3">
          <span>JVM: v21.0.3</span>
          <span>Status: {currentLineIndex < consoleLines.length ? 'COMPILING...' : 'DONE'}</span>
        </div>
      </div>
    </div>
  );
}
