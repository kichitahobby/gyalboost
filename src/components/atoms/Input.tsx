'use client';

import { cn } from '@/lib/utils';
import { InputHTMLAttributes, forwardRef } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> { }

export const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ className, ...props }, ref) => {
        return (
            <input
                ref={ref}
                className={cn(
                    "w-full bg-white/10 border-none rounded-2xl py-3 px-4 outline-none focus:ring-2 focus:ring-gyal-pink placeholder:text-foreground/50 text-foreground transition-all",
                    className
                )}
                {...props}
            />
        );
    }
);

Input.displayName = 'Input';
