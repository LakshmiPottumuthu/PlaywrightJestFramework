// Environment utilities and type guards
export class TestEnvironment {
    static getRequiredEnvVar(name: string, fallback?: string): string {
        const value = process.env[name];
        if (!value) {
            if (fallback) {
                console.warn(`Environment variable ${name} not set, using fallback value`);
                return fallback;
            }
            throw new Error(`Required environment variable ${name} is not set`);
        }
        return value;
    }

    static getUserEmail(userType: 'RECRUITER' | 'RECRUITER2' | 'CANDIDATE' = 'RECRUITER'): string {
        return this.getRequiredEnvVar(`${userType}_EMAIL`, '');
    }

    static getUserPassword(userType: 'RECRUITER' | 'RECRUITER2' | 'CANDIDATE' = 'RECRUITER'): string {
        return this.getRequiredEnvVar(`${userType}_PASSWORD`, '');
    }

    static isCI(): boolean {
        return !!process.env.CI;
    }

    static getBaseUrl(): string {
        return this.getRequiredEnvVar('BASE_URL', 'http://localhost:3000');
    }
}

// Type guards for runtime validation
export const isNonEmptyString = (value: unknown): value is string => {
    return typeof value === 'string' && value.trim().length > 0;
};

export const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
};

// Configuration validation
export const validateTestConfig = (): void => {
    const email = TestEnvironment.getUserEmail();
    const password = TestEnvironment.getUserPassword();

    if (!isValidEmail(email)) {
        throw new Error(`Invalid email format: ${email}`);
    }

    if (password.length < 8) {
        throw new Error('Password must be at least 8 characters long');
    }
};
