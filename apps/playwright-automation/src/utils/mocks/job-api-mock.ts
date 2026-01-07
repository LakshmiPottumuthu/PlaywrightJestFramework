import { faker } from '@faker-js/faker';
import { Page } from '@playwright/test';

interface JobDataMock {
    hash: string;
    title: string;
    location: {
        name: string;
        state: string;
    };
    status: string;
    refID: string;
}

function generateJobData(): JobDataMock {
    return {
        hash: 'job.' + faker.string.alpha({ length: 27 }),
        title: faker.person.jobTitle(),
        location: {
            name: faker.location.city(),
            state: faker.location.state(),
        },
        status: 'Draft',
        refID: faker.helpers.fromRegExp('JBX-[0-9]{5}'),
    };
}

async function applyDraftJobsRouteMock(page: Page, jobs: JobDataMock[]) {
    await page.route('*/**/job-ads?state=draft', async (route) => {
        await route.fulfill({ json: jobs });
    });
}

export { generateJobData, applyDraftJobsRouteMock, JobDataMock };
