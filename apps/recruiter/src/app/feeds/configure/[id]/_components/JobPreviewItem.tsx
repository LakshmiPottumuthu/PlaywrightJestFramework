import Card from '@cv-library/ui/components/Card';
import { Icon } from '@cv-library/ui/components/Icon';

import { cn } from '@/_lib/utils';

import { PreviewItem } from '../_types';

interface JobPreviewItemProps {
    item: PreviewItem;
}

const JobPreviewItem = ({ item }: JobPreviewItemProps) => {
    const { label, value, icon } = item;

    const emptyMappingDisplay = 'Select an XML field to display a preview';
    const valueClass = value ? 'text-body' : 'text-placeholder';

    return (
        <Card variant="outlined" className="border-primary gap-m flex items-center">
            <Icon name={icon || 'info'} size="xl" />
            <div>
                <dt className="text-heading textsize-body-s font-body-secondary">{label}</dt>
                <dd className={cn('textsize-body-m mt-xxs wrap-anywhere', valueClass)}>
                    {value || emptyMappingDisplay}
                </dd>
            </div>
        </Card>
    );
};

JobPreviewItem.displayName = 'JobPreviewItem';

export default JobPreviewItem;
