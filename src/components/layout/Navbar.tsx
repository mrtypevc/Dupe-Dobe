import { motion } from 'motion/react';
import { Home, Search, PlusSquare, MessageCircle, User } from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { icon: Home, label: 'Feed', id: 'home' },
  { icon: Search, label: 'Explore', id: 'explore' },
  { icon: PlusSquare, label: 'Create', id: 'create' },
  { icon: MessageCircle, label: 'Chats', id: 'chats' },
  { icon: User, label: 'Profile', id: 'profile' },
];

interface NavbarProps {
  active: string;
  onNavigate: (id: string) => void;
}

export default function Navbar({ active, onNavigate }: NavbarProps) {
  return (
    <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-md">
      <div className="glass px-8 py-4 rounded-3xl flex items-center justify-between shadow-2xl border border-white/10 relative">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = active === item.id;
          const isMid = item.id === 'create';
          
          if (isMid) {
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className="w-12 h-12 rounded-full cyber-gradient flex items-center justify-center -mt-12 shadow-2xl border-4 border-space-black transform hover:scale-110 active:scale-95 transition-all cursor-pointer neon-cyan"
                id={`nav-${item.id}`}
              >
                <Icon size={24} className="text-black" strokeWidth={3} />
              </button>
            );
          }

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className="flex flex-col items-center gap-1 group transition-all duration-300"
              id={`nav-${item.id}`}
            >
              <div className={`p-2 rounded-xl transition-all duration-300 ${
                isActive ? 'bg-white/10 text-cyber-cyan' : 'text-white/40 group-hover:text-white'
              }`}>
                <Icon size={20} />
              </div>
              <span className={`text-[8px] uppercase tracking-tighter transition-opacity ${
                isActive ? 'opacity-100 font-bold text-cyber-cyan' : 'opacity-40 group-hover:opacity-80'
              }`}>
                {item.label}
              </span>
              {isActive && (
                <motion.div
                  layoutId="active-nav-glow"
                  className="absolute inset-0 bg-cyber-cyan/5 blur-xl -z-10 rounded-full"
                />
              )}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
