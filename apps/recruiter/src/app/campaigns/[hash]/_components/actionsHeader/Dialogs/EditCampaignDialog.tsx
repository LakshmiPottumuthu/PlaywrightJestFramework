import { ComponentProps } from 'react';

import {
    Button,
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    Divider,
    Input,
    InputCount,
    formatDisplayNumberLocal,
} from '@cv-library/ui';
import { Field, FieldProps, Form, Formik, FormikHelpers } from 'formik';

import { cn } from '@/_lib/utils';
import { DEFAULT_CONFIG_INPUT } from '@/app/campaigns/create/_constants';
import { formatDecimalValue } from '@/utils/formatDecimalValue';

import { DEFAULT_STEP_INPUT_CONFIG, INPUT_MIN_VALUE } from './utils/constants';
import { editCampaignDetailsSchema } from './utils/schemas';
import { EditCampaignDetailsDialog } from './utils/types';

interface EditCampaignDialogProps extends Pick<ComponentProps<typeof Dialog>, 'open' | 'onClose'> {
    onSubmit: (values: EditCampaignDetailsDialog, formikHelpers: FormikHelpers<EditCampaignDetailsDialog>) => void;
    initialValues: EditCampaignDetailsDialog;
    totalBudget?: number;
}

export const EditCampaignDialog = ({
    open,
    onClose,
    onSubmit,
    initialValues,
    totalBudget,
}: EditCampaignDialogProps) => (
    <Dialog size="lg" closeOnBackdropClick open={open} onClose={onClose}>
        <>
            <DialogHeader className="p-0 text-left" withDivider>
                <div className="mb-l flex-1">
                    <DialogTitle>Edit Campaign Details</DialogTitle>
                    <DialogDescription>Manage campaign details, add budget and more</DialogDescription>
                </div>
            </DialogHeader>
            <Formik
                initialValues={initialValues}
                validationSchema={editCampaignDetailsSchema}
                onSubmit={onSubmit}
                validateOnMount
                validateOnChange
            >
                {({ dirty, isSubmitting, handleSubmit, values }) => {
                    const totalBudgetSum = Number(totalBudget || 0) + Number(values.totalBudget || 0);

                    return (
                        <Form onSubmit={handleSubmit}>
                            <DialogContent className="pt-l pb-3-xl p-0">
                                <div className="gap-l flex flex-col">
                                    <span className="textsize-body-m font-regular text-body-subtle">
                                        Choose from the edit options below to update the details of this campaign.
                                    </span>
                                    <Field name="name" id="name">
                                        {({ field, meta, form }: FieldProps) => {
                                            const error = meta.touched && meta.error ? meta.error : '';

                                            return (
                                                <Input
                                                    {...field}
                                                    error={error}
                                                    label="Campaign Name"
                                                    placeholder="e.g. Tech Hiring NY Q4 2025"
                                                    onFocus={() => {
                                                        form.setFieldTouched(field.name, true);
                                                    }}
                                                    onBlur={(e) => {
                                                        form.setFieldValue(field.name, e.target.value.trim());
                                                    }}
                                                />
                                            );
                                        }}
                                    </Field>

                                    <Divider className="py-xs w-full" />
                                    <span className="textsize-body-m text-body-primary font-medium">
                                        {`Budget & Pacing `}
                                    </span>
                                    <div className="gap-s flex flex-row items-center justify-between">
                                        <div className="gap-s flex w-full flex-col">
                                            <span className="textsize-body-s text-body-primary font-medium">
                                                {`Total Committed Budget ($)`}
                                            </span>
                                            <span className="textsize-heading-l text-body-primary font-medium">
                                                {formatDisplayNumberLocal(`${Number(totalBudgetSum).toFixed(2)}`)}
                                            </span>
                                        </div>
                                        <div className="flex flex-col gap-[4px]">
                                            <span className="textsize-body-s text-body-primary font-medium">
                                                Add more?
                                            </span>
                                            <div className="w-[240px]">
                                                <Field name={'totalBudget'} id={`totalBudget-id`}>
                                                    {({ field, meta, form }: FieldProps) => {
                                                        const touched = meta.touched;
                                                        const ownError = meta.error;

                                                        const error = touched && !!ownError;

                                                        return (
                                                            <InputCount
                                                                {...field}
                                                                {...DEFAULT_CONFIG_INPUT}
                                                                onChange={(val) => {
                                                                    const formatted = formatDecimalValue(val);

                                                                    form.setFieldTouched('totalBudget', true, false);
                                                                    form.setFieldValue('totalBudget', formatted, false);
                                                                }}
                                                                value={field.value}
                                                                placeholder="$0.00"
                                                                step={DEFAULT_STEP_INPUT_CONFIG.totalBudget}
                                                                error={error}
                                                                className={cn(
                                                                    'w-full min-w-[100px]',
                                                                    values.totalBudget === INPUT_MIN_VALUE &&
                                                                        'text-placeholder'
                                                                )}
                                                            />
                                                        );
                                                    }}
                                                </Field>
                                            </div>
                                        </div>
                                    </div>
                                    <Divider className="py-xs w-full" />
                                    <div>
                                        <span className="textsize-body-s text-body-primary font-medium">
                                            {`Daily Cap ($)`}
                                        </span>
                                        <div className="w-[240px]">
                                            <Field name={'dailyCap'} id={`dailyCap-id`}>
                                                {({ field, meta, form }: FieldProps) => {
                                                    const touched = meta.touched;
                                                    const ownError = meta.error;

                                                    const error = touched && !!ownError;

                                                    return (
                                                        <InputCount
                                                            {...field}
                                                            {...DEFAULT_CONFIG_INPUT}
                                                            onChange={(val) => {
                                                                const formatted = formatDecimalValue(val);

                                                                form.setFieldTouched('dailyCap', true, false);
                                                                form.setFieldValue('dailyCap', formatted, false);
                                                            }}
                                                            value={field.value}
                                                            placeholder="$0.00"
                                                            step={DEFAULT_STEP_INPUT_CONFIG.dailyCap}
                                                            error={error}
                                                            className="w-full min-w-[100px]"
                                                        />
                                                    );
                                                }}
                                            </Field>
                                        </div>
                                    </div>
                                </div>
                            </DialogContent>
                            <DialogFooter className="w-full">
                                <Button color="primary" variant="outline" className="flex-1" onClick={onClose}>
                                    Cancel
                                </Button>
                                <Button
                                    onClick={() => {
                                        handleSubmit();
                                    }}
                                    disabled={!dirty || isSubmitting}
                                    className="flex-1"
                                    variant="filled"
                                    color="primary"
                                    icon="check_circle"
                                    iconSize="lg"
                                >
                                    Update Campaign Details
                                </Button>
                            </DialogFooter>
                        </Form>
                    );
                }}
            </Formik>
        </>
    </Dialog>
);

EditCampaignDialog.displayName = 'EditCampaignDialog';
