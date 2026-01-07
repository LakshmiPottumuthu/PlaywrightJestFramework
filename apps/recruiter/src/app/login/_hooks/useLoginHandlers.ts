import { useCallback, useTransition } from 'react';

import { useRouter } from 'next/navigation';

import { ROUTES } from '@/constants/routes';
import { useLogin } from '@/services/auth/auth.queries';
import { handleMutationError } from '@/utils/handleErrors';

import type { LoginFormValues } from '../_types';

export const useLoginHandlers = () => {
    const router = useRouter();
    const { mutate, mutateAsync } = useLogin();
    const [isPending, startTransition] = useTransition();

    const loginHandler = useCallback(
        (values: LoginFormValues) =>
            mutate(
                {
                    email: values.email.trim(),
                    password: values.password,
                },
                {
                    onSuccess: () => startTransition(() => router.push(ROUTES.JOBS.ROOT)),
                    onError: (error) => {
                        handleMutationError(error);
                    },
                }
            ),
        [mutate, router]
    );

    const loginHandlerAsync = useCallback(
        async (values: LoginFormValues) =>
            mutateAsync(
                {
                    email: values.email.trim(),
                    password: values.password,
                },
                {
                    onSuccess: () => startTransition(() => router.push(ROUTES.JOBS.ROOT)),
                    onError: (error) => {
                        handleMutationError(error);
                    },
                }
            ),
        [mutateAsync, router]
    );

    return {
        loginHandlerAsync,
        loginHandler,
        isPending,
    };
};
