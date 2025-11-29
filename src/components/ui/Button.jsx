import React from 'react';
import { cn } from '../../lib/utils';

const Button = React.forwardRef(({ className, variant = 'primary', size = 'md', ...props }, ref) => {
    const variants = {
        primary: 'bg-primary text-white hover:bg-blue-600',
        secondary: 'bg-secondary text-white hover:bg-emerald-600',
        outline: 'border border-gray-300 bg-transparent hover:bg-gray-100 text-gray-700',
        ghost: 'bg-transparent hover:bg-gray-100 text-gray-700',
        danger: 'bg-orange-500 text-white hover:bg-orange-600',
    };

    const sizes = {
        sm: 'h-8 px-3 text-sm',
        md: 'h-10 px-4 py-2',
        lg: 'h-12 px-8 text-lg',
    };

    return (
        <button
            ref={ref}
            className={cn(
                'inline-flex items-center justify-center rounded-md font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50',
                variants[variant],
                sizes[size],
                className
            )}
            {...props}
        />
    );
});

Button.displayName = "Button";
export { Button };
