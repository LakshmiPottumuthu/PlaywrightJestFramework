import React, { type PropsWithChildren } from 'react';

import { Icon } from '@cv-library/ui';

const FormSectionHeading = ({ iconName, children }: PropsWithChildren<{ iconName: (typeof Icon)['name'] }>) => (
    <legend>
        <h2 className="textsize-heading-l leading-body-l gap-m flex items-center justify-center font-semibold">
            <Icon name={iconName} size="xxl" />
            {children}
        </h2>
    </legend>
);

interface IFormSection {
    headingProps: { iconName: (typeof Icon)['name']; text: string };
}

export const FormSection = ({ headingProps, children }: PropsWithChildren<IFormSection>) => (
    <fieldset className="flex flex-col space-y-8">
        <FormSectionHeading iconName={headingProps.iconName}>{headingProps.text}</FormSectionHeading>
        {children}
    </fieldset>
);

export default FormSection;
