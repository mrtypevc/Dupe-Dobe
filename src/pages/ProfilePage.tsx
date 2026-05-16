import { motion } from 'motion/react';
import { Award, BarChart3, Settings, Share2, Layers, Grid, Play, LogOut } from 'lucide-react';
import { auth } from '../services/firebase';

export default function ProfilePage() {
  const handleLogout = () => auth.signOut();
  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-700 pb-12">
      {/* Profile Header */}
      <div className="relative">
        <div className="h-40 rounded-3xl overflow-hidden glass-dark border border-white/5 relative">
          <img 
            src="https://images.unsplash.com/photo-1620641788421-7a1c342ea42e?q=80&w=2874&auto=format&fit=crop" 
            className="w-full h-full object-cover opacity-40 blur-sm"
            alt="Banner" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-space-black via-transparent to-transparent" />
        </div>
        
        <div className="absolute -bottom-8 left-6 flex items-end gap-5">
           <div className="w-24 h-24 rounded-[2rem] p-[2px] bg-gradient-to-tr from-electric-purple via-glow-pink to-cyber-cyan shadow-2xl shadow-electric-purple/40">
             <div className="w-full h-full rounded-[2rem] bg-space-black p-[2px]">
               <img 
                 src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=2662&auto=format&fit=crop" 
                 className="w-full h-full rounded-[1.8rem] object-cover" 
                 alt="Avatar" 
               />
             </div>
           </div>
           <div className="mb-2">
              <h2 className="text-2xl font-bold tracking-tighter flex items-center gap-2">
                Dupdot Founder <Award size={20} className="text-cyber-cyan" />
              </h2>
              <p className="text-sm text-cyber-cyan font-mono tracking-widest uppercase">@dupdot_founder</p>
           </div>
        </div>
        
        <div className="absolute top-4 right-4 flex gap-3">
           <button className="p-2.5 glass rounded-2xl hover:bg-white/5 transition-all"><Share2 size={20} /></button>
           <button onClick={handleLogout} className="p-2.5 glass rounded-2xl hover:bg-white/5 transition-all text-glow-pink"><LogOut size={20} /></button>
           <button className="p-2.5 glass rounded-2xl hover:bg-white/5 transition-all"><Settings size={20} /></button>
        </div>
      </div>

      {/* Stats Board */}
      <div className="grid grid-cols-3 gap-3 mt-12">
        {[
          { label: 'Followers', val: '1.2M' },
          { label: 'Neural Score', val: '9,942', color: 'text-cyber-cyan' },
          { label: 'Impact', val: '42K' },
        ].map((stat, i) => (
          <div key={i} className="glass-dark p-4 rounded-2xl border border-white/5 text-center">
            <h4 className={`text-lg font-bold font-display ${stat.color || 'text-white'}`}>{stat.val}</h4>
            <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Creator Studio Section */}
      <div className="glass p-6 rounded-3xl border border-cyber-cyan/10 relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-32 h-32 bg-cyber-cyan/5 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2" />
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
             <BarChart3 size={24} className="text-cyber-cyan" />
             <h3 className="text-lg font-bold tracking-tight">Creator Studio</h3>
          </div>
          <span className="text-[10px] font-bold text-cyber-cyan glass px-3 py-1 rounded-full uppercase tracking-widest">Live Metrics</span>
        </div>
        
        <div className="space-y-4">
           <div>
              <div className="flex justify-between text-[10px] uppercase font-bold mb-1 text-gray-500">
                 <span>Viral Growth</span>
                 <span className="text-cyber-cyan">+12%</span>
              </div>
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                 <motion.div initial={{ width: 0 }} animate={{ width: '70%' }} className="h-full bg-cyber-cyan" />
              </div>
           </div>
           <div>
              <div className="flex justify-between text-[10px] uppercase font-bold mb-1 text-gray-500">
                 <span>Engagement</span>
                 <span className="text-glow-pink">+24%</span>
              </div>
              <div className="h-1.5 w-full bg-white/5 rounded-full overflow-hidden">
                 <motion.div initial={{ width: 0 }} animate={{ width: '85%' }} className="h-full bg-glow-pink" />
              </div>
           </div>
        </div>
      </div>

      {/* Content Tabs */}
      <div className="flex items-center gap-6 border-b border-white/5 px-2">
         <button className="flex items-center gap-2 pb-4 text-cyber-cyan border-b-2 border-cyber-cyan transition-all">
            <Grid size={18} /> <span className="text-xs font-bold uppercase">Posts</span>
         </button>
         <button className="flex items-center gap-2 pb-4 text-gray-600 hover:text-white transition-all">
            <Play size={18} /> <span className="text-xs font-bold uppercase">Reels</span>
         </button>
         <button className="flex items-center gap-2 pb-4 text-gray-600 hover:text-white transition-all">
            <Layers size={18} /> <span className="text-xs font-bold uppercase">Neural</span>
         </button>
      </div>

      {/* Post Grid */}
      <div className="grid grid-cols-3 gap-2">
         {[1,2,3,4,5,6].map(i => (
           <div key={i} className="aspect-square glass-dark rounded-xl overflow-hidden border border-white/5">
              <img 
                src={`https://images.unsplash.com/photo-${1600000000000 + i}?auto=format&fit=crop&w=300`} 
                className="w-full h-full object-cover opacity-60 hover:opacity-100 transition-opacity" 
                alt="post"
              />
           </div>
         ))}
      </div>
    </div>
  );
}
