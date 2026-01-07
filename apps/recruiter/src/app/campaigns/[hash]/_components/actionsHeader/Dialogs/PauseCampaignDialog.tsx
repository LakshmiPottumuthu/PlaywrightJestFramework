import { ComponentProps } from 'react';

import { Button, Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@cv-library/ui';

interface PauseCampaignDialogProps extends Pick<ComponentProps<typeof Dialog>, 'open' | 'onClose'> {
    isLoading?: boolean;
    onSubmit: VoidFunction;
}

export const PauseCampaignDialog = ({ isLoading, open, onClose, onSubmit }: PauseCampaignDialogProps) => (
    <Dialog size="sm" open={open} onClose={onClose} className="lg:max-h-[98vh]!">
        <>
            <DialogHeader>
                <DialogTitle>Pause Campaign?</DialogTitle>
            </DialogHeader>
            <DialogContent className="pb-xl">
                <p>
                    Pausing this campaign will lock your campaign budget away from the jobs in this campaign. Jobs will
                    remain accessible to candidates, but will not have any performance boosting applied during this
                    period.
                </p>
                <p>
                    <span className="font-semibold">Please note:</span> due to normal processing delays, you may see
                    some ongoing spend for up to 24 hours after pausing.
                </p>
                <p>You can resume this campaign at any time if there is remaining budget.</p>
                <p className="font-semibold">Are you sure you want to pause this campaign?</p>
            </DialogContent>
            <DialogFooter className="flex-col md:flex-row">
                <Button color="tertiary" className="flex-1" onClick={onClose}>
                    Cancel
                </Button>
                <Button
                    className="flex-3"
                    color="secondary"
                    disabled={isLoading}
                    icon="pause"
                    iconSize="lg"
                    onClick={onSubmit}
                >
                    Yes, Pause Campaign
                </Button>
            </DialogFooter>
        </>
    </Dialog>
);

PauseCampaignDialog.displayName = 'PauseCampaignDialog';
