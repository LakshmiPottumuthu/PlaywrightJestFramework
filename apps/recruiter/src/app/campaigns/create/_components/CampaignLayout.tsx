import { PropsWithChildren } from 'react';

export default function CampaignLayout({ children }: PropsWithChildren) {
    return (
        <div className="px-l py-xxl relative flex h-full flex-1 flex-col items-center overflow-auto lg:py-20!">
            <div className="w-full max-w-[58rem]">{children} </div>
        </div>
    );
}
