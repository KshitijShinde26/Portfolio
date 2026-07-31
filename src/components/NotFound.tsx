import { ShieldAlert, ArrowLeft } from 'lucide-react';

export default function NotFound({ onGoHome }: { onGoHome: () => void }) {
  return (
    <div className="min-h-screen bg-[#050816] flex items-center justify-center p-6 select-none font-mono">
      <div className="w-full max-w-lg glass-panel p-8 border border-white/5 relative overflow-hidden text-left space-y-6">
        <div className="absolute top-0 left-0 right-0 h-1 bg-red-500" />
        
        {/* Header Exception */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-red-500/10 border border-red-500/20 flex items-center justify-center">
            <ShieldAlert className="w-5 h-5 text-red-400" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-red-400">java.lang.ClassNotFoundException</h1>
            <p className="text-[10px] text-gray-500">Thread "main" - Route unresolved</p>
          </div>
        </div>

        {/* Stack Trace */}
        <div className="p-4 rounded-lg bg-[#0c0c0c]/80 border border-white/5 text-xs text-gray-400 space-y-1">
          <p className="text-red-400/80">at com.portfolio.Router.dispatch(Router.java:404)</p>
          <p>at com.portfolio.Application.run(Application.java:26)</p>
          <p>at sun.reflect.NativeMethodAccessorImpl.invoke0(Native Method)</p>
          <p className="text-gray-600">... 14 common frames omitted</p>
        </div>

        {/* Info */}
        <div className="space-y-2">
          <h2 className="text-base font-semibold text-white font-sans">Requested route was not found</h2>
          <p className="text-xs text-gray-400 font-sans leading-relaxed">
            The resource you are looking for has been moved, compiled differently, or is garbage collected. Let's redirect you back to safety.
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-4 pt-2">
          <button
            onClick={onGoHome}
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs font-sans transition-all shadow-[0_0_15px_rgba(59,130,246,0.2)]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Portfolio</span>
          </button>
        </div>
      </div>
    </div>
  );
}
