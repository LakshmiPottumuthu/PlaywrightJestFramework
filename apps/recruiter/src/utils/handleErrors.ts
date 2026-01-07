import { browserLogger } from '@/_lib/logger/browser-logger';
import { NotifyParams, notify } from '@/_lib/notify';
import { isApiError } from '@/_lib/utils';

export const getErrorMessage = (error: unknown): string => {
    if (isApiError(error)) {
        return error.message;
    }

    if (error instanceof Error) {
        return error.message;
    }

    if (typeof error === 'string') {
        return error;
    }

    if (error && typeof error === 'object' && 'error' in error && typeof error.error === 'string') {
        return error.error;
    }

    if (error && typeof error === 'object' && 'message' in error && typeof error.message === 'string') {
        return error.message;
    }

    return 'An unexpected error occurred';
};

export type NotifyParamsWithoutMessageType = Omit<NotifyParams, 'message' | 'type'>;

/**
 * Handles mutation errors with consistent notification and logging
 * @param error - The error from the mutation
 * @param context - Optional context about what failed (e.g., "Failed to create job")
 */
export const handleMutationError = (
    error: unknown,
    context?: string,
    notificationOptions?: NotifyParamsWithoutMessageType
) => {
    const errorMessage = getErrorMessage(error);
    const fullMessage = context ? `${context}: ${errorMessage}` : errorMessage;

    notify({
        message: fullMessage,
        type: 'error',
        ...notificationOptions,
    });

    browserLogger.error(context || 'Mutation error', {
        errorMessage,
        fullMessage,
        error:
            error instanceof Error
                ? {
                      name: error.name,
                      message: error.message,
                      stack: error.stack,
                  }
                : error,
        errorType: 'mutation',
    });
};
