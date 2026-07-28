import React, { HTMLAttributes, ReactNode } from 'react';

interface ContentProps extends HTMLAttributes<HTMLHeadingElement> {
    children?: ReactNode;
    className?: string;
}

function Content({ children, className = '', ...props }: ContentProps) {
    return (
        <section className={`min-h-[500px] h-auto w-full rounded-lg ${className}`}>
            {children}
        </section>
    );
}

export default React.memo(Content);