import JobStatusChip from '@/app/_shared/JobStatusChip';
import { JobStatusType } from '@/services/_types/dashboard';

import { JobTitle } from '../manageCampaignJobsDialog/tables/TitleCell';
import { CampaignJobsCell } from '../types';

export const JobTitleCell = ({ row }: CampaignJobsCell) => {
    const { title, location } = row.original;

    return <JobTitle title={title} location={location} />;
};

export const StatusCell = ({ getValue }: CampaignJobsCell) => {
    const status = getValue<JobStatusType>();

    return <JobStatusChip status={status} />;
};

export const RefCell = ({ row }: CampaignJobsCell) => {
    const refID = row.original.refID;

    return <span className="textsize-body-s font-body-primary text-body">{refID}</span>;
};
