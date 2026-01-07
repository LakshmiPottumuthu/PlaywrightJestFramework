'use client';

import React from 'react';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { Breadcrumb, BreadcrumbItem } from '@cv-library/ui';

type CampaignBreadcrumbsProps = {
    /**
     * Map specific path segments (IDs) to custom labels (Names).
     * Example: { "hash": "Software Engineers - Spring 2025" }
     */
    segmentLabels?: Record<string, string>;
};

const formatSegment = (segment: string) => segment.charAt(0).toUpperCase() + segment.slice(1).replace(/-/g, ' ');

const CampaignBreadcrumbs = ({ segmentLabels = {} }: CampaignBreadcrumbsProps) => {
    const pathname = usePathname();

    const pathSegments = pathname.split('/').filter(Boolean);

    return (
        <Breadcrumb separator=">" size="lg">
            {pathSegments.map((segment, index) => {
                const originalIndex = pathSegments.indexOf(segment);

                const href = `/${pathSegments.slice(0, originalIndex + 1).join('/')}`;

                const isLast = index === pathSegments.length - 1;

                const label = segmentLabels[segment] || formatSegment(decodeURIComponent(segment));

                if (isLast) {
                    return (
                        <BreadcrumbItem key={href} isCurrent>
                            {label}
                        </BreadcrumbItem>
                    );
                }

                return (
                    <BreadcrumbItem key={href} asChild>
                        <Link href={href}>{label}</Link>
                    </BreadcrumbItem>
                );
            })}
        </Breadcrumb>
    );
};

export default CampaignBreadcrumbs;
