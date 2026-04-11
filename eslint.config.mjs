// @ts-check

import eslint from '@eslint/js';
import { defineConfig, globalIgnores } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig(
  eslint.configs.recommended,
  tseslint.configs.strict,
  tseslint.configs.stylistic,
  [
    globalIgnores(['./dist/']),
    {
      rules: {
        // override/add rules settings here, such as:
        // "astro/no-set-html-directive": "error"
        'no-multiple-empty-lines': ['error', { max: 1, maxEOF: 0 }],
      },
    },
  ],
);
