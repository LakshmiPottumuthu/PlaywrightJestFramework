import { redirect } from 'next/navigation';

import { auth } from '@/app/api/auth/[...nextauth]/auth';
import { ROUTES } from '@/constants/routes';

import DashboardLayout from '../_shared/DashboardLayout';
import MyCampaigns from './MyCampaigns';
import { campaignsData } from './mockData';

export default async function CampaignsPage() {
    const session = await auth();

    if (!session?.user?.email) {
        redirect(ROUTES.LOGIN);
    }

    return (
        <DashboardLayout>
            <MyCampaigns campaignsData={campaignsData} />
        </DashboardLayout>
    );
}
