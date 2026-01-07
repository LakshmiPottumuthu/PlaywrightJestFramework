import { NextResponse } from 'next/server';

import { log } from '@/_lib/logger/server-logger';

export async function POST(request: Request) {
    try {
        const logEntries = await request.json();

        if (!Array.isArray(logEntries)) {
            return NextResponse.json({ message: 'Invalid log format' }, { status: 400 });
        }

        for (const entry of logEntries) {
            const { level, message, ...context } = entry;
            // Add a flag to easily identify logs coming from the browser
            const serverContext = { ...context, source: 'browser' };

            // Map the client-side level to your server logger's methods
            switch (level) {
                case 'debug':
                    log.debug(message, serverContext);
                    break;
                case 'info':
                    log.info(message, serverContext);
                    break;
                case 'warn':
                    log.warn(message, serverContext);
                    break;
                case 'error':
                    // eslint-disable-next-line no-undefined
                    log.error(message, undefined, serverContext);
                    break;
            }
        }

        return NextResponse.json({ message: 'Logs received' }, { status: 200 });
    } catch (error) {
        console.error('Failed to process logs:', error);

        return NextResponse.json({ message: 'Error processing logs' }, { status: 500 });
    }
}
