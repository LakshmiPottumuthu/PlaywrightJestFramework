import { cn } from '@/_lib/utils';

import BrandingSection from './_components/BrandingSection';

export default function LoginLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className={cn('flex h-screen w-screen overflow-auto max-lg:flex-col lg:flex-row')}>
            {/* Left (branding) */}
            <BrandingSection />

            {/* Right (form) */}
            <div className="flex flex-1 flex-col items-center justify-center bg-white">{children}</div>
        </div>
    );
}
