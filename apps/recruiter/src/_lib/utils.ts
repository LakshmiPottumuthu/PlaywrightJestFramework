import { ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

import { ApiError } from '@/services/http';

/**
 * Combines class names using clsx and tailwind-merge.
 * - clsx: handles conditional values and arrays
 * - twMerge: intelligently merges Tailwind classes (e.g., "p-2 p-4" -> "p-4")
 */
export function cn(...inputs: ClassValue[]): string {
    return twMerge(clsx(inputs));
}

/**
 * Adds a prefix to each individual Tailwind CSS class in a string.
 *
 * @param input - A string containing one or more Tailwind CSS classes separated by spaces.
 * @param prefix - The prefix to add before each class (e.g., 'md', 'hover').
 * @returns A string with each class prefixed (e.g., 'md:p-4 md:text-center').
 */
export function addPrefixToClasses(input: string, prefix: string): string {
    return input
        .trim()
        .split(/\s+/)
        .map((cls) => `${prefix}:${cls}`)
        .join(' ');
}

export function isApiError(err: unknown): err is ApiError {
    return typeof err === 'object' && err !== null && 'status' in err && 'message' in err;
}

export function isApiErrorLike(x: unknown): x is { message: string } {
    const maybe = x as { message?: unknown } | null | undefined;

    return typeof maybe?.message === 'string';
}

export function parseEnumParam<T extends readonly string[]>(value: string | null, allowed: T): T[number] | undefined {
    // eslint-disable-next-line no-undefined
    return (allowed as readonly string[]).includes(value ?? '') ? (value as T[number]) : undefined;
}
