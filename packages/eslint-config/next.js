import pluginNext from '@next/eslint-plugin-next';
import pluginJest from 'eslint-plugin-jest';
import pluginJestDom from 'eslint-plugin-jest-dom';
import pluginJsxA11y from 'eslint-plugin-jsx-a11y';
import pluginReact from 'eslint-plugin-react';
import pluginReactHooks from 'eslint-plugin-react-hooks';
import pluginTestingLibrary from 'eslint-plugin-testing-library';
import globals from 'globals';

import { config as baseConfig } from './base.js';

/**
 * A custom ESLint configuration for libraries that use Next.js.
 *
 * @type {import("eslint").Linter.Config[]}
 * */
export const nextJsConfig = [
    ...baseConfig,
    {
        plugins: {
            '@next/next': pluginNext,
        },
        rules: {
            ...pluginNext.configs.recommended.rules,
            ...pluginNext.configs['core-web-vitals'].rules,
        },
    },
    {
        ...pluginReact.configs.flat.recommended,
        languageOptions: {
            ...pluginReact.configs.flat.recommended.languageOptions,
            globals: {
                ...globals.serviceworker,
                ...globals.browser,
                ...globals.node,
                ...globals.jest,
            },
        },
    },
    {
        plugins: {
            'react-hooks': pluginReactHooks,
        },
        settings: { react: { version: 'detect' } },
        rules: {
            ...pluginReactHooks.configs.recommended.rules,
            // React scope no longer necessary with new JSX transform.
            'react/react-in-jsx-scope': 'off',
        },
    },
    {
        // Add jsx-a11y plugin for accessibility
        plugins: {
            'jsx-a11y': pluginJsxA11y,
        },
        rules: {
            // Use recommended a11y rules
            ...pluginJsxA11y.configs.recommended.rules,
        },
    },
    {
        // Jest configuration for test files
        files: ['**/*.test.{js,jsx,ts,tsx}', '**/*.spec.{js,jsx,ts,tsx}', '**/__tests__/**/*.{js,jsx,ts,tsx}'],
        plugins: {
            jest: pluginJest,
        },
        languageOptions: {
            globals: {
                ...globals.jest,
            },
        },
        rules: {
            ...pluginJest.configs.recommended.rules,
            // Relax some company rules for test files
            'no-unused-expressions': 'off',
            'prefer-const': 'off',
        },
    },
    {
        files: ['**/*.test.{js,jsx,ts,tsx}', '**/*.spec.{js,jsx,ts,tsx}', '**/__tests__/**/*.{js,jsx,ts,tsx}'],
        plugins: {
            'testing-library': pluginTestingLibrary,
            'jest-dom': pluginJestDom,
        },
        rules: {
            ...pluginTestingLibrary.configs['flat/dom'].rules,
            ...pluginTestingLibrary.configs['flat/react'].rules,
            ...pluginJestDom.configs['flat/recommended'].rules,
        },
    },
    {
        ignores: ['.next/**', 'next-env.d.ts'],
    },
];
