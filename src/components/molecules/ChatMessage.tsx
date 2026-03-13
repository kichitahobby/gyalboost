'use client';

import { Message } from '@/store/useGyalStore';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface ChatMessageProps {
    message: Message;
}

export const ChatMessage = ({ message }: ChatMessageProps) => {
    const isUser = message.role === 'user';

    return (
        <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.2 }}
            className={cn(
                "max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed",
                isUser
                    ? "ml-auto bg-gyal-blue text-white rounded-tr-none shadow-lg"
                    : "mr-auto bg-white/20 text-foreground rounded-tl-none border border-white/20 backdrop-blur-sm shadow-md"
            )}
        >
            {message.content}
        </motion.div>
    );
};
