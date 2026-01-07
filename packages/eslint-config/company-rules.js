/**
 * Company standard ESLint rules from client-web project
 * These rules are used across all company projects
 */
export const companyRules = {
    // Turn off the rule that disallows using <a> tags for linking to pages
    '@next/next/no-html-link-for-pages': 'warn',

    // Turn off the rule that requires React to be in scope when using JSX
    'react/react-in-jsx-scope': 'off',

    // Enforce return statements in array method callbacks
    'array-callback-return': 'error',

    // Enforce the use of variables within the scope they are defined
    'block-scoped-var': 'error',

    // Enforce dot notation whenever possible
    'dot-notation': 'warn',

    // Enforce consistent function style (declaration or expression)
    'func-style': ['error', 'declaration', { allowArrowFunctions: true }],

    // Disallow the use of the Array constructor
    'no-array-constructor': 'error',

    // Disallow shadowing of variables inside catch blocks
    'no-catch-shadow': 'error',

    // Disallow assignment operators in conditional expressions
    'no-cond-assign': ['error', 'except-parens'],

    // Disallow constant expressions in conditions
    'no-constant-condition': 'error',

    // Disallow the deletion of variables
    'no-delete-var': 'error',

    // Disallow duplicate arguments in function definitions
    'no-dupe-args': 'error',

    // Disallow duplicate keys in object literals
    'no-dupe-keys': 'error',

    // Disallow duplicate case labels in switch statements
    'no-duplicate-case': 'error',

    // Disallow return statements in else blocks if the if block contains a return statement
    'no-else-return': 'error',

    // Disallow empty functions
    'no-empty-function': 'error',

    // Disallow reassignment of exception parameters
    'no-ex-assign': 'error',

    // Disallow empty block statements
    'no-empty': 'error',

    // Disallow the use of eval()
    'no-eval': 'error',

    // Disallow extending native objects
    'no-extend-native': 'error',

    // Disallow unnecessary function binding
    'no-extra-bind': 'error',

    // Disallow unnecessary boolean casts
    'no-extra-boolean-cast': 'error',

    // Disallow assignments to native objects or read-only global variables
    'no-global-assign': 'error',

    // Disallow the use of eval()-like methods
    'no-implied-eval': 'error',

    // Disallow labels that share a name with a variable
    'no-label-var': 'error',

    // Disallow unnecessary nested blocks
    'no-lone-blocks': 'error',

    // Disallow if statements as the only statement in else blocks
    'no-lonely-if': 'error',

    // Disallow function declarations and expressions inside loop statements
    'no-loop-func': 'error',

    // Disallow new operators with the Function object
    'no-new-func': 'error',

    // Disallow new operators with the String, Number, and Boolean objects
    'no-new-wrappers': 'error',

    // Disallow new operators outside of assignments or comparisons
    'no-new': 'error',

    // Disallow calling global object properties as functions
    'no-obj-calls': 'error',

    // Disallow octal escape sequences in string literals
    'no-octal-escape': 'error',

    // Disallow reassigning function parameters
    'no-param-reassign': 'error',

    // Disallow the use of the __proto__ property
    'no-proto': 'error',

    // Disallow variable redeclaration
    'no-redeclare': 'error',

    // Disallow assignment operators in return statements
    'no-return-assign': 'error',

    // Disallow javascript: URLs
    'no-script-url': 'error',

    // Disallow comparisons where both sides are exactly the same
    'no-self-compare': 'error',

    // Disallow comma operators
    'no-sequences': 'error',

    // Disallow shadowing of names such as arguments
    'no-shadow-restricted-names': 'error',

    // Disallow variable declarations from shadowing variables declared in the outer scope
    'no-shadow': 'error',

    // Disallow sparse arrays
    'no-sparse-arrays': 'error',

    // Disallow throwing literals as exceptions
    'no-throw-literal': 'error',

    // Disallow initializing variables to undefined
    'no-undef-init': 'error',

    // Disallow the use of undeclared variables unless mentioned in /*global */ comments
    'no-undef': 'error',

    // Disallow the use of undefined as an identifier
    'no-undefined': 'error',

    // Disallow unmodified conditions of loops
    'no-unmodified-loop-condition': 'error',

    // Disallow unreachable code after return, throw, continue, and break statements
    'no-unreachable': 'error',

    // Disallow negating the left operand of relational operators
    'no-unsafe-negation': 'error',

    // Disallow unused expressions
    'no-unused-expressions': 'error',

    // Disallow unused labels
    'no-unused-labels': 'error',

    // Disallow unused variables
    'no-unused-vars': 'error',

    // Disallow the use of variables before they are defined
    'no-use-before-define': ['error', 'nofunc'],

    // Disallow unnecessary concatenation of strings
    'no-useless-concat': 'error',

    // Disallow unnecessary escape characters
    'no-useless-escape': 'error',

    // Disallow the use of the void operator
    'no-void': 'error',

    // Disallow with statements
    'no-with': 'error',

    // Require or disallow assignment operator shorthand where possible
    'operator-assignment': ['error', 'always'],

    // Require variables within the same declaration block to be sorted
    'sort-vars': 'error',

    // Enforce consistent spacing after the // or /* in a comment
    'spaced-comment': [
        'error',
        'always',
        {
            markers: ['/'], // Allow `///` comments for TS
            exceptions: ['/'], // Allow exceptions for `///` for TS
        },
    ],

    // Require or disallow strict mode directives
    strict: ['error', 'global'],

    // Require calls to isNaN() when checking for NaN
    'use-isnan': 'error',

    // Enforce comparing typeof expressions against valid strings
    'valid-typeof': 'error',

    // Require const declarations for variables that are never reassigned after declared
    'prefer-const': [
        'error',
        {
            destructuring: 'all',
        },
    ],

    // Require braces around arrow function bodies
    'arrow-body-style': ['error', 'as-needed'],

    // Require an empty line before return statements
    'newline-before-return': 'error',
};
