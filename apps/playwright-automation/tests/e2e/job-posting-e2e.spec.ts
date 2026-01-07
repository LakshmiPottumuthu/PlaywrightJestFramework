import { expect, test } from '@playwright/test';

import { COVER_LETTER_TEXT, E2E_JOB_POSTING_DATA } from '../../src/fixtures/test-data';
import { TestEnvironment } from '../../src/fixtures/test-environment';
import { ApplicantsPage } from '../../src/pages/applicants-page';
import { CandidateJobPage } from '../../src/pages/candidate-job-page';
import { DashboardPage } from '../../src/pages/dashboard-page';
import { JobOverviewPage } from '../../src/pages/job-overview-page';
import { JobPostingPage } from '../../src/pages/job-posting-page';
import { LoginPage } from '../../src/pages/login-page';

// Helper to generate random text suffix for job titles
function getRandomTextSuffix(): string {
    const chars = 'abcdefghijklmnopqrstuvwxyz';
    return Array.from({ length: 6 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
}

test.describe('Job Posting E2E Flow', () => {
    let loginPage: LoginPage;
    let dashboardPage: DashboardPage;
    let jobPostingPage: JobPostingPage;
    let jobOverviewPage: JobOverviewPage;
    let applicantsPage: ApplicantsPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        dashboardPage = new DashboardPage(page);
        jobPostingPage = new JobPostingPage(page);
        jobOverviewPage = new JobOverviewPage(page);
        applicantsPage = new ApplicantsPage(page);

        const navigated = await loginPage.safeGoto('/login');
        if (!navigated) {
            test.skip(true, 'Application unreachable; skipping E2E job posting tests.');
        }

        await loginPage.signIn(TestEnvironment.getUserEmail('RECRUITER'), TestEnvironment.getUserPassword('RECRUITER'));
        await expect(page).toHaveURL(/jobs/);

        // Navigate to post job page
        await dashboardPage.clickPostJob();
        await expect(page).toHaveURL(/jobs\/post/);
    });

    //posting Basic jobs to be removed in M2 release
    test.skip('should complete basic job posting flow', async ({ page }) => {
        const titleSuffix = getRandomTextSuffix();
        const jobData = { ...E2E_JOB_POSTING_DATA.COMPLETE_JOB, titleSuffix };
        const expectedTitle = `${E2E_JOB_POSTING_DATA.COMPLETE_JOB.title} ${titleSuffix}`;

        await jobPostingPage.fillCompleteJobPost(jobData);

        await jobPostingPage.verifyFormData({
            title: expectedTitle,
            state: E2E_JOB_POSTING_DATA.COMPLETE_JOB.state,
            city: E2E_JOB_POSTING_DATA.COMPLETE_JOB.city,
            salaryMin: E2E_JOB_POSTING_DATA.COMPLETE_JOB.salaryMin,
            salaryMax: E2E_JOB_POSTING_DATA.COMPLETE_JOB.salaryMax,
        });

        await jobPostingPage.continueToNextStep();

        await jobPostingPage.selectFreePlan();

        await jobPostingPage.postBasicJob();

        expect(await jobPostingPage.verifyJobPostingSuccess()).toBe(true);
        await dashboardPage.navigateToJobsList();
        await dashboardPage.verifyJobRowDetails(E2E_JOB_POSTING_DATA.COMPLETE_JOB.title, {
            location: E2E_JOB_POSTING_DATA.COMPLETE_JOB.city,
        });
    });

    test('should complete boosted job posting flow', async ({ page }) => {
        const titleSuffix = getRandomTextSuffix();
        const jobData = { ...E2E_JOB_POSTING_DATA.BOOSTED_JOB, titleSuffix };
        const expectedTitle = `${E2E_JOB_POSTING_DATA.BOOSTED_JOB.title} ${titleSuffix}`;

        await jobPostingPage.fillBoostedJobPost(jobData);

        await page.waitForURL(/\/jobs\/job\.[a-zA-Z0-9]+/, { timeout: 30000 });
        const jobId = await jobOverviewPage.verifyJobPostedAndGetId();

        await jobOverviewPage.verifyJobDetails({
            title: expectedTitle,
            location: 'San Francisco, US-CA',
            salary: '$80,000 - $120,000',
        });

        // Verify initial state: 0 applicants and remaining budget
        await jobOverviewPage.verifyApplicantCountAndBudget(0, jobData.budget);

        await dashboardPage.navigateToJobsList();
        await dashboardPage.verifyJobRowDetails(jobData.title, {
            location: 'San Francisco',
            type: 'Boosted',
        });
    });

    test.skip('should post boosted job, apply as candidate, and check applicant details', async ({ page, context }) => {
        test.setTimeout(120000);

        // TODO: Test skipped - requires Resume Library candidate portal flow fixes
        // Issue: Apply button flow needs investigation after candidate login
        const titleSuffix = getRandomTextSuffix();
        const jobData = { ...E2E_JOB_POSTING_DATA.BOOSTED_JOB, titleSuffix };
        const expectedTitle = `${E2E_JOB_POSTING_DATA.BOOSTED_JOB.title} ${titleSuffix}`;

        await jobPostingPage.fillBoostedJobPost(jobData);
        await page.waitForURL(/\/jobs\/job\.[a-zA-Z0-9]+/, { timeout: 30000 });
        const jobId = await jobOverviewPage.verifyJobPostedAndGetId();

        await jobOverviewPage.verifyJobDetails({
            title: expectedTitle,
            location: 'San Francisco, US-CA',
            salary: '$80,000 - $120,000',
        });

        // Verify initial state: 0 applicants and remaining budget
        await jobOverviewPage.verifyApplicantCountAndBudget(0, jobData.budget);

        const resumeLibraryLink = await jobOverviewPage.verifyResumeLibraryLink(jobId);
        const resumeLibraryPage = await jobOverviewPage.clickViewOnResumeLibrary();
        const rlJobPage = new CandidateJobPage(resumeLibraryPage);
        await expect(resumeLibraryPage).toHaveURL(new RegExp(resumeLibraryLink));
        await rlJobPage.applyAndVerify(
            TestEnvironment.getUserEmail('CANDIDATE'),
            TestEnvironment.getUserPassword('CANDIDATE'),
            COVER_LETTER_TEXT,
            jobData.title
        );

        // Verify applicant in recruiter portal
        await page.bringToFront();
        await jobOverviewPage.refreshPage();
        await jobOverviewPage.verifyApplicantCountAndBudget(1, '40');

        // View and verify applicant details
        await jobOverviewPage.clickViewApplicants();
        await applicantsPage.viewAndVerifyApplicant('Test Playwright Candidate', {
            name: 'Test Playwright Candidate',
            location: 'Oswego County, New York',
            email: TestEnvironment.getUserEmail('CANDIDATE'),
        });

        // Verify job in jobs list
        await dashboardPage.navigateToJobsList();
        await dashboardPage.verifyJobRowDetails(jobData.title, {
            location: 'San Francisco',
            type: 'Boosted',
            applicants: 1,
            budgetUsed: '40',
            budgetTotal: '50',
            cpa: '10.00',
        });
    });
});
