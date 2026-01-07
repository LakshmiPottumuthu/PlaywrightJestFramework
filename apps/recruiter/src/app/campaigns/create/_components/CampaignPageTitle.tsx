import { Divider, Icon } from '@cv-library/ui';

interface CampaignPageTitleProps {
    description?: string;
    icon: string;
    title: string;
    disableDivider?: boolean;
}

export default function CampaignPageTitle({
    description,
    icon,
    title,
    disableDivider = false,
}: CampaignPageTitleProps) {
    return (
        <>
            <h1 className="gap-m textsize-display-m font-heading text-heading flex items-center font-semibold">
                <Icon name={icon} size="xxl" weight={600} />
                {title}
            </h1>
            {description && <p className="textsize-body-m text-body-subtle mt-s">{description}</p>}
            {!disableDivider && <Divider className="my-xl" />}
        </>
    );
}
