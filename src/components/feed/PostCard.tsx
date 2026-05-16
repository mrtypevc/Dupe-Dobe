import { Post, User } from '../types';
import { motion } from 'motion/react';
import { Heart, MessageCircle, Share2, MoreHorizontal, Sparkles } from 'lucide-react';

interface PostCardProps {
  post: Post;
  user: User;
}

export default function PostCard({ post, user }: PostCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="glass rounded-3xl overflow-hidden mb-6 border-white/5 hover:border-cyber-cyan/30 transition-all group relative"
      id={`post-${post.id}`}
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-cyber-cyan/5 rounded-full blur-[60px] pointer-events-none"></div>
      
      {/* Header */}
      <div className="p-5 flex items-center justify-between relative z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl overflow-hidden shadow-lg neon-purple">
            <img src={user.photoURL} alt={user.username} className="w-full h-full object-cover" />
          </div>
          <div>
            <h3 className="font-bold text-sm text-white flex items-center gap-2">
              {user.displayName}
              {user.isCreator && <span className="text-[8px] uppercase px-1 py-0.5 bg-cyber-cyan/20 text-cyber-cyan rounded border border-cyber-cyan/30">PRO</span>}
            </h3>
            <p className="text-[10px] text-white/40 font-mono tracking-wider">via {post.type === 'ai-generated' ? 'AI-Render Engine' : 'Neural Link'}</p>
          </div>
        </div>
        <button className="text-white/30 hover:text-white transition-colors">
          <MoreHorizontal size={20} />
        </button>
      </div>

      {/* Media Content */}
      <div className="relative aspect-video w-full bg-neutral-900 border-y border-white/5 overflow-hidden">
        {post.type === 'video' ? (
          <video src={post.contentUrl} className="w-full h-full object-cover" controls={false} autoPlay loop muted />
        ) : (
          <img 
            src={post.contentUrl} 
            alt={post.caption} 
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
          />
        )}
        
        <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between pointer-events-none">
          <div className="flex-1 drop-shadow-2xl">
             <div className="flex gap-2 mb-2">
                {post.tags.slice(0, 2).map(tag => (
                  <span key={tag} className="px-2 py-0.5 bg-black/40 backdrop-blur-md rounded text-[9px] text-white/60 border border-white/10 uppercase tracking-tighter">#{tag}</span>
                ))}
             </div>
          </div>
          <div className="flex flex-col gap-3 items-center pointer-events-auto">
             <button className="p-3 glass rounded-full neon-cyan hover:scale-110 active:scale-90 transition-all">
               <Heart size={20} className="text-cyber-cyan fill-cyber-cyan/10" />
             </button>
             <button className="p-3 glass rounded-full hover:bg-white/10 transition-all">
               <MessageCircle size={20} className="text-white/60" />
             </button>
          </div>
        </div>
      </div>

      {/* Footer Info */}
      <div className="p-5">
        <div className="flex items-center gap-4 mb-3">
          <div className="flex -space-x-2">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="w-6 h-6 rounded-full border border-space-black bg-neutral-800" />
            ))}
          </div>
          <span className="text-[10px] text-white/40 font-mono tracking-tight">+{post.likesCount.toLocaleString()} connected souls reacting</span>
        </div>
        
        <p className="text-sm text-white/80 leading-relaxed font-medium">
          {post.caption}
        </p>
      </div>
    </motion.div>
  );
}
