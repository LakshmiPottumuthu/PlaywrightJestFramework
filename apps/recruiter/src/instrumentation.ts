import { registerOTel } from '@vercel/otel';

export function register() {
    registerOTel({
        // eslint-disable-next-line turbo/no-undeclared-env-vars
        serviceName: process.env.SERVICE_NAME || 'nextjs-app',
    });
}
