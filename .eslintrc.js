module.exports = {
  /* ========== Parser Configuration ========== */
  parser: '@typescript-eslint/parser',
  parserOptions: {
    ecmaVersion:  2022,
    sourceType: 'module',
    project: './tsconfig.json',
    tsconfigRootDir: __dirname,
  },

  /* ========== Plugins ========== */
  plugins: [
    '@typescript-eslint',
    'import',
    'node',
    'promise',
  ],

  /* ========== Extends ========== */
  extends: [
    // ESLint recommended rules
    'eslint:recommended',

    // TypeScript recommended rules
    'plugin:@typescript-eslint/recommended',
    'plugin:@typescript-eslint/recommended-requiring-type-checking',
    'plugin:@typescript-eslint/strict',

    // Import plugin
    'plugin:import/recommended',
    'plugin:import/typescript',

    // Node.js rules
    'plugin: node/recommended',

    // Promise rules
    'plugin: promise/recommended',
  ],

  /* ========== Environment ========== */
  env: {
    node: true,
    es2022: true,
    jest: true,
  },

  /* ========== Settings ========== */
  settings: {
    'import/resolver': {
      typescript: {
        alwaysTryTypes: true,
        project: './tsconfig.json',
      },
      node: {
        extensions: ['.js', '.ts'],
      },
    },
    'import/parsers': {
      '@typescript-eslint/parser': ['.ts'],
    },
  },

  /* ========== Rules ========== */
  rules: {
    /* ----- ESLint Core Rules ----- */
    'no-console': 'warn',
    'no-debugger': 'error',
    'no-duplicate-imports': 'error',
    'no-unused-expressions': 'error',
    'no-var': 'error',
    'prefer-const': 'error',
    'prefer-template': 'warn',
    'require-await': 'off', // Handled by @typescript-eslint

    /* ----- TypeScript Rules ----- */
    '@typescript-eslint/no-unused-vars': [
      'error',
      {
        argsIgnorePattern: '^_',
        varsIgnorePattern: '^_',
        caughtErrorsIgnorePattern:  '^_',
      },
    ],
    '@typescript-eslint/explicit-function-return-type': [
      'warn',
      {
        allowExpressions: true,
        allowTypedFunctionExpressions:  true,
        allowHigherOrderFunctions: true,
        allowDirectConstAssertionInArrowFunctions: true,
      },
    ],
    '@typescript-eslint/explicit-module-boundary-types':  'warn',
    '@typescript-eslint/no-explicit-any': 'error',
    '@typescript-eslint/no-floating-promises': 'error',
    '@typescript-eslint/no-misused-promises': [
      'error',
      {
        checksVoidReturn: false,
      },
    ],
    '@typescript-eslint/await-thenable': 'error',
    '@typescript-eslint/no-unnecessary-type-assertion': 'warn',
    '@typescript-eslint/prefer-nullish-coalescing': 'warn',
    '@typescript-eslint/prefer-optional-chain':  'warn',
    '@typescript-eslint/require-await': 'error',
    '@typescript-eslint/return-await': ['error', 'in-try-catch'],
    '@typescript-eslint/strict-boolean-expressions': [
      'warn',
      {
        allowString: true,
        allowNumber: true,
        allowNullableObject: true,
      },
    ],
    '@typescript-eslint/switch-exhaustiveness-check': 'error',
    '@typescript-eslint/consistent-type-definitions':  ['error', 'interface'],
    '@typescript-eslint/consistent-type-imports': [
      'warn',
      {
        prefer: 'type-imports',
        disallowTypeAnnotations: false,
      },
    ],
    '@typescript-eslint/naming-convention': [
      'warn',
      // Variables and parameters:  camelCase
      {
        selector: 'variableLike',
        format: ['camelCase', 'PascalCase', 'UPPER_CASE'],
        leadingUnderscore: 'allow',
      },
      // Types and interfaces: PascalCase
      {
        selector: 'typeLike',
        format: ['PascalCase'],
      },
      // Enum members: UPPER_CASE
      {
        selector: 'enumMember',
        format: ['UPPER_CASE'],
      },
    ],

    /* ----- Import Rules ----- */
    'import/order': [
      'warn',
      {
        groups: [
          'builtin',      // Node.js built-in modules
          'external',     // npm packages
          'internal',     // Internal modules (path aliases)
          'parent',       // Parent imports
          'sibling',      // Sibling imports
          'index',        // Index imports
          'object',       // Object imports
          'type',         // Type imports
        ],
        'newlines-between': 'always',
        alphabetize: {
          order: 'asc',
          caseInsensitive: true,
        },
      },
    ],
    'import/no-unresolved': 'error',
    'import/no-cycle': 'error',
    'import/no-unused-modules': 'warn',
    'import/no-deprecated': 'warn',
    'import/first': 'error',
    'import/newline-after-import': 'error',
    'import/no-duplicates': 'error',

    /* ----- Node Rules ----- */
    'node/no-missing-import': 'off', // Handled by TypeScript
    'node/no-unsupported-features/es-syntax': 'off', // Using TypeScript
    'node/no-unpublished-import': 'off',
    'node/no-extraneous-import': 'error',
    'node/process-exit-as-throw': 'error',
    'node/no-deprecated-api': 'error',

    /* ----- Promise Rules ----- */
    'promise/always-return': 'warn',
    'promise/catch-or-return':  'error',
    'promise/no-nesting': 'warn',
    'promise/no-return-wrap': 'error',
  },

  /* ========== Overrides ========== */
  overrides:  [
    // Test files
    {
      files: ['**/*. test.ts', '**/*.spec.ts', '**/tests/**/*.ts'],
      env: {
        jest: true,
      },
      rules: {
        '@typescript-eslint/no-explicit-any': 'off',
        '@typescript-eslint/no-non-null-assertion':  'off',
        'no-console': 'off',
      },
    },
    // Configuration files
    {
      files: ['*.js', '*.cjs'],
      rules: {
        '@typescript-eslint/no-var-requires': 'off',
        'node/no-unpublished-require': 'off',
      },
    },
  ],

  /* ========== Ignore Patterns ========== */
  ignorePatterns: [
    'dist/',
    'node_modules/',
    'coverage/',
    '*. js',
    '! . eslintrc.js',
  ],
};