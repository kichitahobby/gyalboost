'use client';

import { useState } from 'react';
import { useGyalStore, PERSONA_CONFIGS } from '@/store/useGyalStore';
import { Plus, Star, Sparkles, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { TodoItem } from '@/components/molecules/TodoItem';
import { Button } from '@/components/atoms/Button';
import { Input } from '@/components/atoms/Input';

export const TodoList = () => {
    const { tasks, addTask, toggleTask, deleteTask, decoLevel, addMessage, persona } = useGyalStore();
    const [input, setInput] = useState('');

    const handleAddTask = () => {
        if (!input.trim()) return;
        addTask(input);
        setInput('');
    };

    const handleToggle = (id: string) => {
        const task = tasks.find(t => t.id === id);
        toggleTask(id);

        if (task && !task.completed) {
            setTimeout(() => {
                const config = PERSONA_CONFIGS[persona];
                const randomPraise = config.praiseSentences[Math.floor(Math.random() * config.praiseSentences.length)];
                const formattedPraise = randomPraise.replace('{task}', task.content);
                addMessage(formattedPraise, 'gyal');
            }, 500);
        }
    };

    return (
        <div className="flex flex-col h-full bg-white/10 rounded-3xl gyal-glass gyal-shadow overflow-hidden p-4 md:p-6 relative group/todo">
            {/* Decorations based on decoLevel */}
            <AnimatePresence>
                {Array.from({ length: Math.min(decoLevel, 10) }).map((_, i) => (
                    <motion.div
                        key={`deco-${i}`}
                        initial={{ opacity: 0, scale: 0, rotate: -45 }}
                        animate={{ opacity: 0.6, scale: 1, rotate: 0 }}
                        className="absolute pointer-events-none text-gyal-pink/40"
                        style={{
                            top: `${Math.random() * 90}%`,
                            left: `${Math.random() * 90}%`,
                        }}
                    >
                        {i % 2 === 0 ? <Sparkles size={32} /> : <Star size={32} className="fill-current" />}
                    </motion.div>
                ))}
            </AnimatePresence>

            <div className="mb-6 relative z-10 flex items-start justify-between">
                <div>
                    <h2 className="text-3xl font-black text-gradient mb-1 flex items-center gap-2 italic tracking-tighter">
                        Todo List <Zap className="text-gyal-purple fill-gyal-purple animate-pulse" size={24} />
                    </h2>
                    <p className="text-xs font-bold uppercase tracking-widest text-foreground/50">
                        Keep it high vibes! あんたなら余裕 ✨
                    </p>
                </div>
            </div>

            {/* Input Group */}
            <div className="flex gap-2 mb-6 relative z-10">
                <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAddTask()}
                    placeholder="新しいタスクだお... ✨"
                    className="bg-white/5 border border-white/10 focus:border-gyal-pink"
                />
                <Button
                    onClick={handleAddTask}
                    size="icon"
                    className="rounded-2xl h-12 w-12 flex-shrink-0 shadow-lg"
                    variant="pop"
                >
                    <Plus size={24} />
                </Button>
            </div>

            {/* Tasks List */}
            <div className="flex-1 overflow-y-auto space-y-3 relative z-10 pr-2 custom-scrollbar">
                <AnimatePresence mode="popLayout">
                    {tasks.length === 0 ? (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 0.5 }}
                            className="h-full flex flex-col items-center justify-center text-center p-8 border-2 border-dashed border-white/5 rounded-3xl"
                        >
                            <Sparkles className="mb-4 text-gyal-blue" size={48} />
                            <p className="text-sm font-bold">タスク追加してアゲてこ！🔥</p>
                        </motion.div>
                    ) : (
                        tasks.map((task) => (
                            <TodoItem
                                key={task.id}
                                task={task}
                                onToggle={handleToggle}
                                onDelete={deleteTask}
                            />
                        ))
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};
