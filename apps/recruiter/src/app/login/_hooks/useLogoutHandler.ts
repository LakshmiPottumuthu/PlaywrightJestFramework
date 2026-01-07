import { useCallback, useTransition } from 'react';

import { useRouter } from 'next/navigation';

import { ROUTES } from '@/constants/routes';
import { useLogout } from '@/services/auth/auth.queries';
import { handleMutationError } from '@/utils/handleErrors';

export const useLogoutHandler = () => {
    const router = useRouter();
    const { mutate } = useLogout();
    const [isPending, startTransition] = useTransition();

    const logoutHandler = useCallback(() => {
        // eslint-disable-next-line no-undefined
        mutate(undefined, {
            onSuccess: () => startTransition(() => router.push(ROUTES.LOGIN)),
            onError: (error) => {
                handleMutationError(error);
            },
        });
    }, [mutate, router]);

    return {
        logoutHandler,
        isPendingLogout: isPending,
    };
};
