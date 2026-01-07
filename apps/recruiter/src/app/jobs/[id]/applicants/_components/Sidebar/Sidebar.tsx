import React, { ComponentProps, useEffect, useMemo, useState } from 'react';

import { AvatarStack, Divider, Dropdown, Input } from '@cv-library/ui';
import dayjs from 'dayjs';

import { FullApplication } from '@/services/job-applications/job-applications.service';

import { ApplicantWithIndex } from '../../../_types';
import { useSelectedApplicantStore } from '../../store/useSelectedApplicant';
import ApplicantCard from './_components/ApplicantCard';

interface SidebarProps {
    applicants: FullApplication[];
    onSelect: (applicant: ApplicantWithIndex) => void;
}

// Haversine formula to calculate distance between two coordinates
const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
    const R = 6371; // Earth's radius in kilometers
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

    return R * c;
};

const sortByProximity = (jobLat: number, jobLon: number) => (a: FullApplication, b: FullApplication) => {
    // API has lat/lon swapped: point.lat contains longitude, point.lon contains latitude
    const aLat = a['candidate.location.point.lon']; // This is latitude
    const aLon = a['candidate.location.point.lat']; // This is longitude
    const bLat = b['candidate.location.point.lon']; // This is latitude
    const bLon = b['candidate.location.point.lat']; // This is longitude

    // If either candidate doesn't have location, push them to the end
    if (!aLat || !aLon) return 1;
    if (!bLat || !bLon) return -1;

    const distanceA = calculateDistance(jobLat, jobLon, aLat, aLon);
    const distanceB = calculateDistance(jobLat, jobLon, bLat, bLon);

    return distanceA - distanceB;
};

const sortByAppliedAt = (a: FullApplication, b: FullApplication) => {
    const diff = dayjs(a['application.created_at']).valueOf() - dayjs(b['application.created_at']).valueOf();

    return -diff;
};

type SortBy = 'date_desc' | 'location';

const sortOptions: { label: string; value: SortBy }[] = [
    {
        label: 'Recent',
        value: 'date_desc',
    },
    {
        label: 'Location',
        value: 'location',
    },
];

const sortApplicantsBy = (applicants: FullApplication[], sortBy: SortBy): FullApplication[] => {
    if (sortBy === 'location' && applicants.length > 0) {
        // All applicants are for the same job, so get job location from first applicant
        const jobLat = applicants[0]['job.location.latitude'];
        const jobLon = applicants[0]['job.location.longitude'];

        if (jobLat && jobLon) {
            return [...applicants].sort(sortByProximity(jobLat, jobLon));
        }
    }

    return [...applicants].sort(sortByAppliedAt);
};

type InputIconVariant = 'search' | 'clear';

const Sidebar: React.FC<SidebarProps> = ({ applicants, onSelect }) => {
    const [sortBy, setSortBy] = useState<SortBy>(sortOptions[0].value);
    const [term, setTerm] = useState('');

    const [applicantList, setApplicantList] = useState(applicants);
    const { selectedApplicant } = useSelectedApplicantStore();

    const iconMap: Record<InputIconVariant, ComponentProps<typeof Input>['icon']> = {
        search: { name: 'search', position: 'right', size: 'lg' },
        clear: { name: 'cancel', position: 'right', size: 'lg', fill: 1, onClick: () => setTerm('') },
    };

    // Memoize date-sorted indices to avoid recalculating on every render
    const dateSortedIndices = useMemo(() => {
        const sortedHashes = [...applicants].sort(sortByAppliedAt).map((a) => a['application.hash']);

        return new Map(sortedHashes.map((hash, index) => [hash, index]));
    }, [applicants]);

    useEffect(() => {
        const handler = setTimeout(() => {
            if (term.trim().length < 2) {
                setApplicantList(applicants);
            } else {
                const filtered = applicants.filter((applicant) => {
                    const fullName = `${applicant['candidate.first_name']} ${applicant['candidate.last_name']}`;

                    return fullName.toLowerCase().includes(term.toLowerCase());
                });
                setApplicantList(filtered);
            }
        }, 300);

        return () => {
            clearTimeout(handler);
        };
    }, [term, applicants]);

    return (
        <div className="gap-m flex w-full max-w-[350px] flex-col items-center pl-0 shadow">
            <div className="gap-l p-m flex flex-col pb-2!">
                <div className="gap-m relative flex items-center justify-between">
                    <h2 className="textsize-heading-m font-semibold">Applicants ({applicants?.length})</h2>
                    <AvatarStack
                        names={applicants?.map((a) => `${a['candidate.first_name']} ${a['candidate.last_name']}`)}
                        size="sm"
                        showCount
                    />
                </div>
                <div className="gap-s flex">
                    <Input
                        value={term}
                        onChange={(e) => setTerm(e.target.value)}
                        name={''}
                        className="w-full"
                        placeholder="Search Names"
                        icon={term.length > 1 ? iconMap.clear : iconMap.search}
                    />
                    <Dropdown
                        name={'sort'}
                        onChange={(e) => setSortBy(e.target.value as SortBy)}
                        options={sortOptions}
                        initialSelectedValue={sortOptions[0]}
                        inputClassNames="w-full max-w-36"
                        disableSearch
                    />
                </div>
                <Divider />
            </div>
            <div className="p-m gap-s flex w-full flex-1 flex-col items-center overflow-y-scroll pt-0!">
                {sortApplicantsBy(applicantList, sortBy).map((applicant) => {
                    const dateSortedIndex = dateSortedIndices.get(applicant['application.hash']) ?? 0;

                    return (
                        <ApplicantCard
                            key={applicant['application.hash']}
                            index={dateSortedIndex}
                            applicant={applicant}
                            isActive={applicant['application.hash'] === selectedApplicant?.['application.hash']}
                            onClick={() => onSelect({ ...applicant, index: dateSortedIndex })}
                        />
                    );
                })}
            </div>
            {/* To be switched on once boost jobs cta behaviour is known */}
            {/* <div className="p-m">
                <Card
                    variant="outlined"
                    className={cn(
                        'flex min-h-[380px] w-full max-w-[300px] flex-col items-center text-center',
                        'border-info bg-accents-blueberry-50 border'
                    )}
                    role="button"
                >
                    <>
                        <Image
                            src="/images/applicant_management_boost_job.svg"
                            alt=""
                            width={200}
                            height={200}
                            className="object-contain"
                        />
                        <div className="gap-m flex flex-col">
                            <div>
                                <h3 className="textsize-heading-m font-semibold">Need more applications?</h3>
                                <p className="text-body-subtle">
                                    Boost your job visibility and attract more qualified candidates.
                                </p>
                            </div>
                            <Button icon="rocket_launch" iconSize="lg" className="w-full">
                                Boost Job Post
                            </Button>
                        </div>
                    </>
                </Card>
            </div> */}
        </div>
    );
};

export default Sidebar;
