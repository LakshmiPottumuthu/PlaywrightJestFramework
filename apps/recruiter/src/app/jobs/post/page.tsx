'use client';

import React from 'react';

import CreateJobForm from './forms/CreateJobForm';

const CreateJobPage = () => (
    <div className="p-xl flex h-full flex-1 flex-col items-center overflow-auto">
        <div className="max-w-[916px]">
            <CreateJobForm />
        </div>
    </div>
);

export default CreateJobPage;
