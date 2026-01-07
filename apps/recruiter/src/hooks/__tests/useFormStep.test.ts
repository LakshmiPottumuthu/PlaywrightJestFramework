import { act, renderHook } from '@testing-library/react';

import { useFormStep } from '../useFormStep';

describe('useFormStep', () => {
    it('initializes with the given initial step', () => {
        const { result } = renderHook(() => useFormStep({ initialStep: 2, maxStep: 5 }));
        expect(result.current.step).toBe(2);
    });

    it('increments step when next is called', () => {
        const { result } = renderHook(() => useFormStep({ initialStep: 0, maxStep: 3 }));
        act(() => result.current.next());
        expect(result.current.step).toBe(1);
    });

    it('does not exceed maxStep when next is called repeatedly', () => {
        const { result } = renderHook(() => useFormStep({ initialStep: 0, maxStep: 2 }));
        act(() => {
            result.current.next();
            result.current.next();
            result.current.next(); // should not go beyond 2
        });
        expect(result.current.step).toBe(2);
    });

    it('decrements step when previous is called', () => {
        const { result } = renderHook(() => useFormStep({ initialStep: 2, maxStep: 5 }));
        act(() => result.current.previous());
        expect(result.current.step).toBe(1);
    });

    it('does not go below 0 when previous is called repeatedly', () => {
        const { result } = renderHook(() => useFormStep({ initialStep: 0, maxStep: 5 }));
        act(() => {
            result.current.previous();
        });
        expect(result.current.step).toBe(0);
    });

    it('resets step to 0 when reset is called', () => {
        const { result } = renderHook(() => useFormStep({ initialStep: 3, maxStep: 5 }));
        act(() => result.current.reset());
        expect(result.current.step).toBe(0);
    });

    it('sets step to a specific value within bounds', () => {
        const { result } = renderHook(() => useFormStep({ initialStep: 0, maxStep: 5 }));
        act(() => result.current.setStep(4));
        expect(result.current.step).toBe(4);
    });

    it('clamps step to maxStep when setStep is called with a value greater than maxStep', () => {
        const { result } = renderHook(() => useFormStep({ initialStep: 0, maxStep: 3 }));
        act(() => result.current.setStep(10));
        expect(result.current.step).toBe(3);
    });

    it('clamps step to 0 when setStep is called with a negative value', () => {
        const { result } = renderHook(() => useFormStep({ initialStep: 2, maxStep: 5 }));
        act(() => result.current.setStep(-5));
        expect(result.current.step).toBe(0);
    });
});
