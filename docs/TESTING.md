## Testing Guide

This project uses **Jest** and **React Testing Library** for unit and integration testing. Follow these guidelines to ensure high-quality, maintainable tests.

---

### Running Tests

- To run all tests:
    ```sh
    pnpm test
    ```
- To run all tests for one app:
    ```sh
    pnpm test --filter recruiter
    ```
- To run tests in watch mode:
    ```sh
    pnpm test:watch
    ```
- To check test coverage:
    ```sh
    pnpm test:coverage
    ```

---

### Where to Put Tests

- Place test files next to the code they test, using the `.test.ts(x)` suffix.
- Example: `Button.tsx` → `Button.test.tsx`
- If a folder contains multiple components, use a `__tests__` subfolder to organise related test files.

---

### What to Test

- **Critical logic**: Functions, reducers, and utilities.
- **React components**: UI rendering, user interactions, and state changes.
- **Edge cases**: Unusual or error scenarios.
- **Integration**: How components work together.
- **Regression**: Previously fixed bugs.

---

### Best Practices when Writing Tests

- Use [React Testing Library](https://testing-library.com/docs/react-testing-library/intro/) to test components from the user’s perspective.
- Test behaviour and avoid testing implementation details (e.g., internal state, private methods).
- Use `describe` blocks to group related tests.
- Use clear, descriptive test names.
- Keep tests isolated, independent, fast and reliable.
- Mock external dependencies (APIs, modules) as needed.
- Prefer user-centric queries (by role, label, text).
    - [Which query to use](https://testing-library.com/docs/guide-which-query)
    - [List of roles](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Roles)
- Query the actual text instead of using test ID's etc. Example:
    ```tsx
    screen.getByRole('button', { name: /submit/i });
    ```
- Use the correct assertion. Example:
    ```tsx
    // ❌
    expect(button.disabled).toBe(true);
    // ✅
    expect(button).toBeDisabled();
    ```
- Only use the query\* variants for asserting that an element cannot be found. Example:
    ```tsx
    // ❌
    expect(screen.queryByRole('alert')).toBeInTheDocument();
    // ✅
    expect(screen.getByRole('alert')).toBeInTheDocument();
    expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    ```
- Use `find*` any time you want to query for something that may not be available right away. Prefer it over `waitFor`.
- Only put one assertion inside `waitFor`.
- Put side-effects outside `waitFor` and use it for assertions only.
- Avoid querying the container directly with `.querySelector`.
- Don't wrap with `act()` unnecessarily. If you see act warnings it means something unexpected is happening in your test.
- Use `@testing-library/user-event` over fireEvent where possible. It is closer to the user's actual interactions.
- Check if you can see any errors/warnings in the logs. If there are, try to fix them.

#### Example:

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { axe } from 'jest-axe';

import MyButton from './MyButton';

function setup(jsx: React.ReactElement) {
    return {
        user: userEvent.setup(),
        ...render(jsx),
    };
}

describe('MyButton', () => {
    it('renders with correct label', () => {
        render(<MyButton label="Click me" />);
        expect(screen.getByRole('button', { name: /click me/i })).toBeVisible();
    });

    it('calls onClick when clicked', async () => {
        const onClick = jest.fn();
        const { user } = setup(<MyButton label="Click" onClick={onClick} />);

        await user.click(screen.getByRole('button'));

        expect(onClick).toHaveBeenCalledTimes(1);
    });

    it('should have no accessibility violations', async () => {
        const { container } = render(<AddFeedForm />);
        const results = await axe(container);
        expect(results).toHaveNoViolations();
    });
});
```

---

### Snapshots

- Use snapshots sparingly, only for simple, stable components.
- Review snapshot changes carefully in pull requests.
- Avoid large or deeply nested snapshots.

#### Example:

```tsx
import { render } from '@testing-library/react';

import MyComponent from './MyComponent';

it('matches snapshot', () => {
    const { asFragment } = render(<MyComponent />);
    expect(asFragment()).toMatchSnapshot();
});
```

---

### Coverage

- Aim for high coverage, but prioritize meaningful tests over 100% coverage.
- Use coverage reports to find untested code:
    ```sh
    pnpm test:coverage
    ```
- Focus on covering critical paths and edge cases.

---

### VS Code Jest Extension

We recommend installing the [Jest VS Code extension](https://marketplace.visualstudio.com/items?itemName=Orta.vscode-jest) for a faster and more interactive testing workflow:

- Instantly see test results and coverage in your editor.
- Run or debug tests for a single file or component directly from VS Code.
- Get inline feedback and error messages as you code.

---

### Resources

- [Jest Documentation](https://jestjs.io/docs/getting-started)
- [React Testing Library Docs](https://testing-library.com/docs/)
- [Common mistakes with React Testing Library](https://kentcdodds.com/blog/common-mistakes-with-react-testing-library)
