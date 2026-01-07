# Recruiter Web - Playwright TypeScript Automation Framework

A comprehensive test automation framework for the Recruiter Web application built with Playwright and TypeScript, following industry best practices for web automation testing.

## 🚀 Features

- **Page Object Model (POM)** - Maintainable and scalable page object classes
- **User-Centric Locators** - Reliable selectors using `getByRole()`, `getByLabel()`, etc.
- **Atomic & E2E Testing** - Comprehensive validation and workflow testing
- **Cross-Browser Support** - Chrome, Firefox, Safari, Mobile browsers
- **Visual Debugging** - Screenshots, videos, and trace viewer
- **CI/CD Ready** - Configured for continuous integration
- **Validation Testing** - Extensive form validation and error handling tests

## 📁 Project Structure

```
playwright-automation/
├── src/
│   ├── pages/              # Page Object Model classes
│   ├── fixtures/           # Test data and fixtures
│   ├── utils/              # Utility functions
│   └── api-clients/        # API client classes
├── tests/
│   ├── atomic/             # Individual component tests
│   ├── e2e/               # End-to-end workflow tests
│   └── api/               # API tests
├── playwright.config.ts    # Playwright configuration
├── package.json           # Dependencies and scripts
└── .env                   # Environment variables
```

## 🛠️ Setup

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Clone and navigate to the project directory**

    ```bash
    cd E2Etests/playwright-automation
    ```

2. **Install dependencies**

    ```bash
    npm install
    ```

3. **Install Playwright browsers**

    ```bash
    npx playwright install
    ```

4. **Configure environment variables**
    ```bash
    # Copy .env file and update values as needed
    cp .env .env.local
    ```

## 🎯 Running Tests

### Development Commands

```bash
# Run all tests
npm test

# Run with UI mode (interactive)
npm run test:ui

# Run in headed mode (visible browser)
npm run test:headed

# Debug mode (step through tests)
npm run test:debug

# Run specific test suites
npm run test:atomic     # Validation tests
npm run test:e2e        # End-to-end tests
npm run test:signup     # Signup validation only
```

### Specific Browser Testing

```bash
# Run on specific browser
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit

# Run on mobile
npx playwright test --project="Mobile Chrome"
npx playwright test --project="Mobile Safari"
```

### Test Reports

```bash
# View HTML report
npm run report

# Show trace viewer (after test execution)
npx playwright show-trace trace.zip
```

## 📋 Test Coverage

### Atomic Tests (Fast & Focused Validation)

Our atomic test suite consists of **56 focused tests** running in **parallel with 2 workers** for optimal speed and efficiency.

#### **Authentication & Registration** (`auth-validation.spec.ts`, `registration-validation.spec.ts`)

- ✅ Login form validation (email, password fields)
- ✅ Signup form functionality (navigation, button states)
- ✅ Password requirements (minimum length, character validation)
- ✅ Registration flow (multi-step navigation, data persistence)
- ✅ Name field validation (first name, last name, special characters)
- ✅ Form interaction testing (real-time validation, keyboard navigation)
- **21 tests** covering authentication flows

#### **Dashboard Navigation** (`dashboard-validation.spec.ts`)

- ✅ Dashboard access after login
- ✅ Navigation to job posting page
- ✅ Sign out functionality
- **3 tests** covering critical user journeys

#### **Job Posting Form** (`createJobPost-validation.spec.ts`)

- ✅ Job title input validation
- ✅ Contract type selection (permanent, contract, temporary, part-time)
- ✅ Location selection (state and city)
- ✅ Salary range formatting (automatic comma formatting)
- ✅ Job description with HTML formatting support
- ✅ Contact name field
- ✅ Display salary checkbox toggle
- **7 tests** covering all form sections

#### **Company Profile** (`company-profile.spec.ts`)

- ✅ Phone number validation
- ✅ Profile update success verification
- **2 tests** for company settings

#### **Accessibility** (`accessibility.spec.ts`)

- ✅ Login page accessibility (WCAG compliance)
- ✅ Registration page accessibility
- ✅ Dashboard accessibility with menu interactions
- ✅ Job posting form accessibility (empty and filled states)
- ✅ Form validation states accessibility
- ✅ Responsive accessibility across viewport sizes
- **10 tests** ensuring WCAG 2.1 Level AA compliance
- Automated axe-core scanning with detailed reports

### End-to-End Tests

**Complete User Journey** (`signup-signin-user-journey.spec.ts`)

- ✅ Sign Up → Registration → Dashboard → Job Posting → Sign Out
- ✅ Menu and navigation verification
- ✅ Terms and privacy link validation (new tab opening)
- ✅ Job form validation and interaction
- ✅ Cross-browser compatibility testing

**Job Posting E2E Flow** (`job-posting-e2e.spec.ts`)

- ✅ Complete job posting flow: Sign In → Post Job → Fill Form → Select Free Plan → Verify Posted
- ✅ Form validation with 200+ word job descriptions
- ✅ Multi-step form navigation and data persistence
- ✅ Plan selection and job publication verification
- ✅ Error handling and fallback scenarios

### Test Execution Stats

- **Total Atomic Tests**: 56 tests
- **Parallel Workers**: 2
- **Average Execution Time**: ~4.7 minutes
- **Success Rate**: 98%+ (56/57 passing)
- **Browser Coverage**: Chromium (primary), Firefox, WebKit
- **Accessibility Coverage**: 10 pages scanned for WCAG violations

## 🔧 Configuration

### Environment Variables (.env)

```bash
# Application URLs
BASE_URL=https://recruiter-web.eks-staging.resume-library.com
API_BASE_URL=https://api-staging.resume-library.com

# Test Configuration
HEADLESS=true
TIMEOUT=30000
SLOW_MO=0

# Test User Credentials (for existing user tests)
# RECRUITER_EMAIL and RECRUITER_PASSWORD should be set in GitHub Actions secrets
# RECRUITER2_EMAIL and RECRUITER2_PASSWORD should be set in GitHub Actions secrets
# CANDIDATE_EMAIL and CANDIDATE_PASSWORD should be set in GitHub Actions secrets
#all can be taken from PassBolt https://smint.cv-library.co.uk/app/folders/view/453fff92-0064-42cf-8d61-1903449dbc17


# Browser Settings
BROWSER=chromium
VIEWPORT_WIDTH=1920
VIEWPORT_HEIGHT=1080
```

### Playwright Configuration

The framework is configured with:

- **Multiple browsers**: Chromium, Firefox, WebKit
- **Mobile devices**: Pixel 5, iPhone 12
- **Parallel execution**: Optimized for CI/CD
- **Retry logic**: 2 retries on CI, 0 locally
- **Screenshots**: On failure only
- **Videos**: Retain on failure
- **Traces**: On first retry

## 📝 Writing Tests

### Page Object Example

```typescript
import { Locator, Page } from '@playwright/test';

import { BasePage } from './base-page';

export class LoginPage extends BasePage {
    private readonly emailInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;

    constructor(page: Page) {
        super(page);
        // Use user-centric locators
        this.emailInput = page.getByRole('textbox', { name: /email/i });
        this.passwordInput = page.getByRole('textbox', { name: /password/i });
        this.loginButton = page.getByRole('button', { name: /log in/i });
    }

    async login(email: string, password: string) {
        await this.fillInput(this.emailInput, email);
        await this.fillInput(this.passwordInput, password);
        await this.loginButton.click();
        await this.waitForPageLoad();
    }
}
```

### Test Example

```typescript
import { expect, test } from '@playwright/test';

import { LoginPage } from '../../src/pages/login-page';

test.describe('Login Validation', () => {
    let loginPage: LoginPage;

    test.beforeEach(async ({ page }) => {
        loginPage = new LoginPage(page);
        await loginPage.navigateToLogin();
    });

    test('should validate email format', async () => {
        await loginPage.fillEmail('invalid-email');
        await expect(loginPage.getValidationMessage()).toContainText('Please enter a valid email');
    });
});
```

## 🎨 Best Practices

### Locator Strategy

✅ **Preferred (User-centric)**

```typescript
page.getByRole('button', { name: /create account/i });
page.getByLabel('Password');
page.getByPlaceholder('Enter your email');
page.getByText('Sign up');
```

❌ **Avoid (Implementation-dependent)**

```typescript
page.locator('#submit-btn');
page.locator('.form-input');
page.locator('xpath=//button[1]');
```

### Waiting Strategies

✅ **Good**

```typescript
await page.waitForLoadState('networkidle');
await expect(element).toBeVisible();
await element.waitFor({ state: 'visible' });
```

❌ **Avoid**

```typescript
await page.waitForTimeout(5000); // Fixed waits
```

### Test Data

✅ **Dynamic test data**

```typescript
const userData = generateRandomUser();
```

✅ **Validation test cases**

```typescript
const emailCases = [
    { input: '', expected: 'invalid', description: 'empty email' },
    { input: 'test@example.com', expected: 'valid', description: 'valid email' },
];
```

## 🐛 Debugging

### Common Issues

1. **Element not found**
    - Check if using user-centric locators
    - Verify element is visible when test runs
    - Use `page.pause()` to inspect page state

2. **Timing issues**
    - Use proper waiting strategies
    - Avoid fixed delays (`waitForTimeout`)
    - Check network activity with `networkidle`

3. **Flaky tests**
    - Ensure test isolation
    - Use unique test data for each run
    - Check for race conditions

### Debugging Tools

```bash
# Record test actions
npx playwright codegen https://recruiter-web.eks-staging.resume-library.com/

# Visual debugging with browser
npx playwright test --debug

# Headed mode with slow motion
SLOW_MO=1000 npx playwright test --headed

# Trace viewer for detailed analysis
npx playwright show-trace trace.zip
```

## 📊 Reports and Artifacts

### Generated Reports

- **HTML Report**: `playwright-report/index.html`
- **JSON Report**: `test-results/results.json`
- **JUnit XML**: `test-results/results.xml`

### Test Artifacts

- **Screenshots**: `test-results/screenshots/`
- **Videos**: `test-results/videos/`
- **Traces**: `test-results/traces/`

## 🚀 CI/CD Integration

### GitHub Actions Example

```yaml
name: Playwright Tests
on: [push, pull_request]
jobs:
    test:
        runs-on: ubuntu-latest
        steps:
            - uses: actions/checkout@v3
            - uses: actions/setup-node@v3
              with:
                  node-version: 18
            - name: Install dependencies
              run: npm ci
            - name: Install Playwright
              run: npx playwright install --with-deps
            - name: Run tests
              run: npm test
            - name: Upload test results
              uses: actions/upload-artifact@v3
              if: always()
              with:
                  name: playwright-report
                  path: playwright-report/
```

## 🤝 Contributing

1. Follow the existing code structure and patterns
2. Use user-centric locators
3. Write atomic tests for validation rules
4. Add comprehensive test coverage
5. Update documentation when adding new features
6. Follow the style guide in `COPILOT_INSTRUCTIONS.md`

## 📖 Documentation

- **[Copilot Instructions](COPILOT_INSTRUCTIONS.md)** - Detailed framework guidelines
- **[Playwright Documentation](https://playwright.dev/)** - Official Playwright docs
- **[TypeScript Documentation](https://www.typescriptlang.org/)** - TypeScript reference

## 🐛 Issues and Support

For issues related to:

- **Framework**: Create an issue with detailed reproduction steps
- **Application bugs**: Report through appropriate channels
- **Test failures**: Check CI logs and trace files

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

---

**Happy Testing! 🎭**
