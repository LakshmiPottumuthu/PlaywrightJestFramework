'use client';

import { useState } from 'react';

import { useRouter } from 'next/navigation';

import { Button } from '@cv-library/ui';
import { Form, Formik } from 'formik';

import FormField from '@/app/_shared/FormField';
import { ROUTES } from '@/constants/routes';

import { ADD_FEED_INITIAL_VALUES, addFeedSchema } from '../_constants';
import { AddFeedFormValues, LoadingState } from '../_types';
import AddErrorNotification from './AddErrorNotification';
import AddFeedLoading from './AddFeedLoading';
import FindYourFeedModal from './FindYourFeedModal';

const AddFeedForm = () => {
    const router = useRouter();
    const [loadingState, setLoadingState] = useState<LoadingState>('idle');
    const [showDefaultError, setShowDefaultError] = useState(false);

    const handleSubmit = async (values: AddFeedFormValues) => {
        // FIXME: When form submission logic is implemented, update this accordingly
        console.log('Form submitted with values:', values);

        setShowDefaultError(false);
        setLoadingState('locating');

        await new Promise((resolve) => setTimeout(resolve, 4000));

        setLoadingState('analysing');

        await new Promise((resolve) => setTimeout(resolve, 4000));

        // Randomly simulate success or error for demonstration purposes
        if (Math.random() < 0.5) {
            setShowDefaultError(true);
            setLoadingState('idle');
        } else {
            router.push(`${ROUTES.FEEDS.CONFIGURE(2)}`);
        }
    };

    return (
        <>
            <Formik initialValues={ADD_FEED_INITIAL_VALUES} validationSchema={addFeedSchema} onSubmit={handleSubmit}>
                {({ isSubmitting }) => (
                    <Form className="gap-xl flex w-full flex-col items-start self-stretch py-8" noValidate>
                        {showDefaultError && <AddErrorNotification />}
                        <div className="w-full">
                            <FormField
                                name={'feedUrl'}
                                label="Feed URL*"
                                showClearIcon={false}
                                inputProps={{ placeholder: 'Paste XML Feed URL here' }}
                            />
                            <FindYourFeedModal />
                        </div>
                        <FormField
                            name={'jobElement'}
                            label="What is the XML job element called?*"
                            showClearIcon={false}
                            inputProps={{
                                placeholder: 'Provide job element name here',
                            }}
                        />
                        <Button
                            type="submit"
                            variant="filled"
                            color="secondary"
                            icon="arrow_right_alt"
                            iconSize="lg"
                            disabled={isSubmitting}
                        >
                            Check My Feed
                        </Button>
                    </Form>
                )}
            </Formik>
            <div role="status">
                <AddFeedLoading loadingState={loadingState} />
            </div>
        </>
    );
};

AddFeedForm.displayName = 'AddFeedForm';

export default AddFeedForm;
