import { motion } from 'motion/react';
import { Send, Image as ImageIcon, Mic, Paperclip, MoreVertical, ShieldCheck, Sparkles } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

interface Message {
  id: string;
  sender: 'me' | 'other' | 'ai';
  text: string;
  time: string;
}

export default function ChatRoom() {
  const [msg, setMsg] = useState('');
  const [messages, setMessages] = useState<Message[]>([
    { id: '1', sender: 'other', text: 'Did you see the new AI drop on dupe dobe?', time: '10:02 AM' },
    { id: '2', sender: 'me', text: 'Yeah, the neural-rendering is insane 🚀', time: '10:03 AM' },
    { id: '3', sender: 'other', text: 'We should collab on a story tomorrow.', time: '10:04 AM' },
  ]);
  const [isAiMode, setIsAiMode] = useState(false);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!msg.trim()) return;

    const newMsg: Message = {
      id: Date.now().toString(),
      sender: 'me',
      text: msg,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, newMsg]);
    const currentMsg = msg;
    setMsg('');

    if (isAiMode) {
      setIsTyping(true);
      try {
        const res = await fetch('/api/ai/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            message: currentMsg,
            context: { chatHistory: messages.slice(-5) }
          })
        });
        const data = await res.json();
        
        setIsTyping(false);
        setMessages(prev => [...prev, {
          id: (Date.now() + 1).toString(),
          sender: 'ai',
          text: data.reply || "Neural core unresponsive. Try again, drift-soul.",
          time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }]);
      } catch (err) {
        setIsTyping(false);
        console.error(err);
      }
    }
  };

  return (
    <div className="h-[calc(100vh-180px)] flex flex-col glass rounded-3xl overflow-hidden shadow-2xl border border-white/10">
      {/* Chat Header */}
      <div className="p-4 glass flex items-center justify-between border-b border-white/5 relative bg-[#050508]/40">
        <div className="flex items-center gap-3">
          <div className="relative">
            {isAiMode ? (
              <div className="w-10 h-10 rounded-xl cyber-gradient flex items-center justify-center neon-purple">
                <Sparkles size={20} className="text-black" />
              </div>
            ) : (
              <>
                <img src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=2662&auto=format&fit=crop" className="w-10 h-10 rounded-xl object-cover border border-white/10" />
                <div className="absolute bottom-0 right-0 w-3 h-3 bg-cyber-cyan border-2 border-space-black rounded-full shadow-[0_0_8px_rgba(34,211,238,0.6)]" />
              </>
            )}
          </div>
          <div>
            <h4 className="font-bold text-sm flex items-center gap-2 text-white">
              {isAiMode ? 'DUPE BOT AI' : 'cyber_dex'} 
              {isAiMode ? <Sparkles size={12} className="text-cyber-cyan animate-pulse" /> : <ShieldCheck size={12} className="text-cyber-cyan" />}
            </h4>
            <p className={`text-[9px] font-mono tracking-widest uppercase ${isAiMode ? 'text-electric-purple' : 'text-cyber-cyan'} animate-pulse`}>
              {isAiMode ? 'SYNCHRONIZING...' : 'TRANSMITTING...'}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsAiMode(!isAiMode)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-xl text-[10px] font-bold transition-all border ${
              isAiMode 
              ? 'bg-cyber-cyan/20 border-cyber-cyan text-cyber-cyan neon-cyan' 
              : 'glass border-white/10 text-white/40 hover:text-white'
            }`}
          >
            <Sparkles size={14} /> AI MODE
          </button>
          <button className="text-white/30 hover:text-white"><MoreVertical size={20} /></button>
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 p-5 overflow-y-auto space-y-6 no-scrollbar bg-[#050508]/20">
        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
            <motion.div 
              initial={{ y: 10, opacity: 0, scale: 0.95 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              className={`max-w-[85%] p-4 rounded-2xl relative ${
                m.sender === 'me' 
                ? 'cyber-gradient text-black font-medium rounded-tr-none shadow-xl' 
                : m.sender === 'ai'
                  ? 'glass border-cyber-cyan/30 text-white rounded-tl-none shadow-[0_0_20px_rgba(34,211,238,0.1)]'
                  : 'glass border-white/10 text-gray-200 rounded-tl-none'
              }`}
            >
              {m.sender === 'ai' && <div className="absolute -top-3 -left-3 p-1.5 rounded-lg bg-cyber-cyan/20 border border-cyber-cyan/40 text-cyber-cyan"><Sparkles size={10} /></div>}
              <p className="text-sm leading-relaxed">{m.text}</p>
              <span className={`text-[8px] opacity-40 mt-2 block font-mono tracking-widest uppercase ${m.sender === 'me' ? 'text-black' : ''}`}>{m.time}</span>
            </motion.div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
             <div className="glass p-3 rounded-2xl rounded-tl-none flex gap-1">
                <div className="w-1.5 h-1.5 bg-cyber-cyan rounded-full animate-bounce" />
                <div className="w-1.5 h-1.5 bg-cyber-cyan rounded-full animate-bounce [animation-delay:0.2s]" />
                <div className="w-1.5 h-1.5 bg-cyber-cyan rounded-full animate-bounce [animation-delay:0.4s]" />
             </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-4 glass m-3 rounded-2xl flex items-center gap-3 border border-white/10 bg-[#050508]/60">
        <button className="text-white/20 hover:text-cyber-cyan transition-colors"><Paperclip size={20} /></button>
        <input 
          type="text" 
          value={msg}
          onChange={(e) => setMsg(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
          placeholder={isAiMode ? "Ask Dupe Bot anything..." : "Neural-encrypted message..."}
          className="bg-transparent border-none outline-none flex-1 text-sm text-white placeholder:text-white/10"
        />
        <div className="flex items-center gap-2">
          {!msg ? (
            <>
              <button className="text-white/20 hover:text-glow-pink transition-colors"><Mic size={20} /></button>
              <button className="text-white/20 hover:text-cyber-cyan transition-colors"><ImageIcon size={20} /></button>
            </>
          ) : (
            <button 
              onClick={handleSend}
              className="p-2.5 cyber-gradient rounded-xl text-black shadow-lg hover:scale-105 active:scale-95 transition-all group"
            >
              <Send size={18} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
