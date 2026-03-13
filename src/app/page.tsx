'use client';

import { useState } from 'react';
import { PageHeader } from '@/components/organisms/PageHeader';
import { ChatWindow } from '@/components/organisms/ChatWindow';
import { TodoList } from '@/components/organisms/TodoList';
import { motion } from 'framer-motion';
import { MessageCircle, ListTodo } from 'lucide-react';

export default function Home() {
  const [activeTab, setActiveTab] = useState<'chat' | 'todo'>('chat');

  return (
    <main className="h-[100dvh] overflow-hidden bg-[#050510] text-[#ededed] p-3 md:p-8 lg:p-12 selection:bg-gyal-pink selection:text-white flex flex-col">
      {/* Background Orbs */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-gyal-pink/15 rounded-full blur-[140px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-gyal-blue/15 rounded-full blur-[140px] animate-pulse" />
        <div className="absolute top-[30%] right-[15%] w-[35%] h-[35%] bg-gyal-purple/10 rounded-full blur-[110px] animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto w-full h-full flex flex-col gap-3 md:gap-8 relative z-10 py-1 md:py-4">
        <PageHeader />

        {/* Mobile Tab Switcher */}
        <div className="flex lg:hidden bg-white/5 p-1 rounded-2xl border border-white/10 shrink-0">
          <button
            onClick={() => setActiveTab('chat')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold transition-all text-sm ${activeTab === 'chat' ? 'bg-gyal text-white gyal-shadow' : 'text-foreground/50'
              }`}
          >
            <MessageCircle size={16} />
            Chat
          </button>
          <button
            onClick={() => setActiveTab('todo')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-bold transition-all text-sm ${activeTab === 'todo' ? 'bg-gyal text-white gyal-shadow' : 'text-foreground/50'
              }`}
          >
            <ListTodo size={16} />
            Todo
          </button>
        </div>

        {/* Content Grid */}
        <div className="flex-1 min-h-0 relative">
          <div className="absolute inset-0 grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 overflow-hidden">
            {/* Chat */}
            <motion.div
              initial={false}
              animate={{
                opacity: activeTab === 'chat' ? 1 : 0,
                x: activeTab === 'chat' ? 0 : -20,
              }}
              className={`lg:col-span-5 flex flex-col h-full min-h-0 lg:!opacity-100 lg:!translate-x-0 ${activeTab !== 'chat' ? 'hidden lg:flex' : 'flex'
                }`}
            >
              <ChatWindow />
            </motion.div>

            {/* Todo */}
            <motion.div
              initial={false}
              animate={{
                opacity: activeTab === 'todo' ? 1 : 0,
                x: activeTab === 'todo' ? 0 : 20,
              }}
              className={`lg:col-span-7 flex flex-col h-full min-h-0 lg:!opacity-100 lg:!translate-x-0 ${activeTab !== 'todo' ? 'hidden lg:flex' : 'flex'
                }`}
            >
              <TodoList />
            </motion.div>
          </div>
        </div>

        {/* Footer info */}
        <div className="flex items-center justify-between border-t border-white/5 pt-2 shrink-0">
          <p className="text-[8px] md:text-[10px] uppercase font-black tracking-widest opacity-30">
            GYAL SUPPORT &copy; 2026
          </p>
          <p className="text-[8px] md:text-[10px] uppercase font-black tracking-widest opacity-30">
            Vibe check: <span className="text-gyal-pink">Verified</span> ✨
          </p>
        </div>
      </div>
    </main>
  );
}
