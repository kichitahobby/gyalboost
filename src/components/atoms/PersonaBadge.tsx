'use client';

import { useGyalStore, Persona, PERSONA_CONFIGS } from '@/store/useGyalStore';
import { cn } from '@/lib/utils';

export const PersonaBadge = () => {
    const { persona } = useGyalStore();
    return (
        <span className="px-3 py-1 bg-gyal/20 text-gyal-pink rounded-full border border-gyal-pink/20 text-xs font-bold">
            Mode: {PERSONA_CONFIGS[persona].name}
        </span>
    );
};
