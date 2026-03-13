'use client';

import { cn } from '@/lib/utils';
import { ButtonHTMLAttributes, forwardRef } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'pop';
    size?: 'sm' | 'md' | 'lg' | 'icon';
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', ...props }, ref) => {
        const variants = {
            primary: 'bg-gyal text-white gyal-shadow hover:scale-105 active:scale-95',
            secondary: 'bg-white/10 text-white border border-white/10 hover:bg-white/20',
            ghost: 'bg-transparent hover:bg-white/10 text-foreground',
            pop: 'bg-gyal-pop text-white hover:scale-105 active:scale-95',
        };

        const sizes = {
            sm: 'px-3 py-1.5 text-xs font-bold rounded-full',
            md: 'px-6 py-3 text-sm font-bold rounded-full',
            lg: 'px-8 py-4 text-base font-bold rounded-3xl',
            icon: 'p-2 rounded-full',
        };

        return (
            <button
                ref={ref}
                className={cn(
                    'transition-transform duration-200 flex items-center justify-center gap-2 outline-none disabled:opacity-50 disabled:pointer-events-none',
                    variants[variant],
                    sizes[size],
                    className
                )}
                {...props}
            />
        );
    }
);

Button.displayName = 'Button';
