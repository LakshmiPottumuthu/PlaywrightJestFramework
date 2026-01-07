'use client';

import { useRouter } from 'next/navigation';

import { Dropdown, Icon } from '@cv-library/ui';
import { Form, Formik } from 'formik';

import { cn } from '@/_lib/utils';
import { LayoutStepper } from '@/app/feeds/_components/LayoutStepper';
import { SubNavBottom } from '@/app/feeds/_components/SubNavBottom';
import { FEED_FIELDS, LOCATION_REQUIRE_ANY } from '@/app/feeds/configure/_constants';
import { ROUTES } from '@/constants/routes';
import { useResizeDevice } from '@/hooks/useResizeDevice';

import { ConfigureFeedClientProps, FeedFieldProps } from '../_types/';
import { getJobPreviewItems } from '../_utils/getJobPreviewItems';
import { ConfigureFeedHeader, ConfigureFormHeader, FieldName, FieldPreview, FieldStatus, feedFormSchema } from './';
import JobPreview from './JobPreview';

/* eslint-disable no-undefined */

export const ConfigureFeedClient = ({ id, feedFields, feedJson, matches }: ConfigureFeedClientProps) => {
    const router = useRouter();

    const { windowWidth } = useResizeDevice();
    const isMobile = windowWidth < 640;
    const valuesSource = feedJson && feedJson.length > 0 ? (feedJson[0] as Record<string, string>) : {};

    const initialValues: Record<string, string> = FEED_FIELDS.reduce(
        (acc, field) => {
            acc[field.name] = matches[field.name] || '';

            return acc;
        },
        {} as Record<string, string>
    );

    const handleSave = async (values: Record<string, string>) => {
        try {
            console.log('____Saving form data: ', id, values);
            router.push(ROUTES.FEEDS.REVIEW(id));
            localStorage.setItem(`feed-${id}-configuration`, JSON.stringify(values));
        } catch (err) {
            console.error('Error saving form data: ', err);
        }
    };

    const getFormEntryProps = (
        field: FeedFieldProps,
        index: number,
        values: Record<string, string>,
        errors: Record<string, string>,
        touched: Record<string, boolean>
    ) => {
        const name = field.name;
        const hasError = touched[name] && errors[name];

        return {
            value: values[name],
            previewValue: valuesSource[values[name]],
            isChild: field.child,
            isNextFieldChild: FEED_FIELDS[index + 1]?.child,
            error: hasError,
            errorMsg: hasError ? errors[name] : undefined,
            matched: matches[name] ? true : false,
        };
    };

    return (
        <Formik
            initialValues={initialValues}
            validationSchema={feedFormSchema}
            onSubmit={handleSave}
            validateOnBlur={true}
            validateOnChange={false}
        >
            {({ values, errors, touched, setFieldValue, setFieldTouched, validateField, isValid, submitCount }) => {
                const globalError = submitCount > 0 && !isValid ? 'Please fill missing fields to proceed' : null;

                return (
                    <>
                        <div className="mx-auto mb-16 w-full max-w-6xl pb-12 lg:pb-36!">
                            <ConfigureFeedHeader />
                            <div className="border-primary mb-4 flex w-full flex-col rounded-[0.5rem] sm:border">
                                <ConfigureFormHeader />
                                <Form id="configure-feed-form" className="flex flex-col">
                                    {FEED_FIELDS.map((field, index) => {
                                        const name = field.name;

                                        const {
                                            value,
                                            previewValue,
                                            isChild,
                                            isNextFieldChild,
                                            error: err,
                                            errorMsg,
                                            matched,
                                        } = getFormEntryProps(
                                            field,
                                            index,
                                            values,
                                            errors as Record<string, string>,
                                            touched as Record<string, boolean>
                                        );

                                        return (
                                            <div
                                                key={index}
                                                className={cn(
                                                    'border-primary text-body-subtle last:rounded-b-m flex min-h-[2.75rem] w-full flex-[1_0_100%] flex-row items-center border-b text-[0.9rem] max-sm:flex-wrap max-sm:border-r max-sm:border-l',
                                                    !isChild && 'max-sm:rounded-t-m',
                                                    !isChild && !isNextFieldChild && 'max-sm:rounded-b-m max-sm:mb-4',
                                                    isChild && !isNextFieldChild && 'max-sm:rounded-b-m max-sm:mb-4'
                                                )}
                                            >
                                                <FieldName
                                                    isChild={isChild}
                                                    label={field.label}
                                                    description={field.description}
                                                />

                                                <div
                                                    className={cn(
                                                        'flex max-sm:order-2 max-sm:w-[88%] max-sm:content-stretch max-sm:items-center max-sm:p-3 sm:w-[23%] sm:p-4 max-sm:[&>*]:w-full',
                                                        isChild && 'max-sm:pt-0'
                                                    )}
                                                >
                                                    {isChild && isMobile && (
                                                        <Icon
                                                            size="xl"
                                                            name="subdirectory_arrow_right"
                                                            color="#A6A6A6"
                                                            className="mr-1 max-w-[2rem]"
                                                        />
                                                    )}
                                                    <Dropdown
                                                        name={name}
                                                        value={value}
                                                        options={feedFields.map((f) => ({ label: f, value: f }))}
                                                        placeholder="Choose from list"
                                                        onChange={async (e: React.ChangeEvent<HTMLInputElement>) => {
                                                            await setFieldValue(name, e.target.value);
                                                            setFieldTouched(name, true, false);
                                                            validateField(name);
                                                            if (LOCATION_REQUIRE_ANY.includes(name)) {
                                                                await validateField('location');
                                                            }
                                                        }}
                                                        error={!!err}
                                                        inputClassNames="w-full"
                                                        label={isMobile && !isChild ? 'Map to XML Field' : undefined}
                                                        textSize={isMobile && !isChild ? 'sm' : undefined}
                                                    />
                                                </div>

                                                <FieldPreview
                                                    isChild={isChild}
                                                    isNextFieldChild={isNextFieldChild}
                                                    error={err as boolean}
                                                    errorMsg={errorMsg}
                                                    isMobile={isMobile}
                                                    previewValue={previewValue}
                                                />
                                                <FieldStatus
                                                    isChild={isChild}
                                                    matched={matched}
                                                    previewValue={previewValue}
                                                />
                                            </div>
                                        );
                                    })}
                                </Form>
                            </div>
                        </div>
                        <SubNavBottom>
                            <JobPreview items={getJobPreviewItems(values, valuesSource)} />
                            <LayoutStepper error={globalError} />
                        </SubNavBottom>
                    </>
                );
            }}
        </Formik>
    );
};
