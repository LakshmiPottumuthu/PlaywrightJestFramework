import { useEffect, useMemo, useState } from 'react';

export type DeviceTypeT = 'mobile' | 'desktop' | 'tablet' | 'tabletPortrait' | 'mobilePortrait';

const useResizeDevice = () => {
    const [isClient, setIsClient] = useState(false);
    const [windowWidth, setWindowWidth] = useState<number>(0);
    const [windowHeight, setWindowHeight] = useState<number>(0);
    const [deviceType, setDeviceType] = useState<DeviceTypeT>('desktop');

    const [isMobile, setIsMobile] = useState(false);
    const [orientation, setOrientation] = useState<{ isPortrait: boolean; isLandscape: boolean }>({
        isPortrait: false,
        isLandscape: false,
    });

    useEffect(() => {
        setIsClient(true);
        setWindowWidth(window.innerWidth);
        setWindowHeight(window.innerHeight);
        setDeviceType(window.innerWidth > 1024 ? 'desktop' : 'tablet');
    }, []);

    useEffect(() => {
        const handleResize = () => {
            const width = window.innerWidth;
            const height = window.innerHeight;
            setWindowWidth(width);
            setWindowHeight(height);

            const getDeviceType = (): DeviceTypeT => {
                switch (true) {
                    case width < 480:
                        return 'mobilePortrait';
                    case width <= 640:
                        return 'mobile';
                    case width <= 768:
                        return 'tabletPortrait';
                    case width <= 1024:
                        return 'tablet';
                    case width > 1024:
                        return 'desktop';
                    default:
                        return 'desktop';
                }
            };
            const deviceTypeVal = getDeviceType();
            const isPortrait = height >= width && deviceTypeVal !== 'desktop';
            const isLandscape = height < width && deviceTypeVal !== 'desktop';

            setDeviceType(deviceTypeVal);
            setOrientation({
                isPortrait,
                isLandscape: isLandscape,
            });
        };

        // Set initial values (if window exists)
        if (isClient) handleResize();

        // Add event listener
        window.addEventListener('resize', handleResize);

        // Cleanup
        return () => window.removeEventListener('resize', handleResize);
    }, [isClient]);

    useEffect(() => {
        if (typeof navigator === 'undefined') return;
        const userAgent = navigator.userAgent;

        const mobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(userAgent);
        setIsMobile(mobile);
    }, []);

    const isMobileOrTablet = useMemo(() => deviceType !== 'desktop', [deviceType]);
    const isMobilePortrait = deviceType === 'mobilePortrait' || isMobile;
    const isTabletPortrait = deviceType === 'tabletPortrait' || isMobile;

    const isClickable = useMemo(
        () => deviceType === 'desktop' || (isClient ? false : !isMobile),
        [deviceType, isClient, isMobile]
    );

    // convenience booleans for backwards compatibility
    const isPortrait = orientation?.isPortrait ?? false;
    const isLandscape = orientation?.isLandscape ?? false;

    return {
        deviceType,
        windowWidth,
        windowHeight,
        isMobile,
        orientation,
        isPortrait,
        isLandscape,
        isMobileOrTablet,
        isMobilePortrait,
        isTabletPortrait,
        isClickable,
        isClient,
    };
};

export { useResizeDevice };
