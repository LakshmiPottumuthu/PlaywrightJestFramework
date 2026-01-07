import type { Metadata } from 'next';
import { Open_Sans, Poppins } from 'next/font/google';

import { Toaster } from 'react-hot-toast';

import Header from './_layout/_components/Header';
import './globals.css';
import Providers from './providers';

const openSans = Open_Sans({
    subsets: ['latin'],
    display: 'swap',
    variable: '--font-open-sans',
});

const poppins = Poppins({
    subsets: ['latin'],
    weight: ['400', '500', '600', '700'],
    display: 'swap',
    variable: '--font-poppins',
});

export const metadata: Metadata = {
    title: 'Resume Library Recruiter',
    description: 'Resume Library Recruiter Web App',
    icons: {
        icon: '/images/RL_logo_blue.svg',
    },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="en" className={`${openSans.variable} ${poppins.variable}`}>
            <body className="min-h-screen antialiased">
                <Providers>
                    <div className="flex h-screen flex-col">
                        <Header />
                        <main className="flex flex-1 overflow-hidden">{children}</main>
                    </div>
                    <Toaster />
                </Providers>
            </body>
        </html>
    );
}
