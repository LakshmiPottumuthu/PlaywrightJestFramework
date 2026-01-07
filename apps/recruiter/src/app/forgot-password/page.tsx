import React from 'react';

import { leftSideClasses, mainClasses, rightSideClasses } from '../register/page';
import ForgotPasswordForm from './_components/ForgotPasswordForm';
import ImageSideContainer from './_components/ImageSideContainer';

export default function ForgotPasswordPage() {
    return (
        <div className={mainClasses}>
            <div className={leftSideClasses}>
                <ForgotPasswordForm />
            </div>
            <div className={rightSideClasses}>
                <ImageSideContainer />
            </div>
        </div>
    );
}
