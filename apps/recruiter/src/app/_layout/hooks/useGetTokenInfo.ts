import { useMemo } from 'react';

import { useSession } from 'next-auth/react';

import { JwtPayload, jwtDecode } from 'jwt-decode';

interface CustomJWTPayload extends JwtPayload {
    name?: string;
    email?: string;
}

export const useGetTokenInfo = () => {
    const { data: session } = useSession();

    const tokenData = useMemo(() => {
        const { accessToken } = session ?? {};
        if (accessToken) {
            return jwtDecode<CustomJWTPayload>(accessToken);
        }

        return null;
    }, [session]);

    return { tokenData };
};
