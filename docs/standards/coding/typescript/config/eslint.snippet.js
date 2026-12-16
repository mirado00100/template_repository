// Merge into the app's eslint.config.js (ESLint flat config), after the framework's own configs.
// Requires: npm install --save-dev typescript-eslint
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig(
  tseslint.configs.strictTypeChecked,
  tseslint.configs.stylisticTypeChecked,
  {
    languageOptions: {
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
    rules: {
      eqeqeq: 'error', // JS-002
      'no-var': 'error', // JS-001
      'prefer-const': 'error', // JS-001
      'no-console': 'error', // JS-017
      'no-restricted-syntax': ['error', 'TSEnumDeclaration'], // TS-010
      '@typescript-eslint/consistent-type-definitions': ['error', 'interface'], // TS-007
      '@typescript-eslint/consistent-type-imports': 'error', // TS-015
      '@typescript-eslint/switch-exhaustiveness-check': 'error', // TS-009
    },
  },
);
