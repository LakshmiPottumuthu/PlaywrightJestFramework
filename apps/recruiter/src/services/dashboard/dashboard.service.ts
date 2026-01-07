import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import 'server-only';

import { log } from '@/_lib/logger/server-logger';
import { components } from '@/types/job-ads-openapi';

import { DashboardData, DashboardJob } from '../_types/dashboard';
import { CampaignSummaryResponse, LedgerSummaryResponse } from '../_types/ledger';
import * as JobAdsService from '../job-ads/job-ads.service';
import { JobData as ApiJob } from '../job-ads/job-ads.service';
import * as JobApplicationsService from '../job-applications/job-applications.service';
import * as LedgerService from '../ledger/ledger.service';
import * as OrganisationsService from '../organisations/organisations.service';

// Extend dayjs with UTC plugin
dayjs.extend(utc);

// Constants
const BUDGET_TYPE_ORGANIC = 'organic';

function mapJobStatus(apiStatus?: string): 'Active' | 'Paused' | 'Expired' | 'Draft' {
    // Map API status to UI-expected status
    switch (apiStatus?.toLowerCase()) {
        case 'active':
        case 'published':
            return 'Active';
        case 'paused':
            return 'Paused';
        case 'draft':
            return 'Draft';
        case 'expired':
        case 'closed':
        case 'archived':
            return 'Expired';
        default:
            return 'Active'; // Default fallback
    }
}

function mapJobType(campaign?: components['schemas']['Campaign']): 'Basic' | 'Boosted' {
    // Check the campaign budget type: organic = Basic, everything else = Boosted
    if (!campaign || !campaign.budget) {
        return 'Basic';
    }

    return campaign.budget.type === BUDGET_TYPE_ORGANIC ? 'Basic' : 'Boosted';
}

function extractDateFromMetadata(dateObj: unknown): string {
    // Handle complex date structure: { date: "2025-11-07 09:44:10.000000", timezone_type: 3, timezone: "UTC" }
    if (dateObj && typeof dateObj === 'object' && 'date' in dateObj) {
        const dateString = (dateObj as { date: string }).date;
        try {
            // Use dayjs to parse the date and convert to ISO string
            // The date format is "YYYY-MM-DD HH:mm:ss.SSSSSS" in UTC
            const parsed = dayjs.utc(dateString.substring(0, 19), 'YYYY-MM-DD HH:mm:ss');

            return parsed.toISOString();
        } catch {
            console.warn('Failed to parse date from metadata with dayjs:', dateObj);

            return dayjs().toISOString();
        }
    }

    // If it's already a string, try to parse it
    if (typeof dateObj === 'string') {
        try {
            return dayjs(dateObj).toISOString();
        } catch {
            return dayjs().toISOString();
        }
    }

    // Fallback to current date
    return dayjs().toISOString();
}

function mapApiJobToDashboardJob(
    apiJob: ApiJob,
    applications: JobApplicationsService.FullApplicationResponse[],
    campaignSummary?: CampaignSummaryResponse,
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    ledgerSummary?: LedgerSummaryResponse
): DashboardJob {
    const isOrganic = apiJob.campaign?.budget?.type === BUDGET_TYPE_ORGANIC;

    // Calculate CPA based on campaign type and available data
    let cpa: number | null = null;
    if (!isOrganic) {
        // For boosted jobs, use CPA bid from job-ads campaign
        if (apiJob.campaign?.budget?.bid && apiJob.campaign.budget.bid > 0) {
            cpa = apiJob.campaign.budget.bid; // Already in dollars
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
    } else if (apiJob.campaign?.budget?.target) {
        // Fallback to campaign budget target when no ledger data available
        budgetLimit = apiJob.campaign.budget.target;
        // For budget used, we can't get real data without ledger, so leave as 0
        budgetUsed = 0;
    }

    return {
        job_hash: apiJob.hash || '',
        campaign: apiJob.campaign,
        poster_hash: apiJob.poster_hash,
        title: apiJob.title || 'Untitled Job',
        description: apiJob.description,
        contract: apiJob.contract || 'Permanent',
        type: mapJobType(apiJob.campaign),
        salary: apiJob.salary
            ? {
                  currency: apiJob.salary.currency || 'USD',
                  period: apiJob.salary.period || 'annum',
                  min: apiJob.salary.min || 0,
                  max: apiJob.salary.max || 0,
                  display: apiJob.salary.displayed !== false,
              }
            : // eslint-disable-next-line no-undefined
              undefined,
        location: {
            location_hash: apiJob.location?.hash,
            name: apiJob.location?.name || 'Unknown Location',
            city: apiJob.location?.city || '',
            state: apiJob.location?.state || '',
            postcode: apiJob.location?.postcode || '',
            country: apiJob.location?.country || '',
            latitude: apiJob.location?.latitude || 0,
            longitude: apiJob.location?.longitude || 0,
        },
        status: mapJobStatus(apiJob.state),
        metadata: {
            created: extractDateFromMetadata(apiJob.metadata?.created),
            // eslint-disable-next-line no-undefined
            updated: apiJob.metadata?.updated ? extractDateFromMetadata(apiJob.metadata.updated) : undefined,
            // eslint-disable-next-line no-undefined
            published: apiJob.state === 'published' ? extractDateFromMetadata(apiJob.metadata?.created) : undefined,
            // eslint-disable-next-line no-undefined
            closed: undefined, // Not available in the API schema
        },
        applicantsCount: applications.length,
        budgetUsed,
        budgetLimit,
        cpa,
    };
}

export async function getDashboardData(userAccessToken: string, userHash: string): Promise<DashboardData> {
    try {
        log.info('Fetching dashboard data', { hasToken: !!userAccessToken, userHash });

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

        const [jobs, ledgerSummary] = await Promise.all([
            JobAdsService.getJobs(userAccessToken),
            userOrganisation?.ledger_hash
                ? LedgerService.getLedgerSummary(userOrganisation.ledger_hash, userAccessToken).catch((error) => {
                      log.warn('Failed to fetch ledger summary', { error, ledgerHash: userOrganisation.ledger_hash });

                      // eslint-disable-next-line no-undefined
                      return undefined;
                  })
                : // eslint-disable-next-line no-undefined
                  Promise.resolve(undefined),
        ]);

        log.info('Fetched jobs from job ads service', { jobCount: jobs.length });

        const jobPromises = jobs.map(async (job) => {
            try {
                const shouldFetchCampaignSummary =
                    job.campaign?.hash &&
                    job.campaign?.budget?.type !== BUDGET_TYPE_ORGANIC &&
                    userOrganisation?.ledger_hash;

                const [applications, campaignSummary] = await Promise.all([
                    JobApplicationsService.getApplicationsForJob(job.hash || ''),
                    shouldFetchCampaignSummary
                        ? LedgerService.getCampaignSummary(
                              userOrganisation.ledger_hash!,
                              job.campaign.hash,
                              userAccessToken
                          ).catch((error) => {
                              log.warn('Failed to fetch campaign summary', {
                                  error: error instanceof Error ? error.message : String(error),
                                  campaignHash: job.campaign?.hash,
                                  ledgerHash: userOrganisation.ledger_hash,
                              });

                              // eslint-disable-next-line no-undefined
                              return undefined;
                          })
                        : // eslint-disable-next-line no-undefined
                          Promise.resolve(undefined),
                ]);

                return {
                    job: mapApiJobToDashboardJob(job, applications, campaignSummary, ledgerSummary),
                    applicationsCount: applications.length,
                };
            } catch (error) {
                log.error('Failed to process job for dashboard', error as Error, {
                    jobHash: job.hash,
                    jobTitle: job.title,
                });
                // Still include the job but with 0 applications and no ledger data

                return {
                    // eslint-disable-next-line no-undefined
                    job: mapApiJobToDashboardJob(job, [], undefined, ledgerSummary),
                    applicationsCount: 0,
                };
            }
        });

        const jobResults = await Promise.all(jobPromises);

        const dashboardJobs = jobResults.map((result) => result.job);
        const totalApplications = jobResults.reduce((sum, result) => sum + result.applicationsCount, 0);

        log.info('Dashboard data fetched successfully', {
            jobCount: dashboardJobs.length,
            totalApplications,
        });

        return {
            jobs: dashboardJobs,
            totalApplications,
        };
    } catch (error) {
        log.error('Failed to fetch dashboard data', error as Error);

        return {
            jobs: [],
            totalApplications: 0,
            error: 'Failed to load dashboard data. Please try again later.',
        };
    }
}
