import { Bell, Sparkles } from 'lucide-react';

export default function Header() {
  return (
    <header className="sticky top-0 z-40 w-full glass-dark px-4 py-4 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl overflow-hidden shadow-lg neon-purple group cursor-pointer hover:scale-105 transition-transform">
             <img src="/image_0.png" alt="dupe dobe logo" className="w-full h-full object-cover" />
          </div>
          <div className="flex flex-col">
            <h1 className="text-xl font-bold tracking-tighter text-white flex items-center gap-2">
              dupe <span className="text-cyber-cyan text-glow">dobe</span>
              <span className="text-[10px] uppercase px-1.5 py-0.5 bg-cyber-cyan/20 text-cyber-cyan rounded border border-cyber-cyan/30 font-mono">v.2.6</span>
            </h1>
            <span className="text-[10px] text-white/40 font-mono tracking-widest uppercase">by dupdot ecosystem</span>
          </div>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-3 bg-white/5 pl-4 pr-1 py-1 rounded-full border border-white/10 mr-2">
            <span className="text-xs font-medium text-cyber-cyan font-mono">$4.2K</span>
            <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-electric-purple to-glow-pink border border-white/20 shadow-lg"></div>
          </div>
          <button className="p-2 rounded-xl glass hover:bg-white/10 transition-colors text-glow-pink">
            <Sparkles size={20} />
          </button>
          <button className="p-2 rounded-xl glass hover:bg-white/10 transition-colors text-white relative">
            <Bell size={20} />
            <div className="absolute top-2 right-2 w-2 h-2 bg-glow-pink rounded-full neon-cyan animate-pulse"></div>
          </button>
        </div>
      </div>
    </header>
  );
}
