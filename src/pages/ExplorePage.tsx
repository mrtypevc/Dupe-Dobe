import { motion } from 'motion/react';
import { Search, TrendingUp, Cpu, Image as ImageIcon, Music, Gamepad2 } from 'lucide-react';

const categories = [
  { id: 'trending', label: 'Trending', icon: TrendingUp, color: 'text-glow-pink' },
  { id: 'ai-art', label: 'Neural Art', icon: Cpu, color: 'text-cyber-cyan' },
  { id: 'gaming', label: 'Play', icon: Gamepad2, color: 'text-electric-purple' },
  { id: 'visuals', label: 'Cinema', icon: ImageIcon, color: 'text-blue-400' },
  { id: 'beats', label: 'Beats', icon: Music, color: 'text-yellow-400' },
];

const exploreItems = [
  { id: 1, size: 'large', type: 'image', url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2864&auto=format&fit=crop' },
  { id: 2, size: 'small', type: 'image', url: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?q=80&w=2940&auto=format&fit=crop' },
  { id: 3, size: 'small', type: 'image', url: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?q=80&w=2835&auto=format&fit=crop' },
  { id: 4, size: 'small', type: 'image', url: 'https://images.unsplash.com/photo-1605142859862-978be7eba909?q=80&w=2940&auto=format&fit=crop' },
  { id: 5, size: 'large', type: 'image', url: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2940&auto=format&fit=crop' },
  { id: 6, size: 'small', type: 'image', url: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?q=80&w=2787&auto=format&fit=crop' },
];

export default function ExplorePage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-700">
      {/* AI Search Bar */}
      <div className="relative group">
        <div className="absolute inset-0 bg-gradient-to-r from-electric-purple/20 to-cyber-cyan/20 blur-xl rounded-2xl group-focus-within:opacity-100 opacity-0 transition-opacity" />
        <div className="relative glass-dark rounded-2xl flex items-center px-4 py-4 border-white/10 group-focus-within:border-cyber-cyan/50 transition-all">
          <Search className="text-gray-500 mr-3" size={20} />
          <input 
            type="text" 
            placeholder="Ask AI Explore... 'Find futuristic architecture'"
            className="bg-transparent border-none outline-none text-sm w-full text-white placeholder:text-gray-600 font-medium"
          />
          <div className="flex items-center gap-2">
             <div className="w-1.5 h-1.5 bg-cyber-cyan rounded-full animate-ping" />
             <span className="text-[10px] font-bold text-cyber-cyan tracking-widest uppercase">Live AI</span>
          </div>
        </div>
      </div>

      {/* Category Bubbles */}
      <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-2">
        {categories.map((cat) => (
          <button 
            key={cat.id}
            className="flex items-center gap-2 glass px-4 py-2.5 rounded-full whitespace-nowrap hover:bg-white/5 transition-all hover:scale-105 active:scale-95"
          >
            <cat.icon size={16} className={cat.color} />
            <span className="text-xs font-bold uppercase tracking-wider">{cat.label}</span>
          </button>
        ))}
      </div>

      {/* Discovery Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        {exploreItems.map((item) => (
          <motion.div
            key={item.id}
            whileHover={{ scale: 0.98 }}
            className={`relative rounded-2xl overflow-hidden glass-dark ${item.size === 'large' ? 'row-span-2 aspect-[9/16]' : 'aspect-square'}`}
          >
            <img src={item.url} className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity duration-500" />
            <div className="absolute bottom-3 left-3 p-2 glass rounded-lg opacity-0 hover:opacity-100 transition-opacity">
               <TrendingUp size={14} className="text-glow-pink" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
