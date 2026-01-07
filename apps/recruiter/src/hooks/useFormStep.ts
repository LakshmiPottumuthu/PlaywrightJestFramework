import { useReducer } from 'react';

type FormStepAction = { type: 'next' } | { type: 'previous' } | { type: 'reset' } | { type: 'set'; payload: number };

interface UseFormStepOptions {
    initialStep?: number;
    maxStep: number;
}

export const useFormStep = ({ initialStep = 0, maxStep }: UseFormStepOptions) => {
    const reducer = (state: number, action: FormStepAction): number => {
        switch (action.type) {
            case 'next':
                return Math.min(state + 1, maxStep);
            case 'previous':
                return Math.max(state - 1, 0);
            case 'reset':
                return 0;
            case 'set':
                return Math.min(Math.max(action.payload, 0), maxStep);
            default:
                return state;
        }
    };

    const [step, dispatch] = useReducer(reducer, initialStep);

    const next = () => dispatch({ type: 'next' });
    const previous = () => dispatch({ type: 'previous' });
    const reset = () => dispatch({ type: 'reset' });
    const setStep = (payload: number) => dispatch({ type: 'set', payload });

    return { step, next, previous, reset, setStep };
};
