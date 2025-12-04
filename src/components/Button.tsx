
import React from 'react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

import Link from 'next/link';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'secondary' | 'outline';
    size?: 'sm' | 'md' | 'lg';
    href?: string;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant = 'primary', size = 'md', href, ...props }, ref) => {
        const styles = cn(
            'inline-flex items-center justify-center rounded-lg font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-reGreen disabled:pointer-events-none disabled:opacity-50',
            {
                'bg-reGreen text-white hover:bg-reGreen/90': variant === 'primary',
                'bg-reBlue text-white hover:bg-reBlue/90': variant === 'secondary',
                'border-2 border-reBlue text-reBlue hover:bg-reBlue hover:text-white': variant === 'outline',
                'h-9 px-4 text-sm': size === 'sm',
                'h-11 px-8 text-base': size === 'md',
                'h-14 px-10 text-lg': size === 'lg',
            },
            className
        );

        if (href) {
            return (
                <Link href={href} className={styles}>
                    {props.children}
                </Link>
            );
        }

        return (
            <button
                ref={ref}
                className={styles}
                {...props}
            />
        );
    }
);

Button.displayName = 'Button';
