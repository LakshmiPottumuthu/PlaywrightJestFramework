import { useState } from 'react';

import { useSession } from 'next-auth/react';

import { useLogin } from '@/services/auth/auth.queries';

interface CheckCurrentPassState {
    isLoading: boolean;
    error: Error | null;
}

export const useCheckCurrentPass = () => {
    const { data: session } = useSession();
    const { mutateAsync: checkCurrentPassAsync } = useLogin();
    const [state, setState] = useState<CheckCurrentPassState>({
        isLoading: false,
        error: null,
    });

    const checkPassword = async (currentPassword: string) => {
        try {
            setState((prev) => ({ ...prev, isLoading: true, error: null }));

            await checkCurrentPassAsync({
                email: session?.user.email ?? '',
                password: currentPassword,
            });

            setState((prev) => ({ ...prev, isLoading: false }));

            return true;
        } catch {
            const err = new Error('Failed to verify password');
            setState((prev) => ({ ...prev, isLoading: false, error: err }));

            return false;
        }
    };

    return {
        checkPassword,
        isLoading: state.isLoading,
        error: state.error,
    };
};
