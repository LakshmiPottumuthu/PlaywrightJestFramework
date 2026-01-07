import React, { PropsWithChildren } from 'react';

import { cn } from '@/_lib/utils';

interface FormLayoutProps extends PropsWithChildren {
    className?: string;
}

const FormLayout: React.FC<FormLayoutProps> = ({ className, children }) => (
    <div
        className={cn(
            'mx-auto flex w-full flex-col items-center max-lg:max-w-xl max-sm:max-w-xs lg:max-w-md',
            className
        )}
    >
        {children}
    </div>
);

FormLayout.displayName = 'FormLayout';

export default FormLayout;
