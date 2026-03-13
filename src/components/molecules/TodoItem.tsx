'use client';

import { Task } from '@/store/useGyalStore';
import { cn } from '@/lib/utils';
import { Check, Trash2 } from 'lucide-react';
import { motion } from 'framer-motion';

interface TodoItemProps {
    task: Task;
    onToggle: (id: string) => void;
    onDelete: (id: string) => void;
}

export const TodoItem = ({ task, onToggle, onDelete }: TodoItemProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className={cn(
                "group flex items-center gap-3 p-4 rounded-2xl transition-all border border-white/10",
                task.completed ? "bg-white/5 opacity-60" : "bg-white/20 hover:bg-white/30"
            )}
        >
            <button
                onClick={() => onToggle(task.id)}
                className={cn(
                    "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all flex-shrink-0",
                    task.completed
                        ? "bg-gyal-pink border-gyal-pink text-white"
                        : "border-white/30 hover:border-gyal-pink shadow-inner"
                )}
            >
                {task.completed && <Check size={14} strokeWidth={4} />}
            </button>

            <span className={cn(
                "flex-1 text-sm font-medium",
                task.completed && "line-through text-foreground/50"
            )}>
                {task.content}
            </span>

            <button
                onClick={() => onDelete(task.id)}
                className="opacity-0 group-hover:opacity-100 p-2 hover:bg-red-500/20 rounded-xl text-red-500 transition-all flex-shrink-0"
            >
                <Trash2 size={18} />
            </button>
        </motion.div>
    );
};
