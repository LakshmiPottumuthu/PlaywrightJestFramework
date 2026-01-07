import { ComponentProps, PropsWithChildren } from 'react';

import { Button, Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from '@cv-library/ui';

import { EXIT_DIALOG_SETTINGS } from '../constants';

interface ExitDialogProps extends Pick<ComponentProps<typeof Dialog>, 'open' | 'onClose'>, PropsWithChildren {
    label: string;
    onPrimaryClick: () => void;
}

export const ExitDialog = ({ children, open, onClose, label, onPrimaryClick }: ExitDialogProps) => {
    const settings = (label && EXIT_DIALOG_SETTINGS[label]) || EXIT_DIALOG_SETTINGS.default;
    const title = settings?.title || `Exit ${label}?`;

    return (
        <Dialog size="md" open={open} onClose={onClose}>
            {children || (
                <>
                    <DialogHeader className="text-left">
                        <DialogTitle className="">{title}</DialogTitle>
                    </DialogHeader>
                    <DialogContent className="textsize-body-l text-body gap-m flex flex-col text-left font-normal">
                        {Array.isArray(settings?.content) ? (
                            settings.content.map((line, index) => <p key={index}>{line}</p>)
                        ) : (
                            <p>{settings?.content || ''}</p>
                        )}
                    </DialogContent>
                    <DialogFooter className="w-full">
                        <Button color="tertiary" className={settings?.cancelFlex ? 'flex-1' : ''} onClick={onClose}>
                            {settings?.cancelLabel}
                        </Button>
                        <Button
                            onClick={() => {
                                onClose?.();
                                onPrimaryClick();
                            }}
                            color="secondary"
                            icon={settings?.confirmIcon}
                            iconSize="lg"
                            className={settings?.confirmFlex ? 'flex-1' : ''}
                        >
                            {settings?.confirmLabel}
                        </Button>
                    </DialogFooter>
                </>
            )}
        </Dialog>
    );
};
