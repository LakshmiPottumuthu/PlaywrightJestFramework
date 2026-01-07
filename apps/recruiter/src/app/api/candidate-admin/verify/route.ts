import { NextRequest, NextResponse } from 'next/server';

import {
    quickVerifyAdminAuth,
    testAdminApiCall,
    verifyAdminAuth,
} from '@/services/candidate-auth/candidate-auth.verification';

/**
 * Verification API route for candidate admin authentication
 *
 * GET /api/candidate-admin/verify - Run full verification suite
 * GET /api/candidate-admin/verify?quick=true - Run quick verification
 * POST /api/candidate-admin/verify - Test specific endpoint
 */

export async function GET(request: NextRequest) {
    try {
        const { searchParams } = new URL(request.url);
        const isQuick = searchParams.get('quick') === 'true';

        if (isQuick) {
            console.log('Running quick admin auth verification...');
            const isWorking = await quickVerifyAdminAuth();

            return NextResponse.json({
                success: isWorking,
                message: isWorking
                    ? 'Quick verification passed - admin token can be obtained'
                    : 'Quick verification failed - check admin credentials',
                timestamp: new Date().toISOString(),
            });
        }

        console.log('Running full admin auth verification suite...');
        const result = await verifyAdminAuth();

        return NextResponse.json({
            ...result,
            timestamp: new Date().toISOString(),
        });
    } catch (error) {
        console.error('Verification API error:', error);

        return NextResponse.json(
            {
                success: false,
                message: 'Verification API failed',
                error: error instanceof Error ? error.message : String(error),
                timestamp: new Date().toISOString(),
            },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { endpoint } = body;

        if (!endpoint) {
            return NextResponse.json(
                {
                    success: false,
                    message: 'endpoint is required in request body',
                },
                { status: 400 }
            );
        }

        console.log(`Testing admin API call: ${endpoint}`);
        const result = await testAdminApiCall(endpoint);

        return NextResponse.json({
            ...result,
            timestamp: new Date().toISOString(),
        });
    } catch (error) {
        console.error('API call test error:', error);

        return NextResponse.json(
            {
                success: false,
                message: 'API call test failed',
                error: error instanceof Error ? error.message : String(error),
                timestamp: new Date().toISOString(),
            },
            { status: 500 }
        );
    }
}
