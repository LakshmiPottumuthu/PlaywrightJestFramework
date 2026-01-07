import { redirect } from 'next/navigation';

import { auth } from '@/app/api/auth/[...nextauth]/auth';
import { ROUTES } from '@/constants/routes';
import { getDashboardData } from '@/services/dashboard/dashboard.service';

import JobsClient from './JobsClient';

export default async function JobsPage() {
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

    // Fetch dashboard data server-side
    const dashboardData = await getDashboardData(accessToken, userHash);

    return <JobsClient dashboardData={dashboardData} />;
}
