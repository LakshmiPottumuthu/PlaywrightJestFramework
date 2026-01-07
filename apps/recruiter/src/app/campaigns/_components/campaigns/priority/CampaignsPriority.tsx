'use client';

import {
    Button,
    Dialog,
    DialogClose,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    Divider,
} from '@cv-library/ui';

import { useDialog } from '@/hooks/useDialog';
import { CampaignItem } from '@/services/_types/campaigns';

import CampaignsPriorityItem from './CampaignsPriorityItem';
import { useCampaignsPriority } from './_hooks/useCampaignsPriority';

interface CampaignsPriorityProps {
    campaigns: CampaignItem[];
}

export default function CampaignsPriority({ campaigns }: CampaignsPriorityProps) {
    const { isOpen, open, close } = useDialog();

    const {
        disabled,
        orderedCampaigns,
        methods: { handleCancel, handleConfirm, handleDown, handleUp },
    } = useCampaignsPriority(campaigns, close);

    return (
        <>
            <Button iconSize="lg" onClick={open} variant="outline" color="secondary" icon="tune">
                Priority
            </Button>
            <Dialog
                className="z-[1000] lg:max-h-[94vh]"
                closeOnBackdropClick={false}
                onClose={close}
                open={isOpen}
                size="lg"
            >
                <DialogHeader className="md:pb-l px-0! py-0 pb-4">
                    <div>
                        <DialogTitle>Feed Campaigns Priority</DialogTitle>
                        <DialogDescription>
                            Jobs can only exist in a single campaign at a time - set your priority here
                        </DialogDescription>
                    </div>
                    <DialogClose className="lg:hidden!" />
                </DialogHeader>
                <Divider />
                <DialogContent className="md:pt-l px-0! py-0 pt-4">
                    <p className="text-body-subtle textsize-body-m">
                        Move your feed campaigns to your preferred order of priority. In cases of jobs (from a feed)
                        being applicable to several feed campaigns at once, the priority order will ensure these jobs
                        are diverted to the higher priority feed campaigns.{' '}
                    </p>
                    <div className="mb-l">
                        <p className="textsize-body-s mb-xs font-semibold">
                            Feed Campaigns Priority Order (High to Low)
                        </p>
                        <ul className="space-y-4 [counter-reset:item]">
                            {orderedCampaigns?.map((campaign, i) => (
                                <li
                                    className="before:text-body-subtle before:textsize-heading-m gap-l flex items-center [counter-increment:item] before:font-semibold before:content-[counter(item)]"
                                    key={campaign?.hash}
                                >
                                    <CampaignsPriorityItem
                                        disabledDown={i === campaigns?.length - 1}
                                        disabledUp={i === 0}
                                        jobsCount={campaign?.jobs?.length}
                                        name={campaign?.name}
                                        onDown={() => handleDown(i)}
                                        onUp={() => handleUp(i)}
                                    />
                                </li>
                            ))}
                        </ul>
                    </div>
                </DialogContent>
                <DialogFooter withDivider>
                    <Button onClick={handleCancel} variant="outline" color="primary" className="flex-1">
                        Cancel
                    </Button>
                    <Button
                        className="flex-1"
                        disabled={disabled}
                        icon="check_circle"
                        iconSize="lg"
                        onClick={handleConfirm}
                    >
                        Confirm Priority Order
                    </Button>
                </DialogFooter>
            </Dialog>
        </>
    );
}
