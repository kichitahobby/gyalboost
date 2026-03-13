'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HelpCircle, X, Sparkles, Heart, Zap, MessageCircle } from 'lucide-react';
import { Button } from '@/components/atoms/Button';

export const HelpDialog = () => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <>
            <Button
                variant="secondary"
                size="icon"
                onClick={() => setIsOpen(true)}
                className="w-10 h-10 md:w-12 md:h-12 bg-white/5 border-white/10 hover:bg-white/10"
            >
                <HelpCircle size={24} className="text-foreground/60" />
            </Button>

            <AnimatePresence>
                {isOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
                        {/* Backdrop */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsOpen(false)}
                            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
                        />

                        {/* Content */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            className="relative w-full max-w-lg bg-[#0a0a15] border border-white/10 rounded-[2rem] overflow-hidden gyal-shadow"
                        >
                            {/* Header */}
                            <div className="p-6 bg-gyal text-white flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <Sparkles size={24} />
                                    <h2 className="text-xl font-bold italic tracking-tighter">使い方だお ✨</h2>
                                </div>
                                <button
                                    onClick={() => setIsOpen(false)}
                                    className="p-2 hover:bg-white/10 rounded-full transition-colors"
                                >
                                    <X size={24} />
                                </button>
                            </div>

                            {/* Body */}
                            <div className="p-8 space-y-6 max-h-[70vh] overflow-y-auto custom-scrollbar">
                                <section className="space-y-3">
                                    <div className="flex items-center gap-2 text-gyal-pink font-bold">
                                        <MessageCircle size={20} />
                                        <h3>ギャルとチャット！</h3>
                                    </div>
                                    <p className="text-sm text-foreground/70 leading-relaxed font-medium">
                                        左側（スマホはChatタブ）から、今の気分をギャルにぶつけてみて！何でも全力で肯定してアゲてあげるから安心してね💖
                                    </p>
                                </section>

                                <section className="space-y-3">
                                    <div className="flex items-center gap-2 text-gyal-blue font-bold">
                                        <Zap size={20} />
                                        <h3>ToDoをこなしてデコる！</h3>
                                    </div>
                                    <p className="text-sm text-foreground/70 leading-relaxed font-medium">
                                        やるべきことをリストに追加して、終わったらチェック！タスクを完了するたびに画面がキラキラにデコられていくお✨
                                    </p>
                                </section>

                                <section className="space-y-3">
                                    <div className="flex items-center gap-2 text-gyal-purple font-bold">
                                        <Heart size={20} />
                                        <h3>バイブスを切り替える！</h3>
                                    </div>
                                    <p className="text-sm text-foreground/70 leading-relaxed font-medium">
                                        右上のスイッチで、お相手するギャルの性格を切り替えられるし！あなたの作業に合わせてバイブスを選んでね✌️⤴️⤴️
                                    </p>
                                </section>

                                <div className="pt-4 border-t border-white/5 text-center">
                                    <p className="text-xs font-black text-foreground/40 italic uppercase tracking-widest">
                                        Let's make today high vibes!
                                    </p>
                                </div>
                            </div>

                            {/* Footer Button */}
                            <div className="p-6 pt-0">
                                <Button
                                    variant="primary"
                                    className="w-full"
                                    onClick={() => setIsOpen(false)}
                                >
                                    わかったお！💖
                                </Button>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </>
    );
};
