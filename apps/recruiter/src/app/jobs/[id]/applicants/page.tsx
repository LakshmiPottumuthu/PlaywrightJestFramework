import React from 'react';

import ApplicantManagment from './ApplicantManagment';

async function Page({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    return <ApplicantManagment jobHash={id} />;
}

export default Page;
