'use client';

import { useSession } from 'next-auth/react';

import { DashboardData } from '@/services/_types/dashboard';

import DashboardLayout from '../_shared/DashboardLayout';
import Loading from '../loading';
import HeaderSection from './_sections/HeaderSection';
import JobPerformanceTable from './_sections/JobsPerformanceTable/JobPerformanceTable';
import './index.css';

interface JobsClientProps {
    dashboardData: DashboardData;
}

export default function JobsClient({ dashboardData }: JobsClientProps) {
    const { data: session, status } = useSession();

    if (status === 'loading') return <Loading />;
    if (!session?.user) return <p>Not authenticated</p>;

    return (
        <DashboardLayout>
            <HeaderSection />
            <JobPerformanceTable dashboardData={dashboardData} />
            {/* <OnboardingModal /> */}
        </DashboardLayout>
    );
}
