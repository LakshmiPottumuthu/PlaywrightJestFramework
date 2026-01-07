/**
 * Global setup for Playwright tests
 * Runs before all tests to set up the testing environment
 */
import { FullConfig, chromium } from '@playwright/test';
import * as dotenv from 'dotenv';
import * as fs from 'fs';
import * as path from 'path';

// Load environment variables before anything else
dotenv.config({ override: true });

async function globalSetup(config: FullConfig) {
    // Set up test environment
    const baseURL = process.env.BASE_URL || 'https://recruiter-web.eks-staging.resume-library.com';

    // Verify application is accessible
    const browser = await chromium.launch();
    const page = await browser.newPage();

    try {
        await page.goto(baseURL, { timeout: 30000 });
        await page.waitForLoadState('networkidle');
    } catch (error) {
        console.error('❌ Failed to access application:', error);
    } finally {
        await page.close();
        await browser.close();
    }

    // Create directories for test artifacts
    const directories = ['test-results', 'test-results/screenshots', 'test-results/videos', 'test-results/traces'];

    directories.forEach((dir) => {
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
    });
}

export default globalSetup;
