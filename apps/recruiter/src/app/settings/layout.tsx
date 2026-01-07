'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { Divider, Icon } from '@cv-library/ui';

import { ROUTES } from '@/constants/routes';

const navItems = [
    { name: 'Company Profile', href: ROUTES.SETTINGS.COMPANY_PROFILE, icon: 'article_person' },
    { name: 'Reset Password', href: ROUTES.SETTINGS.RESET_PASSWORD, icon: 'lock_reset' },
];

const Sidebar = () => {
    const pathname = usePathname();

    return (
        <aside className="bg-surface-primary p-m hidden w-[237px] shrink-0 flex-col md:!block">
            <h2 className="mb-l textsize-body-m text-body-subtle font-heading font-semibold">Account Management</h2>

            <nav className="gap-s flex flex-col">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;

                    return (
                        <div
                            key={item.href}
                            className={`gap-s leading-s duration-fast-transition hover:bg-surface-list-item-hover flex items-center p-1`}
                        >
                            <Icon
                                name={item.icon}
                                size="lg"
                                className={`duration-fast-transition ${
                                    isActive ? 'text-action-primary' : 'text-on-action'
                                }`}
                            />
                            <Link
                                href={item.href}
                                className={`textsize-body-m duration-fast-transition font-heading font-semibold ${
                                    isActive ? 'text-action-primary' : 'text-on-action'
                                }`}
                            >
                                {item.name}
                            </Link>
                        </div>
                    );
                })}
            </nav>
        </aside>
    );
};

export default function SettingsLayout({ children }: { children: React.ReactNode }) {
    return (
        <div className="flex h-full w-full">
            <Sidebar />

            <Divider orientation="vertical" />

            <section className="bg-surface-page flex-1 overflow-y-auto p-6">{children}</section>
        </div>
    );
}
