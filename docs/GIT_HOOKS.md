# Git Hooks Setup

This project uses [Husky](https://typicode.github.io/husky/) to manage Git hooks that ensure code quality and prevent issues from being committed or pushed.

## Hooks Overview

### Pre-commit Hook

Runs automatically before each commit and performs:

- ✅ **TypeScript type checking** - Ensures all TypeScript code is type-safe
- 🔍 **Linting** - Checks code style and catches potential issues
- 📝 **Code formatting check** - Ensures consistent code formatting

If any of these checks fail, the commit will be blocked. Fix the issues and try again.

### Pre-push Hook

Runs automatically before each push and performs all pre-commit checks plus:

- 🧪 **Running tests** - Executes the test suite
- 🛡️ **Vulnerability audit** - Checks for security vulnerabilities in dependencies
- 🏗️ **Build verification** - Ensures the project builds successfully

## Setup

Husky is automatically configured when you install dependencies:

```bash
pnpm install
```

### Network Configuration

If you experience timeout issues during the audit process, configure pnpm's network timeout:

```bash
pnpm set network-timeout 60000
```

This sets the timeout to 60 seconds (60000ms) which helps with slower network connections or when the npm registry is experiencing issues.

The hooks are automatically installed via the `prepare` script in `package.json`.

## Available Scripts

- `pnpm run check-types` - Run TypeScript type checking across all packages
- `pnpm run lint` - Run linting across all packages
- `pnpm run test` - Run tests across all packages
- `pnpm run audit` - Run security vulnerability audit
- `pnpm run build` - Build all packages
- `pnpm run format` - Auto-format code
- `pnpm run format:check` - Check if code is properly formatted

## Troubleshooting

### Type Errors

If the pre-commit hook fails due to TypeScript errors:

1. Review the error messages in the terminal
2. Fix the type errors in your code
3. Try committing again

### Linting Errors

If linting fails:

1. Review the lint errors
2. Fix the issues manually or run `pnpm run lint --fix` if available
3. Try committing again

### Formatting Issues

If formatting check fails:

1. Run `pnpm run format` to auto-fix formatting
2. Try committing again

### Bypassing Hooks (Emergency Only)

In emergency situations, you can bypass hooks with:

```bash
git commit --no-verify
git push --no-verify
```

**⚠️ Warning**: Only use `--no-verify` in emergencies as it bypasses all quality checks.

## Adding New Checks

To add new checks to the hooks:

1. Add the script to the root `package.json` and/or app-specific `package.json`
2. Update `turbo.json` if it's a new task
3. Modify the appropriate hook file in `.husky/`

## Hook Files

- `.husky/pre-commit` - Pre-commit hook configuration
- `.husky/pre-push` - Pre-push hook configuration
