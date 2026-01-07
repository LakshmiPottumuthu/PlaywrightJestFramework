'use client';

export default function AuthRootLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="h-screen font-sans">
            <div className="flex h-full w-full flex-col xl:flex-row">{children}</div>
        </div>
    );
}
