import { useState, useEffect } from 'react';
import MainLayout from './components/layout/MainLayout';
import StoryBar from './components/feed/StoryBar';
import PostCard from './components/feed/PostCard';
import ExplorePage from './pages/ExplorePage';
import ChatInterface from './pages/ChatInterface';
import ProfilePage from './pages/ProfilePage';
import { Post, User } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, LogIn } from 'lucide-react';
import { useFirebase } from './context/FirebaseContext';
import { auth, googleProvider, db, handleFirestoreError, OperationType } from './services/firebase';
import { signInWithPopup } from 'firebase/auth';
import { collection, query, orderBy, onSnapshot, limit } from 'firebase/firestore';

// Mock Data for Initial Launch
const MOCK_USER: User = {
  id: 'me',
  username: 'dupdot_founder',
  displayName: 'Dupdot Founder',
  photoURL: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=2662&auto=format&fit=crop',
  socialScore: 9942,
  followersCount: 1200000,
  followingCount: 42,
  isCreator: true,
  badgeIds: ['early-adopter', 'verified-bot'],
};

export default function App() {
  const { user } = useFirebase();
  const [activeTab, setActiveTab] = useState('home');
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    if (!user) return;

    // Real-time listener for posts
    const q = query(collection(db, 'posts'), orderBy('createdAt', 'desc'), limit(15));
    const unsubscribe = onSnapshot(q, 
      (snapshot) => {
        const fetchedPosts = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Post));
        setPosts(fetchedPosts);
      },
      (error) => {
        // If it fails (e.g. no collection yet), it's handled by rules or empty state
        console.warn('Firestore posts fetch error (might be empty):', error);
      }
    );

    return () => unsubscribe();
  }, [user]);

  const handleLogin = async () => {
    try {
      await signInWithPopup(auth, googleProvider);
    } catch (err) {
      console.error(err);
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-space-black flex flex-col items-center justify-center p-6 text-center">
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="w-24 h-24 mb-6 rounded-3xl overflow-hidden shadow-2xl shadow-electric-purple/40"
        >
          <img src="/image_0.png" alt="dupe dobe logo" className="w-full h-full object-cover" />
        </motion.div>
        <h1 className="text-4xl font-bold tracking-tighter mb-2 text-white">dupe <span className="text-cyber-cyan text-glow">dobe</span></h1>
        <p className="text-gray-500 mb-12 max-w-xs font-medium uppercase tracking-widest text-[10px]">The Future of Social Interaction</p>
        
        <button 
          onClick={handleLogin}
          className="glass-dark px-8 py-4 rounded-2xl flex items-center gap-3 border border-white/10 hover:border-cyber-cyan/50 transition-all font-bold group text-white"
        >
          <LogIn size={20} className="text-cyber-cyan group-hover:rotate-12 transition-transform" />
          <span>INITIALIZE NEURAL LINK</span>
        </button>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <motion.div 
            key="home" 
            initial={{ opacity: 0, x: -20 }} 
            animate={{ opacity: 1, x: 0 }} 
            exit={{ opacity: 0, x: 20 }}
            className="max-w-md mx-auto"
          >
            <StoryBar />
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-sm font-bold uppercase tracking-[0.2em] text-gray-500">For You</h2>
                <div className="flex gap-4">
                   <button className="text-[10px] font-bold text-cyber-cyan border-b border-cyber-cyan p-1">VIBE</button>
                   <button className="text-[10px] font-bold text-gray-600 hover:text-white transition-colors p-1">LIVE</button>
                </div>
              </div>
              
              {posts.length > 0 ? (
                posts.map(post => (
                  <PostCard key={post.id} post={post} user={MOCK_USER} />
                ))
              ) : (
                <div className="text-center py-24 glass rounded-3xl border border-white/5">
                  <Sparkles className="mx-auto mb-4 text-cyber-cyan animate-pulse" size={40} />
                  <p className="text-gray-400 font-mono text-[10px] uppercase tracking-[0.3em]">Neural Feed Empty</p>
                  <p className="text-gray-600 text-[8px] mt-2 font-mono">BROADCAST THE FIRST PULSE</p>
                </div>
              )}
            </div>
          </motion.div>
        );
      case 'explore':
        return <ExplorePage key="explore" />;
      case 'chats':
        return <ChatInterface key="chats" />;
      case 'profile':
        return <ProfilePage key="profile" />;
      default:
        return <div className="text-center text-gray-500 mt-20">Coming Soon in v2.6</div>;
    }
  };

  return (
    <MainLayout activeNav={activeTab} onNavigate={setActiveTab}>
      <AnimatePresence mode="wait">
        {renderContent()}
      </AnimatePresence>

      {/* Floating AI Bubble */}
      <motion.button 
        whileHover={{ scale: 1.1, rotate: 10 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-32 right-6 w-14 h-14 bg-gradient-to-tr from-cyber-cyan to-electric-purple rounded-2xl flex items-center justify-center shadow-2xl shadow-cyber-cyan/20 group z-30"
      >
         <Sparkles className="text-white group-hover:scale-125 transition-transform" />
         <div className="absolute -top-1 -right-1 w-4 h-4 bg-glow-pink rounded-full border-2 border-space-black animate-bounce" />
      </motion.button>
    </MainLayout>
  );
}
