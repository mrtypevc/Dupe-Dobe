import { motion } from 'motion/react';
import { Plus } from 'lucide-react';

const mockStories = [
  { id: '1', user: 'cyber_dex', avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=2662&auto=format&fit=crop' },
  { id: '2', user: 'neon_soul', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=2787&auto=format&fit=crop' },
  { id: '3', user: 'digital_eve', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2787&auto=format&fit=crop' },
  { id: '4', user: 'voyager_x', avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=2787&auto=format&fit=crop' },
  { id: '5', user: 'alpha_zero', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=2787&auto=format&fit=crop' },
];

export default function StoryBar() {
  return (
    <div className="flex items-center gap-4 overflow-x-auto pb-4 scrollbar-hide no-scrollbar">
      {/* Create Story */}
      <div className="flex flex-col items-center gap-2 flex-shrink-0">
        <div className="w-16 h-24 rounded-2xl border-2 border-dashed border-white/20 flex flex-col items-center justify-center gap-2 hover:border-cyber-cyan cursor-pointer group transition-all">
          <div className="w-8 h-8 rounded-full bg-cyber-cyan/20 text-cyber-cyan flex items-center justify-center font-bold">+</div>
          <span className="text-[10px] text-white/40 font-mono tracking-tighter">STORY</span>
        </div>
      </div>

      {mockStories.map((story, i) => (
        <motion.div 
          key={story.id} 
          whileHover={{ scale: 1.05 }}
          className={`flex-shrink-0 w-16 h-24 rounded-2xl glass p-1 ring-2 cursor-pointer transition-all ${
            i % 2 === 0 ? 'ring-cyber-cyan/50' : 'ring-electric-purple/50'
          }`}
        >
          <div className="w-full h-full rounded-xl bg-neutral-900 overflow-hidden relative border border-white/10">
             <img src={story.avatar} className="w-full h-full object-cover opacity-60" alt={story.user} />
             <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
             <span className="absolute bottom-1 left-1 right-1 text-[8px] font-bold truncate text-white uppercase text-center tracking-tighter">
                {story.user}
             </span>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
