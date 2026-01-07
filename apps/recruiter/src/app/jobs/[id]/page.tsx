import { notFound, redirect } from 'next/navigation';

import { auth } from '@/app/api/auth/[...nextauth]/auth';
import { ROUTES } from '@/constants/routes';
import { getJobDetailsData } from '@/services/job-details/job-details.service';

import JobDetailsClient from './_components/JobDetailsClient';

interface JobPageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function JobPage({ params }: JobPageProps) {
    const session = await auth();

    if (!session?.user?.email) {
        redirect(ROUTES.LOGIN);
    }

    // Get the user's access token from the session
    const accessToken = session.accessToken;
    if (!accessToken) {
        redirect(ROUTES.LOGIN);
    }

    // Get the user hash (id) from the session
    const userHash = session.user.id;

    // Await params before accessing properties
    const { id } = await params;

    try {
        // Fetch job details data server-side
        const jobData = await getJobDetailsData(id, accessToken, userHash);

        return <JobDetailsClient jobData={jobData} />;
    } catch (error) {
        console.error('Failed to load job:', error);
        notFound();
    }
}
