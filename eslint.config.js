import js from '@eslint/js';
import tseslint from 'typescript-eslint';

export default [
  { ignores: ['storybook-static/**'] },
  js.configs.recommended,
  ...tseslint.configs.recommended,
];
