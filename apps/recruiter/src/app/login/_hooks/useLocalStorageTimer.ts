import { useEffect, useRef } from 'react';

import { useAuthStoreLocalPersist } from '@/_store/auth/authStore';

const useLocalStorageTimer = ({
    isCountDownRunning,
    secondsLeft,
    initialSeconds = 60,
}: {
    isCountDownRunning: boolean;
    secondsLeft: number;
    initialSeconds?: number;
}) => {
    const { setCurrentTimeMilliseconds, currentTimeMilliseconds, setIsTimerActive, setTimerCount } =
        useAuthStoreLocalPersist();

    const isCountDownRunningCopy = useRef<Date | null>(null);
    const isSaved = useRef<boolean>(false);
    const hasPushedInitialTime = useRef<boolean>(false);

    // Push the current timestamp once when the component mounts (if countdown is running)
    useEffect(() => {
        if (hasPushedInitialTime.current) return;

        isCountDownRunningCopy.current = isCountDownRunning ? new Date() : null;
        if (isCountDownRunningCopy.current) {
            setCurrentTimeMilliseconds(isCountDownRunningCopy.current);
            hasPushedInitialTime.current = true;
            console.log('Pushed initial countdown timestamp', isCountDownRunningCopy.current.getTime());
        }
        // If not running, don't push anything (null is a no-op in the setter)
    }, [isCountDownRunning, setCurrentTimeMilliseconds]);

    // When there are two timestamps saved and the countdown is running, compute elapsed once
    useEffect(() => {
        if (isSaved.current) return;
        if (currentTimeMilliseconds.length < 2) return;

        isSaved.current = true;
        const oldDate = currentTimeMilliseconds[currentTimeMilliseconds.length - 2] ?? new Date();
        const currentDate = currentTimeMilliseconds[currentTimeMilliseconds.length - 1] ?? new Date();

        function toDate(value: Date | string | null | undefined): Date | null {
            if (!value) return null;
            if (value instanceof Date) return value;
            const d = new Date(value);

            return Number.isNaN(d.getTime()) ? null : d;
        }

        // inside your effect
        const oldDateObj = toDate(oldDate);
        const currentDateObj = toDate(currentDate);
        if (!oldDateObj || !currentDateObj) {
            console.warn('Invalid dates, aborting elapsed calc', { oldDate, currentDate });

            return;
        }

        const oldTime = oldDateObj ? oldDateObj.getSeconds() : 0;
        const currentTime = currentDateObj ? currentDateObj.getSeconds() : 0;

        const elapsedSeconds = Math.floor(currentTime - oldTime);
        console.log('Elapsed seconds:', elapsedSeconds);

        const elapsed = Math.max(0, elapsedSeconds);

        const newSecondsLeft = Math.max(0, secondsLeft - elapsed);

        // TODO: check why the last value of timer is not saved and continue from there
        console.log({ newSecondsLeft });
        if (newSecondsLeft > 0) {
            console.log('Updating countdown state after resume');
            setIsTimerActive(true);
            setTimerCount(newSecondsLeft);
        }
    }, [
        currentTimeMilliseconds,
        initialSeconds,
        isCountDownRunning,
        secondsLeft,
        setCurrentTimeMilliseconds,
        setIsTimerActive,
        setTimerCount,
    ]);

    return { currentTimeMilliseconds, isSaved, isCountDownRunningCopy, hasPushedInitialTime };
};

export { useLocalStorageTimer };
