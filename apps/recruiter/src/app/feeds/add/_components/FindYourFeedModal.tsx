'use client';

import { Dialog, DialogClose, DialogContent, DialogHeader, DialogTitle, Divider } from '@cv-library/ui';

import { useDialog } from '@/hooks/useDialog';

const FindYourFeedModal = () => {
    const { isOpen, open, close } = useDialog();

    return (
        <div className="relative z-10">
            <p className="mt-s textsize-body-s text-body-subtle">
                {"Don't have a feed link? "}
                <button
                    className="text-link hover:text-resume-blue cursor-pointer underline"
                    type="button"
                    onClick={open}
                >
                    View guidance on how to find yours
                </button>
            </p>
            <Dialog open={isOpen} onClose={close} size="lg" className="p-l lg:pb-xl max-w-[665px]">
                <DialogHeader className="pb-l px-0! py-0">
                    <DialogTitle>How to find your XML feed URL</DialogTitle>
                    <DialogClose />
                </DialogHeader>
                <Divider />
                <DialogContent className="pt-l px-0! py-0">
                    <div className="lg:px-l">
                        <p className="textsize-body-m text-body">
                            Most applicant tracking systems (ATS) or job-posting tools can provide you with a public XML
                            feed containing your live job listings. This is usually the same feed you use to distribute
                            jobs to other job boards.
                        </p>
                        <p className="mt-l textsize-body-m text-body">
                            If you&apos;re unsure where to start, check your ATS settings for a section labelled{' '}
                            <span className="font-semibold">“Job feeds”</span>,{' '}
                            <span className="font-semibold">“Integrations”</span>,{' '}
                            <span className="font-semibold">“Export”</span>,{' '}
                            <span className="font-semibold">“API”</span>, or{' '}
                            <span className="font-semibold">“Job board distribution”</span>. The XML feed will normally
                            appear as a web link ending in .xml (for example:{' '}
                            <span className="text-info font-semibold">https://yourcompany.com/jobfeed.xml</span>).
                        </p>
                        <p className="mt-l textsize-body-m text-body">
                            If you can&apos;t see anything in your settings, contact your ATS support team and ask for
                            your <span className="text-info font-semibold">public XML job feed URL</span>. They should
                            be able to share a link you can paste straight into Resume-Library. If you manage jobs
                            through a smaller system or directly on a job board, ask them whether they can provide an
                            XML export of your current job postings.
                        </p>
                        <p className="mt-l textsize-body-m text-body">
                            Once you have the link, return to this page and paste it into the{' '}
                            <span className="font-semibold">“Feed URL”</span> field to continue.
                        </p>
                    </div>
                </DialogContent>
            </Dialog>
        </div>
    );
};

FindYourFeedModal.displayName = 'FindYourFeedModal';

export default FindYourFeedModal;
