import { useCallback, useEffect, useRef, useState } from 'react';

function formatTime(totalSeconds: number) {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;

    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
}

const useTimerCountDown = (initialSeconds: number = 60) => {
    const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
    const [isRunning, setIsRunning] = useState(false);
    const intervalRef = useRef<NodeJS.Timeout | null>(null);
    const isStoppedRef = useRef<boolean>(false);

    // Start countdown
    const start = useCallback(() => {
        if (!isRunning && secondsLeft > 0) {
            setIsRunning(true);
        }
    }, [isRunning, secondsLeft]);

    // Pause countdown
    const pause = useCallback(() => setIsRunning(false), [setIsRunning]);

    const reset = useCallback(() => {
        console.log('reset called');
        setIsRunning(false);
        setSecondsLeft(initialSeconds);

        isStoppedRef.current = true;
    }, [initialSeconds]);

    useEffect(() => {
        if (isRunning && secondsLeft > 0) {
            intervalRef.current = setInterval(() => {
                setSecondsLeft((prev) => prev - 1);
            }, 1000);
        } else if (secondsLeft === 0) {
            reset();
        }

        return () => {
            if (intervalRef.current) {
                clearInterval(intervalRef.current);
            }
        };
    }, [isRunning, reset, secondsLeft]);

    const timerFormatted = formatTime(secondsLeft);

    const isRunningFinal = isRunning;

    return { secondsLeft, timerFormatted, isRunning: isRunningFinal, start, pause, reset, isStoppedRef };
};

export { useTimerCountDown, formatTime };
