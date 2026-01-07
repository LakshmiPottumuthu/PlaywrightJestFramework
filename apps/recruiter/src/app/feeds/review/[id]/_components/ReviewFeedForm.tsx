'use client';

import { useRouter } from 'next/navigation';

import Button from '@cv-library/ui/components/Button';
import { Stepper } from '@cv-library/ui/components/Stepper';
import { Form, Formik } from 'formik';

import FormField from '@/app/_shared/FormField';
import { FEED_FORMAT, FEED_SETUP_STEPS, FEED_SETUP_STEPS_STANDARD } from '@/app/feeds/_constants';
import StickyFooter from '@/components/StickyFooter';
import { ROUTES } from '@/constants/routes';

import { REVIEW_FEED_INITIAL_VALUES, reviewFeedSchema } from '../_constants';
import { ReviewFeedFormValues } from '../_types';

interface ReviewFeedFormProps {
    feedFormat: string;
    children?: React.ReactNode;
}

const ReviewFeedForm = ({ feedFormat, children }: ReviewFeedFormProps) => {
    const router = useRouter();
    const isStandardFeed = feedFormat === FEED_FORMAT.STANDARD;
    const formSteps = isStandardFeed ? FEED_SETUP_STEPS_STANDARD : FEED_SETUP_STEPS;

    const handleSubmit = (values: ReviewFeedFormValues) => {
        console.log('Form submitted with values:', values);

        router.push(ROUTES.CAMPAIGNS.ROOT);
    };

    return (
        <Formik initialValues={REVIEW_FEED_INITIAL_VALUES} validationSchema={reviewFeedSchema} onSubmit={handleSubmit}>
            {({ isSubmitting }) => (
                <Form className="gap-xl flex w-full flex-col items-start self-stretch py-8" noValidate>
                    <FormField
                        name={'feedName'}
                        label="Feed Name"
                        showClearIcon={false}
                        inputProps={{
                            placeholder: 'e.g. US Engineering Jobs',
                            helperText: 'This is the display name for the feed in Resume-Library only',
                        }}
                    />

                    {children}

                    <StickyFooter containerClass="gap-s">
                        <div>
                            <Stepper items={formSteps} currentStep={formSteps.length} />
                        </div>
                        <Button
                            type="submit"
                            className="shrink-0"
                            color="primary"
                            disabled={isSubmitting}
                            icon="check"
                            iconSize="lg"
                        >
                            <span className="max-lg:hidden">Looks Good,&nbsp;</span>
                            Add
                            <span className="max-sm:hidden">&nbsp;This Feed</span>
                        </Button>
                    </StickyFooter>
                </Form>
            )}
        </Formik>
    );
};

ReviewFeedForm.displayName = 'ReviewFeedForm';

export default ReviewFeedForm;
