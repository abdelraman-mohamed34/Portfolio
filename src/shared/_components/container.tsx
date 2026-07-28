import React, { HTMLAttributes, ReactNode } from 'react';

interface ContainerProps extends HTMLAttributes<HTMLElement> {
    children?: ReactNode;
    className?: string;
    id?: string;
}

function Container({ children, className = '', id, ...props }: ContainerProps) {
    return (
        <main
            id={id}
            className={`w-full flex flex-col justify-center items-center py-20 md:py-28 ${className}`}
            {...props}
        >
            {children}
        </main>
    );
}

export default React.memo(Container);