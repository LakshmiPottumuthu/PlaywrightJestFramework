# Accessibility Testing with Axe

This directory contains comprehensive accessibility tests using the Axe accessibility testing engine.

## Overview

The accessibility tests are designed to detect WCAG 2.1 violations across all pages of the Recruiter Web application. Tests are organized by page type and include both specific component tests and global accessibility checks.

## Test Coverage

The accessibility test suite covers the following pages and components:

### Authentication & Onboarding

- **Login Page**: Email/password forms, create account links, forgot password flows
- **Create Account Form**: Signup form validation and accessibility
- **Registration Page**: Complete registration process including form validation

### Core Application Pages

- **Dashboard Page**: Main dashboard interface, navigation, user menu interactions
- **Job Posting Form**: Complete job creation workflow including:
    - Empty form state accessibility
    - Filled form with various input types
    - Form validation states and error messages
    - Interactive elements (dropdowns, checkboxes, etc.)

### Global Accessibility Patterns

- **Responsive Design**: Mobile and desktop viewport accessibility
- **Cross-page Navigation**: Consistent accessibility patterns
- **Interactive Elements**: Focus management, keyboard navigation

## Test Categories

Each page includes tests for:

## Running Accessibility Tests

### All Accessibility Tests

```bash
npm run test:a11y
```

### Individual Page Tests

```bash
npm run test:a11y:login      # Login page only
npm run test:a11y:dashboard  # Dashboard page only
npm run test:a11y:registration # Registration pages only
npm run test:a11y:global     # Global patterns only
npm run test:a11y:report     # Summary report only
```

## Test Categories

### 🔴 Critical Issues

- Missing form labels
- Images without alt text
- Keyboard navigation blockers
- Color-only information

### 🟠 Serious Issues

- Color contrast below WCAG AA standards
- Missing headings structure
- Focus management problems
- Screen reader compatibility

### 🟡 Moderate Issues

- Heading order violations
- Missing landmarks
- Form validation messaging
- Tab order issues

### 🔵 Minor Issues

- Missing descriptions
- Redundant links
- Enhancement opportunities

## Current Status

Based on latest test runs, the main accessibility issues detected are:

1. **Color Contrast** - Some UI elements don't meet WCAG AA contrast standards
2. **Heading Structure** - Heading levels skip hierarchical order
3. **Form Validation** - Some validation messages may not be screen reader accessible

## Integration with CI/CD

The accessibility tests are designed to:

- ✅ Run in headless mode for CI/CD pipelines
- ✅ Generate detailed violation reports
- ✅ Include screenshot attachments for failed tests
- ✅ Support different severity thresholds
- ✅ Provide actionable violation descriptions

## Customizing Tests

### Severity Levels

```typescript
await checkA11y(page, undefined, {
    includedImpacts: ['critical', 'serious'], // Only fail on critical/serious
});
```

### Specific Rules

```typescript
await checkA11y(page, undefined, {
    rules: {
        'color-contrast': { enabled: false }, // Disable specific rule
    },
});
```

### Element Exclusions

```typescript
await checkA11y(page, '.main-content', {
    // Test only main content
    excludedImpacts: ['minor'],
});
```

## Best Practices

1. **Run Regularly** - Include accessibility tests in your regular test suite
2. **Test Early** - Run accessibility tests during development, not just at the end
3. **Test Real Content** - Use realistic data and content in tests
4. **Manual Testing** - Supplement automated tests with manual screen reader testing
5. **Progressive Enhancement** - Start by fixing critical issues first

## Resources

- [axe-core Rules](https://github.com/dequelabs/axe-core/blob/develop/doc/rule-descriptions.md)
- [WCAG 2.1 Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
- [Playwright Accessibility Testing](https://playwright.dev/docs/accessibility-testing)
- [axe-playwright Documentation](https://github.com/abhinaba-ghosh/axe-playwright)
