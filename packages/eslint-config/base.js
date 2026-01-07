import js from '@eslint/js';
import eslintConfigPrettier from 'eslint-config-prettier';
import turboPlugin from 'eslint-plugin-turbo';
import tseslint from 'typescript-eslint';

import { companyRules } from './company-rules.js';

/**
 * A shared ESLint configuration for the repository.
 *
 * @type {import("eslint").Linter.Config[]}
 * */
export const config = [
    js.configs.recommended,
    eslintConfigPrettier,
    ...tseslint.configs.recommended,
    {
        plugins: {
            turbo: turboPlugin,
        },
        rules: {
            'turbo/no-undeclared-env-vars': 'warn',
        },
    },
    {
        // Add company standard rules
        rules: {
            ...companyRules,
            // Override for TypeScript compatibility
            '@typescript-eslint/no-unused-vars': [
                'error',
                {
                    argsIgnorePattern: '^_',
                    varsIgnorePattern: '^_',
                },
            ],
            // Disable conflicting base rules that TypeScript handles better
            'no-unused-vars': 'off',
            'no-undef': 'off',
        },
    },
    {
        ignores: ['dist/**', 'node_modules/**', '**/coverage/**', '**/build/**', '.turbo/**', '**/__mocks__/**'],
    },
];
