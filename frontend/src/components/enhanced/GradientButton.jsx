import React from 'react';
import { cn } from '@/lib/utils';

export const GradientButton = ({ children, className, variant = 'primary', ...props }) => {
    const variants = {
        primary: 'bg-primary text-white hover:bg-primary/90 shadow-md shadow-primary/20',
        secondary: 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50',
        outline: 'bg-transparent text-primary border border-primary hover:bg-primary/5',
        ghost: 'bg-transparent text-slate-500 hover:bg-slate-100',
    };

    return (
        <button
            className={cn(
                'px-4 py-2 rounded-lg font-medium transition-all duration-200 active:scale-[0.98] disabled:opacity-50 disabled:pointer-events-none flex items-center justify-center gap-2',
                variants[variant],
                className
            )}
            {...props}
        >
            {children}
        </button>
    );
};
