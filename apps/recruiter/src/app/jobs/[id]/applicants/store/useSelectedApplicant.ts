import { create } from 'zustand';

import { type ApplicantWithIndex } from '../../_types';

type SelectedApplicantState = {
    selectedApplicant: ApplicantWithIndex | null;
    setSelectedApplicant: (application: ApplicantWithIndex) => void;
    clearSelectedApplicant: () => void;
};

export const useSelectedApplicantStore = create<SelectedApplicantState>((set) => ({
    selectedApplicant: null,
    setSelectedApplicant: (selectedApplicant) => set({ selectedApplicant }),
    clearSelectedApplicant: () => set({ selectedApplicant: null }),
}));
