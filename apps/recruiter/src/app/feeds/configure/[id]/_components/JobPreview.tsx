import { useRef, useState } from 'react';

import Dialog, { DialogClose, DialogContent, DialogHeader, DialogTitle } from '@cv-library/ui/components/Dialog';
import Divider from '@cv-library/ui/components/Divider';
import FloatingActionButton from '@cv-library/ui/components/FloatingActionButton';

import { cn } from '@/_lib/utils';

import { PreviewItem } from '../_types';
import JobPreviewItem from './JobPreviewItem';

interface JobPreviewProps {
    items: PreviewItem[];
}

const JobPreview = ({ items }: JobPreviewProps) => {
    const [isOpen, setIsOpen] = useState(false);
    const refTest = useRef<HTMLButtonElement>(null);

    const handleToggleDialog = () => {
        // FIXME: We should move focus to the dialog when opened but the Dialog currently
        // doesn't forward refs correctly to allow this.
        // The dialog is next in the tab order so less of an issue for now.
        setIsOpen((prev) => !prev);
    };

    const handleCloseDialog = () => {
        if (refTest.current) {
            refTest.current.focus();
        }

        setIsOpen(false);
    };

    return (
        <div className="relative z-1 shrink-0">
            <FloatingActionButton
                className={cn(
                    'z-11 max-lg:static! max-lg:rounded-none! max-lg:border-none! max-lg:bg-transparent! max-lg:p-0!',
                    'max-lg:shadow-none! max-lg:**:transition-none! max-lg:[&_span]:group-focus-within:text-[#013269]! max-lg:[&_span]:group-hover:text-[#013269]!'
                )}
                label="Preview Job View"
                labelMobile="Preview"
                labelClose="Show me"
                labelOpen="Close Preview"
                onClick={handleToggleDialog}
                isOpen={isOpen}
                iconName="visibility"
                ref={refTest}
            />
            <Dialog
                className="lg:pb-xl! z-1 max-lg:max-h-[90vh] max-md:p-4! lg:fixed! lg:bottom-52! lg:left-1/2! lg:max-h-[50%]! lg:w-4/5! lg:max-w-[800px]! lg:translate-x-[-50%]!"
                open={isOpen}
                onClose={handleCloseDialog}
            >
                <DialogHeader className="md:pb-l px-0! py-0 pb-4">
                    <div>
                        <DialogTitle>Job Preview</DialogTitle>
                        <p className="text-body-subtle textsize-body-m">
                            Please review the mapping of your XML fields below
                        </p>
                    </div>
                    <DialogClose className="lg:hidden!" />
                </DialogHeader>
                <Divider />
                <DialogContent className="md:pt-l px-0! py-0 pt-4">
                    <dl className="gap-s flex flex-col">
                        {items.map((item) => (
                            <JobPreviewItem item={item} key={item.label} />
                        ))}
                    </dl>
                </DialogContent>
            </Dialog>
        </div>
    );
};

JobPreview.displayName = 'JobPreview';

export default JobPreview;
