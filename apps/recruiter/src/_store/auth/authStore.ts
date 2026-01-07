'use client';

import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

import { HydrationInterface } from '../types';

interface UserCredentials {
    email?: string;
    password?: string;
}

interface AuthStateLocalStorage {
    timerCount: number;
    isTimerActive: boolean;
    currentTimeMilliseconds: Date[];
    isAdminUser?: boolean; // just for testing purposes, we can set it manually from inspect tool
}

export type LoginStepType = 'initLogin' | 'login' | 'createAccount' | 'forgotPassword';

interface AuthStateStorage {
    userCredentials: UserCredentials | null;
}

interface AuthStateLocal {
    loginStep: LoginStepType;
}

interface AuthActionsSessionStorage {
    updateCredentials: (cred: UserCredentials) => void;
    updateEmail?: (email: string) => void;
}

interface AuthActionsLocalStorage {
    setTimerCount: (count: number) => void;
    setIsTimerActive: (isActive: boolean) => void;
    setCurrentTimeMilliseconds: (date: Date | null) => void;
    setIsAdminUser?: (isAdmin: boolean) => void;
}

interface AuthActionsLocal {
    updateLoginStep: (newStep: LoginStepType) => void;
}

type AuthStoreSessionStorageType = AuthStateStorage & AuthActionsSessionStorage & HydrationInterface;
type AuthStoreLocalStorageType = AuthStateLocalStorage & AuthActionsLocalStorage & HydrationInterface;
type AuthStoreLocalType = AuthStateLocal & AuthActionsLocal;

// Persist Store on SessionStorage
export const useAuthStoreSessionPersist = create<AuthStoreSessionStorageType>()(
    persist(
        (set, get) => ({
            userCredentials: null,
            updateCredentials: (state) =>
                set({
                    userCredentials: {
                        ...state,
                    },
                }),
            updateEmail: (state) =>
                set({
                    userCredentials: {
                        ...(get().userCredentials ?? {}),
                        email: state,
                    },
                }),
            _hasHydrated: false,
            setHasHydrated: (state) => set({ _hasHydrated: state }),
        }),
        {
            name: 'auth-storage',
            storage: createJSONStorage(() => sessionStorage),
            partialize: (state) => ({ userCredentials: state.userCredentials }),
            onRehydrateStorage: (state) => () => state.setHasHydrated(true),
        }
    )
);

// Persist Store on LocalStorage
export const useAuthStoreLocalPersist = create<AuthStoreLocalStorageType>()(
    persist(
        (set, get) => ({
            isTimerActive: false,
            timerCount: 0,
            currentTimeMilliseconds: [],
            isAdminUser: false,
            _hasHydrated: false,
            setTimerCount: (state) => set({ timerCount: state }),
            setCurrentTimeMilliseconds: (time: Date | null) => {
                const currentDate = get().currentTimeMilliseconds;
                if (time === null) {
                    return set({ currentTimeMilliseconds: currentDate });
                }
                if (currentDate.length >= 0 && currentDate.length < 1) {
                    return set({ currentTimeMilliseconds: [...currentDate, time] });
                }

                if (currentDate.length === 2) {
                    const aux = currentDate[currentDate.length - 1];

                    return set({ currentTimeMilliseconds: [aux, time] });
                }

                const updatedDates = [...currentDate, time];

                return set({
                    currentTimeMilliseconds: updatedDates,
                });
            },
            setIsTimerActive: (state) => set({ isTimerActive: state }),
            setIsAdminUser: (state) => set({ isAdminUser: state }),
            setHasHydrated: (state) => set({ _hasHydrated: state }),
        }),
        {
            name: 'auth-storage-local',
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({
                isTimerActive: state.isTimerActive,
                timerCount: state.timerCount,
                currentTimeMilliseconds: state.currentTimeMilliseconds,
                isAdminUser: state.isAdminUser,
            }),
            onRehydrateStorage: (state) => () => state.setHasHydrated(true),
        }
    )
);

// Local State Store
export const useAuthStoreLocal = create<AuthStoreLocalType>()((set) => ({
    loginStep: 'initLogin',
    updateLoginStep: (state) =>
        set({
            loginStep: state,
        }),
}));
