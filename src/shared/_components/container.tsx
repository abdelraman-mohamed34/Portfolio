import React, { HTMLAttributes, ReactNode } from 'react';

interface ContainerProps extends HTMLAttributes<HTMLElement> {
    children?: ReactNode;
    className?: string;
    id?: string;
}

function Container({ children, className = '', id, ...props }: ContainerProps) {
    return (
        <section
            id={id}
            className={`w-full flex flex-col justify-center items-center py-20 md:py-28 lg:px-0 px-5 ${className}`}
            {...props}
        >
            {children}
        </section>
    );
}

export default React.memo(Container);