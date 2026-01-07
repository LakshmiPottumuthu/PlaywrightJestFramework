import React from 'react';

import Image from 'next/image';

const RegisterImagePage = () => (
    <div className="flex items-center justify-center">
        <Image
            src={'/images/register_side_image.svg'}
            alt={'register-side-image'}
            width={590}
            height={590}
            priority
            className="shrink-0"
        />
    </div>
);

RegisterImagePage.displayName = 'RegisterImagePage';

export default RegisterImagePage;
