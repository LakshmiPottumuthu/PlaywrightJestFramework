import { Button } from '@cv-library/ui';

import { CAMPAIGN_TYPE } from '@/services/_types/campaigns';

import { CreateCampaignProps } from './CreateCampaignForm';

interface SubmitButtonProps {
    formState?: {
        isSubmitting: boolean;
        dirty: boolean;
    };
    onSubmit: () => void;
    step: number;
    stepCount: number;
    flow: CreateCampaignProps['flow'];
}

export default function SubmitButton({ formState, onSubmit, step, stepCount, flow }: SubmitButtonProps) {
    const { dirty, isSubmitting } = formState || {};

    const isLastStep = step === stepCount;

    return (
        <Button
            className="w-full max-w-[16rem]"
            color={isLastStep ? 'primary' : 'secondary'}
            disabled={isSubmitting || !dirty}
            icon={isLastStep ? 'rocket_launch' : 'arrow_right_alt'}
            iconSize="lg"
            onClick={onSubmit}
            type="button"
        >
            {step === 0 && flow === CAMPAIGN_TYPE.FEED && 'Configure Feed'}
            {step === 0 && flow === CAMPAIGN_TYPE.MANUAL && 'Add Jobs'}
            {step === 1 && 'Pricing & Budget'}
            {isLastStep && 'Launch Campaign'}
        </Button>
    );
}
