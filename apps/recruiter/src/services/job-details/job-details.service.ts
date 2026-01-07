import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import 'server-only';

import { log } from '@/_lib/logger/server-logger';

import { CampaignSummaryResponse, LedgerSummaryResponse } from '../_types/ledger';
import * as JobAdsService from '../job-ads/job-ads.service';
import { JobData } from '../job-ads/job-ads.service';
import * as JobApplicationsService from '../job-applications/job-applications.service';
import { FullApplicationResponse } from '../job-applications/job-applications.service';
import * as LedgerService from '../ledger/ledger.service';
import * as OrganisationsService from '../organisations/organisations.service';

// Extend dayjs with UTC plugin
dayjs.extend(utc);

export interface JobDetailsData {
    job: JobData;
    applications: FullApplicationResponse[];
    campaignSummary?: CampaignSummaryResponse;
    ledgerSummary?: LedgerSummaryResponse;
    totalApplications: number;
    budgetUsed: number;
    budgetLimit: number;
    cpa: number | null;
    error?: string;
}

function extractDateFromMetadata(dateObj: unknown): string {
    if (dateObj && typeof dateObj === 'object' && 'date' in dateObj) {
        const dateString = (dateObj as { date: string }).date;
        try {
            const parsed = dayjs.utc(dateString.substring(0, 19), 'YYYY-MM-DD HH:mm:ss');

            return parsed.toISOString();
        } catch {
            console.warn('Failed to parse date from metadata with dayjs:', dateObj);

            return dayjs().toISOString();
        }
    }

    if (typeof dateObj === 'string') {
        try {
            return dayjs(dateObj).toISOString();
        } catch {
            return dayjs().toISOString();
        }
    }

    return dayjs().toISOString();
}

export async function getJobDetailsData(
    jobHash: string,
    userAccessToken: string,
    userHash: string
): Promise<JobDetailsData> {
    try {
        log.info('Fetching job details data', { jobHash, hasToken: !!userAccessToken, userHash });

        // First, get the job details
        const job = await JobAdsService.getJob({ jobHash }, userAccessToken);
        if (!job) {
            throw new Error('Job not found');
        }

        // Get the user's organization to access the ledger
        const organisations = await OrganisationsService.searchOrganisations({ owner: userHash }, userAccessToken);
        const userOrganisation = organisations?.orgs?.[0];

        if (!userOrganisation) {
            log.warn('No organization found for user', { userHash });
        } else if (!userOrganisation.ledger_hash) {
            log.warn('Organization has no ledger hash - budget data will be limited', {
                userHash,
                orgHash: userOrganisation.org_hash,
                orgName: userOrganisation.name,
            });
        }

        // Fetch applications for this job
        const applications = await JobApplicationsService.getApplicationsForJob(jobHash);

        // Fetch ledger summary if we have a ledger hash
        let ledgerSummary: LedgerSummaryResponse | undefined;
        if (userOrganisation?.ledger_hash) {
            try {
                ledgerSummary = await LedgerService.getLedgerSummary(userOrganisation.ledger_hash, userAccessToken);
            } catch (error) {
                log.warn('Failed to fetch ledger summary', { error, ledgerHash: userOrganisation.ledger_hash });
            }
        }

        // Fetch campaign-specific budget data for boosted jobs
        let campaignSummary: CampaignSummaryResponse | undefined;
        if (job.campaign?.hash && job.campaign?.budget?.type !== 'organic' && userOrganisation?.ledger_hash) {
            try {
                campaignSummary = await LedgerService.getCampaignSummary(
                    userOrganisation.ledger_hash,
                    job.campaign.hash,
                    userAccessToken
                );
            } catch (error) {
                log.warn('Failed to fetch campaign summary', {
                    error: error instanceof Error ? error.message : String(error),
                    campaignHash: job.campaign.hash,
                    ledgerHash: userOrganisation.ledger_hash,
                });
            }
        }

        // Calculate budget information
        let budgetUsed = 0;
        let budgetLimit = 0;

        if (campaignSummary?.summary?.budget_total && campaignSummary?.summary?.budget_remaining) {
            // Use budget data from campaign summary (already in dollars, not cents)
            // Handle both string and number types from API
            const totalBudget =
                typeof campaignSummary.summary.budget_total.amount === 'string'
                    ? parseFloat(campaignSummary.summary.budget_total.amount)
                    : campaignSummary.summary.budget_total.amount;
            const remainingBudget =
                typeof campaignSummary.summary.budget_remaining.amount === 'string'
                    ? parseFloat(campaignSummary.summary.budget_remaining.amount)
                    : campaignSummary.summary.budget_remaining.amount;
            budgetLimit = totalBudget;
            budgetUsed = totalBudget - remainingBudget;
        } else if (job.campaign?.budget?.target) {
            // Fallback to campaign budget target when no ledger data available
            budgetLimit = job.campaign.budget.target;
            // For budget used, we can't get real data without ledger, so leave as 0
            budgetUsed = 0;
        }

        // Calculate CPA based on campaign type and available data
        let cpa: number | null = null;
        const isOrganic = job.campaign?.budget?.type === 'organic';

        if (!isOrganic) {
            // For boosted jobs, use CPA bid from job-ads campaign
            if (job.campaign?.budget?.bid && job.campaign.budget.bid > 0) {
                cpa = job.campaign.budget.bid; // Already in dollars
            }
        }

        // Ensure metadata dates are properly formatted, but preserve the original structure
        if (job.metadata?.created && typeof job.metadata.created !== 'string') {
            try {
                job.metadata.created = extractDateFromMetadata(job.metadata.created);
            } catch (error) {
                log.warn('Failed to process job creation date', { error, jobHash });
            }
        }

        if (job.metadata?.updated && typeof job.metadata.updated !== 'string') {
            try {
                job.metadata.updated = extractDateFromMetadata(job.metadata.updated);
            } catch (error) {
                log.warn('Failed to process job updated date', { error, jobHash });
            }
        }

        return {
            job,
            applications,
            campaignSummary,
            ledgerSummary,
            totalApplications: applications.length,
            budgetUsed,
            budgetLimit,
            cpa,
        };
    } catch (error) {
        log.error('Failed to fetch job details data', error as Error, { jobHash });

        // Try to return at least basic job data if we can get it
        try {
            const job = await JobAdsService.getJob({ jobHash }, userAccessToken);

            return {
                job,
                applications: [],
                totalApplications: 0,
                budgetUsed: 0,
                budgetLimit: 0,
                cpa: null,
                error: 'Failed to load complete job data. Some information may be missing.',
            };
        } catch {
            // If we can't even get the job, we need to throw
            throw new Error('Failed to load job data. Please try again later.');
        }
    }
}
