'use client';

import { useState } from 'react';
import { Send } from 'lucide-react';
import { Input } from '@/components/atoms/Input';
import { Button } from '@/components/atoms/Button';

interface ChatInputProps {
    onSend: (content: string) => void;
}

export const ChatInput = ({ onSend }: ChatInputProps) => {
    const [input, setInput] = useState('');

    const handleSend = () => {
        if (!input.trim()) return;
        onSend(input);
        setInput('');
    };

    return (
        <div className="p-4 bg-white/5 border-t border-white/10">
            <div className="relative flex items-center gap-2">
                <Input
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="ギャルに話しかけてね... ✨"
                    className="pr-14"
                />
                <Button
                    onClick={handleSend}
                    size="icon"
                    className="absolute right-2"
                >
                    <Send size={20} />
                </Button>
            </div>
        </div>
    );
};
