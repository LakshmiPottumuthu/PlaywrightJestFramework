import { ComponentProps, useState } from 'react';

import { useParams } from 'next/navigation';

import {
    Button,
    Chip,
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    Divider,
    Icon,
    TabWrapper,
} from '@cv-library/ui';
import { Form, Formik, FormikHelpers } from 'formik';

import FormField from '@/app/_shared/FormField';
import { DEFAULT_BID_VALUE } from '@/app/campaigns/create/_components/createCampaignForm/initialValues';
import { CostType } from '@/app/campaigns/create/types';
import { campaignsData } from '@/app/campaigns/mockData';
import { JobStatus } from '@/services/_types/dashboard';

import { MOCK_CAMPAIGN_JOBS } from '../../mockedJobs';
import { createSettingsValidationSchema } from './schemas';
import { AddDraftJobsTable } from './tables/AddDraftJobsTable';
import { ManageCampaignJobsTable } from './tables/ManageCampaignJobsTable';
import { ManageCampaignJobsFormValues } from './types';

export const ManageCampaignJobsDialog = ({
    open,
    onClose,
}: Pick<ComponentProps<typeof Dialog>, 'open' | 'onClose'>) => {
    const [activeTab, setActiveTab] = useState(0);
    const { hash: campaignId } = useParams();

    // TODO: remove mocked data after BE integration
    const campaign = campaignsData.campaigns.find((c) => c.hash === campaignId);
    const campaignJobs = MOCK_CAMPAIGN_JOBS.filter(
        (j) => j.campaign_hash === campaignId && j.state === JobStatus.Active
    );
    const draftJobs = MOCK_CAMPAIGN_JOBS.filter((j) => j.state === JobStatus.Draft);

    if (!campaign) return null;

    const processedDraftJobs = draftJobs.map((job) => ({
        ...job,
        bid_value: DEFAULT_BID_VALUE,
    }));

    const initialValues: ManageCampaignJobsFormValues = {
        campaignJobs,
        draftJobs: processedDraftJobs,
        selectedDraftJobIds: [],
        defaultBid: DEFAULT_BID_VALUE,
    };

    const priceModel = campaign.budget.type;
    const campaignJobsCount = campaignJobs.length;
    const draftJobsCount = draftJobs.length;

    const validationSchema = createSettingsValidationSchema(priceModel);

    const handleFormSubmit = async (
        values: ManageCampaignJobsFormValues,
        { setSubmitting }: FormikHelpers<ManageCampaignJobsFormValues>
    ) => {
        const campaignJobsPayload = values.campaignJobs;

        const newDraftsPayload = values.draftJobs.filter((job) => values.selectedDraftJobIds.includes(job.job_hash));

        console.log('PAYLOAD:', {
            campaignJobs: campaignJobsPayload,
            newDrafts: newDraftsPayload,
        });

        setSubmitting(false);
    };

    const handleDefaultBidChange = (
        val: string | undefined,
        currentValues: ManageCampaignJobsFormValues,
        setFieldValue: FormikHelpers<ManageCampaignJobsFormValues>['setFieldValue']
    ) => {
        const newDefaultBid = val ? parseFloat(val) : 0;

        const previousDefault = currentValues.defaultBid;

        setFieldValue('defaultBid', newDefaultBid);

        const updatedDraftJobs = currentValues.draftJobs.map((job) => {
            if (!job.bid_value || job.bid_value === previousDefault) {
                return { ...job, bid_value: newDefaultBid };
            }

            return job;
        });

        setFieldValue('draftJobs', updatedDraftJobs);
    };

    return (
        <Dialog size="lg" open={open} onClose={onClose} className="flex max-h-[90vh] w-203.5! flex-col p-0!">
            <>
                <DialogHeader className="px-l pt-l shrink-0 pb-4 text-left" withDivider>
                    <div className="flex-1">
                        <DialogTitle>Manage Campaign Jobs</DialogTitle>
                        <DialogDescription>{campaign.name}</DialogDescription>
                    </div>
                </DialogHeader>

                <Formik<ManageCampaignJobsFormValues>
                    initialValues={initialValues}
                    enableReinitialize
                    validationSchema={validationSchema}
                    onSubmit={handleFormSubmit}
                >
                    {({ dirty, isSubmitting, handleSubmit, values, setFieldValue }) => (
                        <Form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col overflow-hidden">
                            <DialogContent className="px-l pb-3-xl flex-1 overflow-y-auto pt-4">
                                <div className="gap-s flex w-full flex-col">
                                    <div className="flex items-center justify-between">
                                        <dt className="textsize-body-s font-body-secondary text-heading">
                                            Campaign Configuration:
                                        </dt>
                                        <dd>
                                            <Chip size="sm" className="px-2">
                                                <Icon name="highlight_mouse_cursor" />
                                                Manual
                                            </Chip>
                                        </dd>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <dt className="textsize-body-s font-body-secondary text-heading">
                                            Pricing Model:
                                        </dt>
                                        <dd className="textsize-body-m text-body font-body-primary">
                                            CPA (cost per application)
                                        </dd>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <dt className="textsize-body-s font-body-secondary text-heading">
                                            Total Budget:
                                        </dt>
                                        <dd className="textsize-body-m text-body font-body-primary">$5,000</dd>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <dt className="textsize-body-s font-body-secondary text-heading">Daily Cap:</dt>
                                        <dd className="textsize-body-m text-body font-body-primary">$250</dd>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <dt className="textsize-body-s font-body-secondary text-heading">
                                            Job Bid Range (Lowest/Highest):
                                        </dt>
                                        <dd className="textsize-body-m text-body font-body-primary">$4.00 - $7.50</dd>
                                    </div>
                                </div>
                                <Divider />
                                <TabWrapper
                                    items={[
                                        {
                                            label: `Campaign jobs (${campaignJobsCount})`,
                                            color: 'secondary',
                                            icon: 'campaign',
                                            iconProps: {
                                                size: 'xl',
                                                fill: 1,
                                                weight: 400,
                                            },
                                        },
                                        {
                                            label: `Draft jobs (${draftJobsCount})`,
                                            color: 'secondary',
                                            icon: 'add',
                                            iconProps: {
                                                size: 'xl',
                                                fill: 1,
                                                weight: 400,
                                            },
                                        },
                                    ]}
                                    activeIndex={activeTab}
                                    onChange={setActiveTab}
                                    variant="filled"
                                    fullWidth
                                />

                                <div className="mt-2 min-h-75">
                                    {activeTab === 0 && (
                                        <div>
                                            <div className="gap-l mb-4 flex flex-col">
                                                <p className="font-body-primary textsize-body-m text-body">
                                                    In the table below you will see the jobs already included in this
                                                    campaign, where you can edit the bids.
                                                </p>
                                                <FormField
                                                    name={'bid'}
                                                    label="Default Bid ($)"
                                                    showClearIcon={false}
                                                    inputProps={{
                                                        placeholder: 'e.g 5.00',
                                                        icon: {
                                                            name: 'attach_money',
                                                            position: 'left',
                                                            size: 'lg',
                                                        },
                                                        type: 'number',
                                                        onValueChange: (val) =>
                                                            handleDefaultBidChange(val, values, setFieldValue),
                                                    }}
                                                />
                                            </div>
                                            <div className="flex justify-between">
                                                <p className="font-body-secondary textsize-body-s mb-2">{`Available jobs (${campaignJobsCount})`}</p>
                                                <p className="font-body-primary textsize-body-s text-body">
                                                    Sorted By: Most Recent
                                                </p>
                                            </div>

                                            <ManageCampaignJobsTable
                                                data={values.campaignJobs}
                                                priceModel={campaign.budget.type as CostType}
                                            />
                                        </div>
                                    )}

                                    {activeTab === 1 && (
                                        <div>
                                            <p className="font-body-primary textsize-body-m text-body mb-4">
                                                In the table below you can see draft jobs in your account, pick from
                                                below to add into the campaign.
                                            </p>
                                            <p className="font-body-secondary textsize-body-s mb-2">{`Available jobs (${draftJobsCount})`}</p>

                                            <AddDraftJobsTable
                                                data={values.draftJobs}
                                                priceModel={campaign.budget.type as CostType}
                                            />
                                        </div>
                                    )}
                                </div>
                            </DialogContent>

                            <DialogFooter className="px-l z-10 w-full shrink-0 bg-white py-4">
                                <Button color="primary" variant="outline" className="flex-0" onClick={onClose}>
                                    Cancel
                                </Button>
                                <Button
                                    disabled={!dirty || isSubmitting}
                                    className="flex-1"
                                    variant="filled"
                                    color="primary"
                                    icon="check_circle"
                                    iconSize="lg"
                                    type="submit"
                                >
                                    Save Changes
                                </Button>
                            </DialogFooter>
                        </Form>
                    )}
                </Formik>
            </>
        </Dialog>
    );
};
