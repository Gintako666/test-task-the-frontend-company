import { FlatCompat } from '@eslint/eslintrc';
import js from '@eslint/js';
import typescriptEslint from '@typescript-eslint/eslint-plugin';
import tsParser from '@typescript-eslint/parser';
import prettier from 'eslint-plugin-prettier';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import spellcheck from 'eslint-plugin-spellcheck';
import unusedImports from 'eslint-plugin-unused-imports';
import globals from 'globals';
import { dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const compat = new FlatCompat({
  baseDirectory: __dirname,
  recommendedConfig: js.configs.recommended,
  allConfig: js.configs.all,
});

export default [
  ...compat.extends(
    'plugin:react/recommended',
    'plugin:react-hooks/recommended',
    'plugin:@typescript-eslint/recommended',
    'eslint:recommended',
    "plugin:prettier/recommended",
    'prettier',
    'plugin:storybook/recommended',
  ),
  {
    ignores: [
      'vite.config.ts',
      'commitlint.config.cjs',
      'eslint.config.js',
      'tailwind.config.ts',
      'scripts/**/*',
      'dist/**/*',
      'lint-staged.config.js',
    ],
  },
  {
    languageOptions: {
      globals: {
        ...globals.browser,
        ...globals.node,
        React: true,
        JSX: true,
      },
      ecmaVersion: 13,
      sourceType: 'module',
      parser: tsParser,
      parserOptions: {
        project: './tsconfig.json',
        extraFileExtensions: ['.json'],
      },
    },
    settings: {
      react: {
        version: 'detect',
      },
      'import/resolver': {
        node: {
          extensions: ['.js', '.jsx', '.ts', '.tsx'],
        },
      },
    },

    plugins: {
      '@typescript-eslint': typescriptEslint,
      'simple-import-sort': simpleImportSort,
      'unused-imports': unusedImports,
      react,
      'react-hooks': reactHooks,
      prettier,
      spellcheck,
    },
    rules: {
      'function-paren-newline': 'off',
      'no-param-reassign': 'off',
      'react/jsx-wrap-multilines': 'off',
      'implicit-arrow-linebreak': 'off',
      '@typescript-eslint/dot-notation': 'warn',
      '@typescript-eslint/quotes': 'off',
      '@typescript-eslint/indent': 'off',
      'react/jsx-one-expression-per-line': 'off',
      '@typescript-eslint/ban-ts-comment': 'off',
      'operator-linebreak': 'off',
      'simple-import-sort/imports': [
        'warn',
        {
          groups: [
            ['^@?\\w', '^\\u0000'],
            ['^.+\\.s?css$'],
            ['^@/lib', '^@/hooks'],
            ['^@/data'],
            ['^@/components', '^@/container'],
            ['^@/store'],
            ['^@/'],
            [
              '^\\./?$',
              '^\\.(?!/?$)',
              '^\\.\\./?$',
              '^\\.\\.(?!/?$)',
              '^\\.\\./\\.\\./?$',
              '^\\.\\./\\.\\.(?!/?$)',
              '^\\.\\./\\.\\./\\.\\./?$',
              '^\\.\\./\\.\\./\\.\\.(?!/?$)',
            ],
            ['^@/types'],
            ['^'],
          ],
        },
      ],
      'import/no-extraneous-dependencies': 'off',
      'import/no-unresolved': 'off',
      'no-underscore-dangle': 'off',
      '@typescript-eslint/naming-convention': 'off',
      'react/destructuring-assignment': 'off',
      'react/no-unstable-nested-components': 'off',
      'react/no-array-index-key': 'off',
      'no-unused-vars': 'off',
      'no-console': 'warn',
      '@typescript-eslint/explicit-module-boundary-types': 'off',
      'react/no-unescaped-entities': 'off',
      'react/display-name': 'off',
      'react/jsx-curly-brace-presence': ['warn', { props: 'never', children: 'never' }],
      '@typescript-eslint/no-unused-vars': 'off',
      'unused-imports/no-unused-imports': 'warn',
      'unused-imports/no-unused-vars': ['warn', {
        vars: 'all', varsIgnorePattern: '^_', args: 'after-used', argsIgnorePattern: '^_',
      }],
      'simple-import-sort/exports': 'warn',

      'import/order': 'off',
      'react/jsx-curly-newline': 'off',
      'max-len': ['error', {
        code: 200, ignoreStrings: true, ignoreTemplateLiterals: true, ignoreComments: true,
      }],
      'react/self-closing-comp': 'off',
      'arrow-body-style': 'off',
      'react/jsx-key': 'error',
      'import/prefer-default-export': 'off',
      'react/require-default-props': 'off',
      'react/react-in-jsx-scope': 'off',
      'react/prop-types': 'off',
      'react/jsx-props-no-spreading': 'off',
      '@typescript-eslint/ban-ts-ignore': 'off',
      'react/function-component-definition': [2, { namedComponents: ['arrow-function', 'function-declaration'] }],
      'linebreak-style': 'off',
      'object-curly-spacing': ['error', 'always'],
      'react/jsx-curly-spacing': 'off',
      'template-curly-spacing': 'off',
      // 'array-bracket-spacing': ['warn', 'always'],
      'react/no-unknown-property': [2, { ignore: ['jsx', 'global'] }],
      'import/extensions': ['off', 'ignorePackages', {
        ts: 'never', tsx: 'never', js: 'never', jsx: 'never', mjs: 'never',
      }],
      'object-curly-newline': 'off',
      'no-alert': 'off',
    },
  },
];
