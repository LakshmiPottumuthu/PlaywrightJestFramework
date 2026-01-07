import { create } from 'zustand';

type Job = {
    title: string;
    hash: string;
    reference?: string;
};

type SubheaderState = {
    job: Job;
    setJob: (job: Job) => void;
};

export const useSubheaderStore = create<SubheaderState>((set) => ({
    job: { title: '', hash: '', reference: '' },
    setJob: (job) => set({ job }),
}));
