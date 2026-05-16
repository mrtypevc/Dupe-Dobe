import Header from './Header';
import Navbar from './Navbar';
import { ReactNode } from 'react';

interface MainLayoutProps {
  children: ReactNode;
  activeNav: string;
  onNavigate: (id: string) => void;
}

export default function MainLayout({ children, activeNav, onNavigate }: MainLayoutProps) {
  return (
    <div className="min-h-screen bg-space-black pb-24">
      <Header />
      <main className="max-w-7xl mx-auto px-4 py-6">
        {children}
      </main>
      <Navbar active={activeNav} onNavigate={onNavigate} />
      
      {/* Decorative Light Effects */}
      <div className="fixed -bottom-20 -left-20 w-[400px] h-[400px] bg-electric-purple/10 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="fixed top-0 right-0 w-[500px] h-[500px] bg-cyber-cyan/5 rounded-full blur-[150px] pointer-events-none -z-10" />
    </div>
  );
}
