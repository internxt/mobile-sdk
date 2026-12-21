import eslintConfigInternxt from '@internxt/eslint-config-internxt';

export default [
  {
    ignores: ['lib', 'example/android', 'example/ios'],
  },
  ...eslintConfigInternxt,
  {
    rules: {
      '@typescript-eslint/no-explicit-any': 'warn',
    },
  },
  {
    files: ['**/*.config.js'],
    languageOptions: {
      sourceType: 'commonjs',
      globals: {
        __dirname: 'readonly',
      },
    },
    rules: {
      '@typescript-eslint/no-require-imports': 'off',
    },
  },
];
