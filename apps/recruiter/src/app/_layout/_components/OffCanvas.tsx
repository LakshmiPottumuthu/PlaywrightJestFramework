import React from 'react';

interface OffCanvasProps {
    isOpen?: boolean;
    side?: 'left' | 'right';
    children: React.ReactNode;
    ref?: React.RefObject<HTMLDivElement | null>;
}

const OffCanvas: React.FC<OffCanvasProps> = ({ isOpen, side = 'right', children, ref }) => {
    const sideClasses = side === 'left' ? 'left-0' : 'right-0';
    const translateClass =
        side === 'left'
            ? isOpen
                ? 'translate-x-0'
                : '-translate-x-full'
            : isOpen
              ? 'translate-x-0'
              : 'translate-x-full';

    return (
        <div
            ref={ref}
            className={`fixed top-16 ${sideClasses} bg-surface-primary z-50 h-full w-80 transform shadow-xl transition-transform duration-300 ease-in-out ${translateClass} overflow-y-auto`}
        >
            {children}
        </div>
    );
};

OffCanvas.displayName = 'OffCanvas';

export default OffCanvas;
