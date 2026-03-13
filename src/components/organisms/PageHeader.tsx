'use client';

import { motion } from 'framer-motion';
import { PersonaSwitcher } from '@/components/molecules/PersonaSwitcher';
import { HelpDialog } from '@/components/molecules/HelpDialog';

export const PageHeader = () => {
    return (
        <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col md:flex-row md:items-end justify-between gap-3 md:gap-6"
        >
            <div className="space-y-1">
                <div className="flex items-center gap-2 md:gap-3">
                    <h1 className="text-3xl md:text-6xl font-black text-gradient tracking-tighter italic leading-none">
                        GYAL SUPPORT
                    </h1>
                </div>
                <p className="text-foreground/60 font-medium text-[10px] md:text-base uppercase tracking-widest leading-none">
                    Vibe: <span className="text-gyal-pink">Ageru⤴️</span> 💖✨
                </p>
            </div>

            <div className="flex items-center gap-3">
                <div className="flex flex-col gap-1 md:gap-2">
                    <p className="hidden md:block text-[10px] font-black uppercase tracking-widest text-foreground/40 text-left md:text-right">
                        Switch Vibes
                    </p>
                    <PersonaSwitcher />
                </div>
                <div className="mt-2 md:mt-0">
                    <HelpDialog />
                </div>
            </div>
        </motion.div>
    );
};
