'use client';

import { useRef, useEffect } from 'react';
import { useGyalStore, PERSONA_CONFIGS } from '@/store/useGyalStore';
import { Heart, Sparkles } from 'lucide-react';
import { AnimatePresence } from 'framer-motion';
import { ChatMessage } from '@/components/molecules/ChatMessage';
import { ChatInput } from '@/components/molecules/ChatInput';

export const ChatWindow = () => {
    const { messages, addMessage, persona } = useGyalStore();
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = (content: string) => {
        addMessage(content, 'user');

        // Mock AI Response
        setTimeout(() => {
            const responses = [
                'マ〜ジでそれな！✨あんた、分かってるじゃん💖',
                'さすがウチの相棒！天才すぎ⤴️⤴️',
                '無理しすぎんなよ？あんたがハッピーなのが一番だし！✨✌️',
                'アゲアゲで行こうぜ！🔥💖',
            ];
            const randomResponse = responses[Math.floor(Math.random() * responses.length)];
            addMessage(randomResponse, 'gyal');
        }, 1000);
    };

    return (
        <div className="flex flex-col h-full bg-white/10 rounded-3xl gyal-glass gyal-shadow overflow-hidden group/chat">
            {/* Header */}
            <div className="p-4 bg-gyal text-white flex items-center justify-between border-b border-white/10">
                <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full border-2 border-white/30 overflow-hidden bg-white/10 shadow-lg flex-shrink-0 group-hover/chat:scale-110 transition-transform duration-300">
                        <img
                            src={PERSONA_CONFIGS[persona].avatarUrl}
                            alt={PERSONA_CONFIGS[persona].name}
                            className="w-full h-full object-cover"
                        />
                    </div>
                    <div>
                        <h2 className="font-bold text-lg tracking-tight leading-none mb-1">
                            {PERSONA_CONFIGS[persona].name} AI
                        </h2>
                        <div className="flex items-center gap-1.5 leading-none">
                            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                            <p className="text-[10px] uppercase font-bold tracking-widest opacity-80">
                                Online | アゲアゲだお ✨
                            </p>
                        </div>
                    </div>
                </div>
                <Sparkles className="animate-float text-white/50" size={20} />
            </div>

            {/* Messages */}
            <div
                ref={scrollRef}
                className="flex-1 overflow-y-auto p-4 space-y-4 scroll-smooth custom-scrollbar"
            >
                <div className="flex flex-col gap-4">
                    <AnimatePresence>
                        {messages.map((msg) => (
                            <ChatMessage key={msg.id} message={msg} />
                        ))}
                    </AnimatePresence>
                </div>
            </div>

            {/* Input */}
            <ChatInput onSend={handleSend} />
        </div>
    );
};
