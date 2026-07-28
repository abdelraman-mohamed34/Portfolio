import React, { HTMLAttributes, ReactNode } from 'react';

interface HeaderProps extends HTMLAttributes<HTMLHeadingElement> {
    children: ReactNode;
    subtitle?: string;
    className?: string;
}

function H1({ children, subtitle, className = '', ...props }: HeaderProps) {
    return (
        <div className="w-full flex flex-col justify-center items-center gap-2 pb-10 text-center">
            <h1 className={`text-4xl font-bold ${className}`} {...props}>
                {children}
            </h1>
            {subtitle && (
                <p className="text-neutral-400 text-sm md:text-base max-w-xl font-normal">
                    {subtitle}
                </p>
            )}
        </div>
    );
}

export default React.memo(H1);