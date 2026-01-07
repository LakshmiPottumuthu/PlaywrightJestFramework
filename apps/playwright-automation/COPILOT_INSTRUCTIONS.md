# Playwright TypeScript Automation Framework - Copilot Instructions

## Project Overview

This is a comprehensive Playwright TypeScript test automation framework for the Recruiter Web application. The framework follows best practices for web automation testing and implements the Page Object Model (POM) pattern.

## Framework Structure

```
playwright-automation/
├── src/
│   ├── pages/              # Page Object Model classes
│   │   ├── base-page.ts    # Base class for all page objects
│   │   ├── login-page.ts   # Login and signup functionality
│   │   └── registration-page.ts # Multi-step registration
│   ├── fixtures/           # Test data and fixtures
│   │   └── test-data.ts    # Test data definitions and generators
│   ├── utils/              # Utility functions and helpers
│   │   ├── global-setup.ts # Global test setup
│   │   ├── global-teardown.ts # Global test cleanup
│   │   └── test-helpers.ts # Common test utilities
│   └── api-clients/        # API client classes (future)
├── tests/
│   ├── atomic/             # Atomic validation tests
│   │   ├── signup-validation.spec.ts
│   │   └── registration-validation.spec.ts
│   ├── e2e/               # End-to-end workflow tests
│   │   └── user-journey.spec.ts
│   └── api/               # API tests (future)
├── playwright.config.ts    # Playwright configuration
├── package.json           # Dependencies and scripts
└── .env                   # Environment variables
```

## Key Design Principles

### 1. User-Centric Locators

- **Prioritize**: `getByRole()`, `getByLabel()`, `getByText()`, `getByPlaceholder()`
- **Avoid**: CSS selectors and XPath unless absolutely necessary
- **Example**: `page.getByRole('textbox', { name: /work email/i })`

### 2. Page Object Model (POM)

- Each page/component has its own class
- Encapsulate page elements and actions
- Inherit from `BasePage` for common functionality
- Use descriptive method names that reflect user actions

### 3. Test Organization

- **Atomic Tests**: Test individual validation rules and components
- **E2E Tests**: Test complete user workflows
- **API Tests**: Test backend functionality independently

### 4. Validation Testing

- Test both valid and invalid inputs
- Verify error messages and form behavior
- Test real-time validation and user interactions

## Coding Guidelines

### Page Object Classes

```typescript
export class LoginPage extends BasePage {
    // Use descriptive locator names
    private readonly emailInput: Locator;
    private readonly passwordInput: Locator;

    constructor(page: Page) {
        super(page);
        // Use user-centric locators
        this.emailInput = page.getByRole('textbox', { name: /work email/i });
        this.passwordInput = page.getByRole('textbox', { name: /password/i });
    }

    // Methods should represent user actions
    async fillLoginCredentials(email: string, password: string) {
        await this.fillInput(this.emailInput, email);
        await this.fillInput(this.passwordInput, password);
    }
}
```

### Test Structure

```typescript
test.describe('Feature Description', () => {
    let pageObject: PageClass;

    test.beforeEach(async ({ page }) => {
        pageObject = new PageClass(page);
        await pageObject.navigateToPage();
    });

    test('should perform specific action', async () => {
        // Arrange
        const testData = generateTestData();

        // Act
        await pageObject.performAction(testData);

        // Assert
        await expect(pageObject.resultElement).toBeVisible();
    });
});
```

### Validation Tests Pattern

```typescript
validationCases.forEach(({ input, expected, description }) => {
    test(`should ${expected === 'valid' ? 'accept' : 'reject'} ${description}`, async () => {
        await pageObject.fillField(input);
        const isValid = await pageObject.isFormValid();
        expect(isValid).toBe(expected === 'valid');
    });
});
```

## Best Practices

### 1. Locator Strategy

```typescript
// ✅ Good - User-centric
page.getByRole('button', { name: /create account/i });
page.getByLabel('Password');
page.getByPlaceholder('Enter your email');

// ❌ Avoid - Implementation-dependent
page.locator('#submit-btn');
page.locator('.form-input[type="password"]');
```

### 2. Waiting Strategies

```typescript
// ✅ Good - Wait for meaningful state
await page.waitForLoadState('networkidle');
await element.waitFor({ state: 'visible' });

// ✅ Good - Use built-in assertions
await expect(element).toBeVisible();

// ❌ Avoid - Fixed waits
await page.waitForTimeout(5000);
```

### 3. Test Data Management

```typescript
// ✅ Good - Use generators for unique data
const userData = generateRandomUser();

// ✅ Good - Use fixtures for static data
const validEmails = emailValidationCases.filter((c) => c.expected === 'valid');

// ❌ Avoid - Hardcoded data that might conflict
const email = 'test@example.com';
```

### 4. Error Handling

```typescript
// ✅ Good - Handle expected failures gracefully
async isElementVisible(locator: Locator): Promise<boolean> {
  try {
    await locator.waitFor({ state: 'visible', timeout: 5000 });
    return true;
  } catch {
    return false;
  }
}
```

### 5. Test Isolation

- Each test should be independent
- Use `test.beforeEach` for common setup
- Clean up test data when necessary
- Don't rely on test execution order

## Running Tests

### Development

```bash
# Run all tests
npm test

# Run with UI mode
npm run test:ui

# Run specific test suite
npm run test:atomic
npm run test:e2e

# Run with browser visible
npm run test:headed

# Debug mode
npm run test:debug
```

### CI/CD

```bash
# Headless execution
npx playwright test --project=chromium

# Generate reports
npx playwright show-report
```

## Environment Configuration

### .env Variables

```bash
BASE_URL=https://recruiter-web.eks-staging.resume-library.com
HEADLESS=true
TIMEOUT=30000
TEST_USER_EMAIL=test@example.com
TEST_USER_PASSWORD=Password123!
```

### Browser Configuration

- Default: Chromium, Firefox, WebKit
- Mobile: Chrome on Android, Safari on iOS
- API tests: No browser required

## Debugging and Troubleshooting

### Common Issues

1. **Element not found**: Check if locator is user-centric and stable
2. **Timing issues**: Use proper waiting strategies, not fixed delays
3. **Test flakiness**: Ensure proper test isolation and data cleanup

### Debugging Tools

```bash
# Record test actions
npx playwright codegen https://recruiter-web.eks-staging.resume-library.com/

# Visual debugging
npx playwright test --debug

# Trace viewer
npx playwright show-trace trace.zip
```

### Screenshots and Videos

- Automatic screenshots on failure
- Videos for failed tests in CI
- Full-page screenshots for debugging

## Validation Testing Focus

### Fields to Validate

1. **Email Field**:
    - Empty input
    - Invalid formats (no @, no domain, etc.)
    - Valid formats
    - Real-time validation

2. **Password Field**:
    - Minimum length requirements
    - Character restrictions
    - Visibility toggle functionality

3. **Name Fields**:
    - Required field validation
    - Special characters support
    - Length limits

4. **Form Interactions**:
    - Button enable/disable states
    - Field interdependencies
    - Navigation between steps

### E2E Test Coverage

1. **Complete User Journey**:
    - Sign up → Registration → Dashboard → Job Posting → Sign Out
2. **Cross-browser Compatibility**:
    - Desktop: Chrome, Firefox, Safari
    - Mobile: iOS Safari, Android Chrome

3. **External Link Verification**:
    - Terms and conditions (new tab)
    - Privacy policy (new tab)
    - Support links

## Extending the Framework

### Adding New Pages

1. Create page class extending `BasePage`
2. Define locators using user-centric selectors
3. Implement user action methods
4. Add validation helpers

### Adding New Tests

1. Choose appropriate test category (atomic/e2e/api)
2. Follow naming conventions
3. Use existing fixtures and utilities
4. Add proper assertions and error handling

### API Testing Integration

```typescript
// Example API client structure
export class JobApiClient {
    constructor(private request: APIRequestContext) {}

    async createJob(jobData: JobData) {
        return await this.request.post('/jobs', { data: jobData });
    }
}
```

## Maintenance Guidelines

### Regular Updates

- Keep Playwright version updated
- Review and update locators when UI changes
- Maintain test data generators
- Update environment configurations

### Code Review Checklist

- [ ] User-centric locators used
- [ ] Proper error handling
- [ ] Test isolation maintained
- [ ] Meaningful test descriptions
- [ ] Proper use of assertions
- [ ] No hardcoded delays

### Performance Considerations

- Minimize test execution time
- Use parallel execution when possible
- Optimize waiting strategies
- Clean up resources properly

This framework provides a solid foundation for reliable, maintainable web automation testing. Follow these guidelines to ensure consistent, high-quality test automation.
