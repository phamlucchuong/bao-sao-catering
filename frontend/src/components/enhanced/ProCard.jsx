import React from 'react';
import { cn } from '@/lib/utils';

export const ProCard = ({ children, title, description, actions, className, onClick }) => {
    return (
        <div onClick={onClick} className={cn("bg-surface border border-slate-200 rounded-xl shadow-sm overflow-hidden", className)}>
            {(title || actions) && (
                <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                    <div>
                        {title && <h3 className="text-lg font-semibold text-slate-800">{title}</h3>}
                        {description && <p className="text-sm text-slate-500 mt-0.5">{description}</p>}
                    </div>
                    {actions && <div className="flex items-center gap-2">{actions}</div>}
                </div>
            )}
            <div className="p-6">
                {children}
            </div>
        </div>
    );
};
