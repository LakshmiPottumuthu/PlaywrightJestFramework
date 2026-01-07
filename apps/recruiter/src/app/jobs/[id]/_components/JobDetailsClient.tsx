'use client';

import { useSession } from 'next-auth/react';

import { JobDetailsData } from '@/services/job-details/job-details.service';

import Loading from '../../../loading';
import JobDetailsContent from './JobDetailsContent';
import JobDetailsHeader from './JobDetailsHeader';
import JobDetailsSidebar from './JobDetailsSidebar';

interface JobDetailsClientProps {
    jobData: JobDetailsData;
}

export default function JobDetailsClient({ jobData }: JobDetailsClientProps) {
    const { data: session, status } = useSession();

    if (status === 'loading') return <Loading />;
    if (!session?.user) return <p>Not authenticated</p>;

    if (jobData.error) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <div className="text-center">
                    <p className="mb-4 text-lg text-red-600">{jobData.error}</p>
                    <button
                        onClick={() => window.location.reload()}
                        className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="flex w-full flex-row">
            <div className="flex-col">
                <div className="gap-m flex h-full w-full max-w-[248px] min-w-[248px] flex-col items-start bg-gray-50 p-8 pl-0">
                    <JobDetailsSidebar jobData={jobData} />
                </div>
            </div>
            <div className="flex h-auto w-full flex-col overflow-scroll bg-white">
                <div className="bg-accents-blueberry-50 border-b border-b-[#eeeeee] p-8">
                    <JobDetailsHeader jobData={jobData} />
                </div>
                <div className="p-8">
                    <JobDetailsContent jobData={jobData} />
                </div>
            </div>
        </div>
    );
}
