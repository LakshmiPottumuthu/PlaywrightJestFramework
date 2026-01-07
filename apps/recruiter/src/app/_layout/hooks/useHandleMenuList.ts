import { useCallback, useEffect, useRef, useState } from 'react';

import { useResizeDevice } from '@/hooks/useResizeDevice';

export function useHandleMenuList() {
    const { deviceType } = useResizeDevice();
    const [isOpen, setIsOpen] = useState(false);
    const ref = useRef<HTMLDivElement>(null);
    const toggleButtonRef = useRef<HTMLDivElement>(null);

    const open = useCallback(() => {
        setIsOpen(true);
    }, []);

    const close = useCallback(() => {
        setIsOpen(false);
    }, []);

    const toggleMenu = useCallback(() => {
        setIsOpen((prev) => !prev);
    }, []);

    useEffect(() => {
        if (!isOpen) return;

        const handleOutsideClick = (event: MouseEvent) => {
            const target = event.target as Node;

            if (
                ref.current &&
                !ref.current.contains(target as Node) &&
                toggleButtonRef.current &&
                !toggleButtonRef.current.contains(target)
            ) {
                close();
            }
        };

        document.addEventListener('mousedown', handleOutsideClick);

        return () => {
            document.removeEventListener('mousedown', handleOutsideClick);
        };
    }, [close, isOpen]);

    useEffect(() => {
        if (deviceType === 'desktop') {
            close();
        }
    }, [close, deviceType]);

    return { open, close, isOpen, ref, toggleMenu, toggleButtonRef };
}
