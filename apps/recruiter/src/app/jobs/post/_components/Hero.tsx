import React, { PropsWithChildren } from 'react';

import Image from 'next/image';

interface HeroProps {
    image: { src: string };
}

const Hero = ({ children, image }: PropsWithChildren<HeroProps>) => (
    <div className="flex flex-col items-center justify-between gap-8 md:flex-row-reverse! md:items-end!">
        <div>
            <Image
                src={image.src}
                alt=""
                width={400}
                height={400}
                priority
                className="h-32 w-32 object-contain min-[1366px]:h-44 min-[1366px]:w-44 sm:h-40 sm:w-40 md:h-48 md:w-48 xl:h-52 xl:w-52 2xl:h-64 2xl:w-64"
            />
        </div>
        <div className="gap-m flex flex-col text-center md:text-left!">{children}</div>
    </div>
);

export default Hero;
