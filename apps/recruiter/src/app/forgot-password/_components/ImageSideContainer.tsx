'use client';

import React from 'react';

import Image from 'next/image';

const ImageSideContainer: React.FC = () => (
    <div className="flex items-center justify-center">
        <Image
            src={'/images/reset-password/reset_password_lock_image.svg'}
            alt={'reset-password-image'}
            width={350}
            height={350}
            priority
            className="shrink-0"
        />
    </div>
);

ImageSideContainer.displayName = 'ImageSideContainer';

export default ImageSideContainer;
