'use client';

import React, { useEffect } from 'react';

import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle, Divider } from '@cv-library/ui';

import { useDialog } from '@/hooks/useDialog';
import { useResizeDevice } from '@/hooks/useResizeDevice';
import { useGetJobAdsByHashQuery } from '@/services/job-ads/job-ads.queries';
import { useJobApplications } from '@/services/job-applications/job-applications.queries';

import { useSubheaderStore } from '../_components/Subheader/store/useSubheaderStore';
import { ApplicantContent, Footer, SideBar } from './_components';
import { useSelectedApplicantStore } from './store/useSelectedApplicant';

function ApplicantManagment({ jobHash }: { jobHash: string }) {
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { data: job, isLoading: isJobLoading, isFetching: isJobFetching } = useGetJobAdsByHashQuery({ jobHash });
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { data: jobApplications, isLoading, isFetching } = useJobApplications(jobHash ?? '');

    const setJob = useSubheaderStore((state) => state.setJob);
    const { selectedApplicant, setSelectedApplicant, clearSelectedApplicant } = useSelectedApplicantStore();

    const { isMobileOrTablet } = useResizeDevice();
    const { isOpen, open, close } = useDialog();
    const applicants = jobApplications || [];

    useEffect(
        () => () => clearSelectedApplicant(),
        // eslint-disable-next-line react-hooks/exhaustive-deps
        []
    );

    useEffect(() => {
        setJob({
            title: job?.title,
            hash: jobHash,
            reference: 'JOB-2024-001',
        });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [job?.title, jobHash]);

    useEffect(() => {
        if (!selectedApplicant && !isLoading) {
            setSelectedApplicant({ ...applicants?.[0], index: 0 });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [jobApplications, isLoading, selectedApplicant]);

    return (
        <div className="flex h-full w-full overflow-auto!">
            <SideBar
                applicants={applicants}
                onSelect={(a) => {
                    setSelectedApplicant(a);
                    open();
                }}
            />
            {!isMobileOrTablet && selectedApplicant && (
                <div className="flex-1">
                    <ApplicantContent selectedApplicant={selectedApplicant} />
                </div>
            )}
            <Dialog open={isOpen && isMobileOrTablet} onClose={close} size="lg">
                <DialogHeader>
                    <div className="flex-1">
                        <DialogTitle>Applicant Profile</DialogTitle>
                    </div>
                    <DialogClose />
                </DialogHeader>
                <Divider className="w-[90%] self-center" />
                {selectedApplicant && (
                    <DialogContent className="p-0!">
                        <ApplicantContent selectedApplicant={selectedApplicant} hideFooter className="w-full!" />
                    </DialogContent>
                )}
                <Divider className="w-[90%] self-center" />
                <DialogFooter className="px-0 py-0">
                    <div className="w-full">
                        <Footer className="relative flex w-full" />
                    </div>
                </DialogFooter>
            </Dialog>
            {!selectedApplicant && (
                <main className="gap-l pt-xxl flex flex-col items-center justify-center">
                    <h2 className="gap-s px-xs textsize-heading-m flex items-center font-semibold">
                        No applicants yet
                    </h2>
                </main>
            )}
        </div>
    );
}

ApplicantManagment.displayName = 'ApplicantManagment';

export default ApplicantManagment;
