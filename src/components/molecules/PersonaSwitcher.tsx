'use client';

import { useGyalStore, PERSONA_CONFIGS, Persona } from '@/store/useGyalStore';
import { Button } from '@/components/atoms/Button';

export const PersonaSwitcher = () => {
    const { persona, setPersona } = useGyalStore();

    return (
        <div className="flex gap-2 text-sm font-bold flex-wrap">
            {(Object.keys(PERSONA_CONFIGS) as Persona[]).map((p) => (
                <Button
                    key={p}
                    variant={persona === p ? 'primary' : 'secondary'}
                    size="sm"
                    onClick={() => setPersona(p)}
                >
                    {PERSONA_CONFIGS[p].name}
                </Button>
            ))}
        </div>
    );
};
