import { Chip, Divider, Icon, Input, Notification, OptionsGroup } from '@cv-library/ui';
import { Field, FieldProps } from 'formik';

import { cn } from '@/_lib/utils';

import { Hero } from '../../_components';
import OptionCard, { OptionCardHeading } from '../../_components/OptionCard';
import { BODY_STYLES, DIVIDER_STYLES, HEADING_STYLES, SUBHEADING_STYLES } from './styles';

type Feature = { label: string; icon: 'check' | 'close' };

const ComparisonList = ({ features }: { features: Feature[] }) => (
    <ul className="gap-s flex flex-col">
        {features.map(({ label, icon }) => (
            <li key={label} className={cn('gap-xs flex items-center', icon === 'close' && BODY_STYLES)}>
                <Icon
                    name={icon}
                    size="lg"
                    className={cn(icon === 'close' && 'text-error', icon === 'check' && 'text-success')}
                ></Icon>
                {label}
            </li>
        ))}
    </ul>
);

const boostedFeatures: Feature[] = [
    { label: 'Premium placement in search results', icon: 'check' },
    { label: 'Email notifications to matching candidates', icon: 'check' },
    { label: 'Detailed analytics and performance tracking', icon: 'check' },
    { label: 'Pay only for results (Pay per application)', icon: 'check' },
];

const basicFeatures: Feature[] = [
    { label: 'Standard listing in search results', icon: 'check' },
    { label: 'Basic job posting features', icon: 'check' },
    { label: 'No up-front costs', icon: 'check' },
    { label: 'Lower visibility in search results', icon: 'close' },
    { label: 'No email notifications to candidates', icon: 'close' },
];

const Step2 = () => (
    <>
        <Hero image={{ src: '/images/create_job_post_2.svg' }}>
            <h1 className={HEADING_STYLES} id="heading">
                Choose a Plan
            </h1>
            <p className={BODY_STYLES}>
                Decide whether to post for free or add budget to boost visibility, then publish your job.{' '}
            </p>
        </Hero>
        <Divider className={DIVIDER_STYLES} />
        <div role="group" aria-labelledby="heading" className="gap-l flex flex-col md:flex-row">
            <Field type="radio" name="plan" value="boosted">
                {({ field, form }: FieldProps) => (
                    <OptionCard {...field} id="boosted">
                        <div className="gap-s flex flex-col">
                            <Chip color="warning" className="text-on-warning w-fit">
                                <>
                                    <Icon name="hotel_class" />
                                    Most Popular
                                </>
                            </Chip>
                            <div>
                                <OptionCardHeading
                                    htmlFor="boosted"
                                    icon="rocket_launch"
                                    className={cn(field.checked && 'text-action-primary')}
                                >
                                    Boosted
                                </OptionCardHeading>
                                <p className="textsize-body-xs text-body-subtle">
                                    Maximum exposure with tracked performance. Get quality applicants, fast.
                                </p>
                            </div>
                        </div>
                        <ComparisonList features={boostedFeatures} />
                        <Notification
                            title={{ label: 'Up to 5x more applications!', icon: { name: 'groups', fill: 1 } }}
                            message="Boosted jobs get significantly more visibility and engagement"
                            variant="success"
                            closeable={false}
                            showIcon={false}
                        />
                        <h2 className={SUBHEADING_STYLES}>
                            <Icon name="shoppingmode" />
                            Pricing Model
                        </h2>
                        <Notification
                            title={{ label: 'Pay Per Application (CPA)', icon: { name: 'person_add' } }}
                            message="Pay only for qualified applications. $20 - $100 per application."
                            variant="info"
                            closeable={false}
                            showIcon={false}
                            className={cn(!field.checked && 'border-primary bg-transparent')}
                        />
                        <div
                            className={cn(
                                'gap-m flex flex-col overflow-hidden transition-all duration-300 ease-in-out',
                                'bg-gray-5 max-h-[500px]',
                                form.values.plan !== 'boosted' && 'max-h-0'
                            )}
                        >
                            <h2 className={SUBHEADING_STYLES}>
                                <Icon name="finance_mode" size="lg" />
                                Budget
                            </h2>
                            <label className="gap-m textsize-label-s flex flex-col">
                                Total Budget ($)
                                <Field name="budget">
                                    {/* eslint-disable-next-line no-shadow */}
                                    {({ field, form, meta }: FieldProps) => {
                                        const error = meta.touched && meta.error ? meta.error : '';

                                        return (
                                            <>
                                                <OptionsGroup
                                                    variant="button"
                                                    orientation="horizontal"
                                                    aria-label="Total Budget in US dollars"
                                                    options={[
                                                        {
                                                            label: '$200',
                                                            value: '200.00',
                                                        },
                                                        {
                                                            label: '$500',
                                                            value: '500.00',
                                                        },
                                                        {
                                                            label: '$1000',
                                                            value: '1000.00',
                                                        },
                                                        {
                                                            label: '$2000',
                                                            value: '2000.00',
                                                        },
                                                    ]}
                                                    value={`${field.value}`}
                                                    onChange={(val) => form.setFieldValue(field.name, val)}
                                                    type="radio"
                                                />
                                                <Input
                                                    name={field.name}
                                                    value={field.value}
                                                    type="number"
                                                    placeholder="e.g. 200"
                                                    icon={{
                                                        name: 'attach_money',
                                                        position: 'left',
                                                        size: 'xl',
                                                    }}
                                                    helperText="Minimum total budget: $50.00"
                                                    error={error}
                                                    onValueChange={(value) => {
                                                        form.setFieldValue(field.name, value);
                                                    }}
                                                    onBlur={form.handleBlur}
                                                />
                                            </>
                                        );
                                    }}
                                </Field>
                            </label>
                        </div>
                    </OptionCard>
                )}
            </Field>

            <Field type="radio" name="plan" value="basic">
                {({ field }: FieldProps) => (
                    <OptionCard {...field} id="basic">
                        <div className="gap-s flex flex-col">
                            <Chip className="w-fit">FREE</Chip>
                            <div className="gap-xs flex flex-col">
                                <OptionCardHeading
                                    htmlFor="basic"
                                    icon="layers"
                                    className={cn(field.checked && 'text-action-primary')}
                                >
                                    Basic
                                </OptionCardHeading>
                                <p className="textsize-body-xs text-body-subtle">
                                    Get started with basic job posting - at no cost.
                                </p>
                            </div>
                        </div>
                        <ComparisonList features={basicFeatures} />
                        <Notification
                            title={{ label: 'Limited visibility', icon: { name: 'warning' } }}
                            message="Fewer applicants expected. Consider boosting for better results"
                            variant="warning"
                            closeable={false}
                            showIcon={false}
                        />
                    </OptionCard>
                )}
            </Field>
        </div>
    </>
);

export default Step2;
