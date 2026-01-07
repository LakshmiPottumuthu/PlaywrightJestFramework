import 'next-auth';
import 'next-auth/jwt';

declare module 'next-auth' {
    interface Session {
        accessToken?: string;
        user: {
            id: string;
            email: string;
            emailVerified: null;
        };
    }

    // Minimal user shape for Credentials
    interface User {
        id: string;
        email: string;
        emailVerified: null;
    }
}

declare module 'next-auth/jwt' {
    interface JWT {
        accessToken?: string;
        accessTokenExpiresAt?: number; // epoch ms
        email?: string;
        sub?: string; // user_hash
    }
}
