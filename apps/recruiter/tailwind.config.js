import baseConfig from '@recruiter/tailwind-config';

/** @type {import('tailwindcss').Config} */

export default {
    ...baseConfig,
    content: [
        './app/**/*.{js,ts,jsx,tsx,mdx}',
        './pages/**/*.{js,ts,jsx,tsx,mdx}',
        './components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/**/*.{js,ts,jsx,tsx,mdx,css}',
        '../../packages/*/src/**/*.{js,ts,jsx,tsx}',
    ],
};
