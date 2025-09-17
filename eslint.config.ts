import js from '@eslint/js';
import typescript from '@typescript-eslint/eslint-plugin';
import typescriptParser from '@typescript-eslint/parser';
import prettierConfig from 'eslint-config-prettier';
import importPlugin from 'eslint-plugin-import';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import prettier from 'eslint-plugin-prettier';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';
import storybook from 'eslint-plugin-storybook';
import unusedImports from 'eslint-plugin-unused-imports';

export default [
  // 기본 JavaScript 권장 설정
  js.configs.recommended,

  // TypeScript 파일 설정
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      parser: typescriptParser,
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        ecmaFeatures: {
          jsx: true,
        },
      },
      globals: {
        React: 'readonly',
        JSX: 'readonly',
        // DOM 타입들
        HTMLInputElement: 'readonly',
        HTMLButtonElement: 'readonly',
        HTMLDivElement: 'readonly',
        HTMLElement: 'readonly',
        HTMLSelectElement: 'readonly',
        HTMLTextAreaElement: 'readonly',
        HTMLOptionElement: 'readonly',
        HTMLAnchorElement: 'readonly',
        HTMLImageElement: 'readonly',
        HTMLVideoElement: 'readonly',
        HTMLSourceElement: 'readonly',
        HTMLTrackElement: 'readonly',
        HTMLIFrameElement: 'readonly',
        HTMLObjectElement: 'readonly',
        HTMLAppletElement: 'readonly',
        HTMLMapElement: 'readonly',
        HTMLMarqueeElement: 'readonly',
        HTMLFrameElement: 'readonly',
        HTMLFrameSetElement: 'readonly',
        HTMLNoFramesElement: 'readonly',
        HTMLNoScriptElement: 'readonly',
        HTMLParamElement: 'readonly',
        HTMLPictureElement: 'readonly',
        Element: 'readonly',
        Node: 'readonly',
        Document: 'readonly',
        Window: 'readonly',
        // 이벤트 타입들
        Event: 'readonly',
        MouseEvent: 'readonly',
        KeyboardEvent: 'readonly',
        // 기타 브라우저 API
        document: 'readonly',
        window: 'readonly',
        console: 'readonly',
        setTimeout: 'readonly',
        clearTimeout: 'readonly',
        setInterval: 'readonly',
        clearInterval: 'readonly',
        localStorage: 'readonly',
        sessionStorage: 'readonly',
        // Web API
        fetch: 'readonly',
        FormData: 'readonly',
        File: 'readonly',
        FileList: 'readonly',
        Blob: 'readonly',
        URL: 'readonly',
        URLSearchParams: 'readonly',
        Headers: 'readonly',
        Request: 'readonly',
        Response: 'readonly',
        AbortController: 'readonly',
        AbortSignal: 'readonly',
        // Node.js API (Next.js에서 사용)
        process: 'readonly',
        Buffer: 'readonly',
        global: 'readonly',
        HTMLTableCellElement: 'readonly',
        HTMLTableElement: 'readonly',
        HTMLTableRowElement: 'readonly',
        HTMLTableSectionElement: 'readonly',
        HTMLTableHeaderCellElement: 'readonly',
        HTMLTableHeaderGroupElement: 'readonly',
        HTMLTableFooterCellElement: 'readonly',
        HTMLTableFooterGroupElement: 'readonly',
        HTMLTableBodyCellElement: 'readonly',
        HTMLTableBodyGroupElement: 'readonly',
        HTMLTableBodyRowElement: 'readonly',
        HTMLTableBodySectionElement: 'readonly',
      },
    },
    plugins: {
      '@typescript-eslint': typescript,
      react: react,
      'react-hooks': reactHooks,
      'jsx-a11y': jsxA11y,
      prettier: prettier,
      'unused-imports': unusedImports,
      import: importPlugin,
    },
    rules: {
      // TypeScript 규칙
      '@typescript-eslint/no-unused-vars': 'off', // unused-imports가 대신 처리
      '@typescript-eslint/no-explicit-any': 'warn',
      '@typescript-eslint/no-var-requires': 'error',
      '@typescript-eslint/triple-slash-reference': 'off',

      // React 규칙
      'react/react-in-jsx-scope': 'off', // Next.js에서는 불필요
      'react/prop-types': 'off', // TypeScript 사용 시 불필요
      'react/no-unknown-property': ['error', { ignore: ['jsx'] }],
      'react/no-unescaped-entities': 'off',
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',

      // Prettier 규칙
      'prettier/prettier': 'error',

      // 사용하지 않는 import 제거
      'unused-imports/no-unused-imports': 'error',
      'unused-imports/no-unused-vars': 'off', // 기본 ESLint 규칙 사용

      // 기본 ESLint 규칙으로 사용하지 않는 변수 처리
      'no-unused-vars': 'off', // TypeScript에서 비활성화

      // Import 정렬
      'import/order': [
        'error',
        {
          groups: [
            'builtin',
            'external',
            'internal',
            'parent',
            'sibling',
            'index',
          ],
          'newlines-between': 'always',
        },
      ],
      'import/newline-after-import': 'error',

      // 일반적인 규칙
      'no-console': 'off', // 개발 중에는 console 허용
      'no-debugger': 'error',
      'prefer-const': 'error',
      'no-var': 'error',
    },
    settings: {
      react: {
        version: 'detect',
      },
    },
  },

  // JavaScript 파일 설정
  {
    files: ['**/*.{js,jsx}'],
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      parserOptions: {
        ecmaFeatures: {
          jsx: true,
        },
      },
      globals: {
        React: 'readonly',
        JSX: 'readonly',
        // DOM 타입들
        HTMLInputElement: 'readonly',
        HTMLButtonElement: 'readonly',
        HTMLDivElement: 'readonly',
        HTMLElement: 'readonly',
        Element: 'readonly',
        Node: 'readonly',
        Document: 'readonly',
        Window: 'readonly',
        // 이벤트 타입들
        Event: 'readonly',
        MouseEvent: 'readonly',
        KeyboardEvent: 'readonly',
        // 기타 브라우저 API
        document: 'readonly',
        window: 'readonly',
        console: 'readonly',
        setTimeout: 'readonly',
        clearTimeout: 'readonly',
        setInterval: 'readonly',
        clearInterval: 'readonly',
        localStorage: 'readonly',
        sessionStorage: 'readonly',
        // Web API
        fetch: 'readonly',
        FormData: 'readonly',
        File: 'readonly',
        FileList: 'readonly',
        Blob: 'readonly',
        URL: 'readonly',
        URLSearchParams: 'readonly',
        Headers: 'readonly',
        Request: 'readonly',
        Response: 'readonly',
        AbortController: 'readonly',
        AbortSignal: 'readonly',
        // Node.js API (Next.js에서 사용)
        process: 'readonly',
        Buffer: 'readonly',
        global: 'readonly',
      },
    },
    plugins: {
      react: react,
      'react-hooks': reactHooks,
      'jsx-a11y': jsxA11y,
      prettier: prettier,
      import: importPlugin,
    },
    rules: {
      'react/react-in-jsx-scope': 'off',
      'prettier/prettier': 'error',
      'no-console': 'off', // 개발 중에는 console 허용
      'no-debugger': 'error',
      'prefer-const': 'error',
      'no-var': 'error',

      // Import 정렬
      'import/order': [
        'error',
        {
          groups: [
            'builtin',
            'external',
            'internal',
            'parent',
            'sibling',
            'index',
          ],
          'newlines-between': 'always',
        },
      ],
      'import/newline-after-import': 'error',
    },
    settings: {
      react: {
        version: 'detect',
      },
    },
  },

  // Storybook 파일 설정
  {
    files: ['**/*.stories.{ts,tsx,js,jsx}', '**/*.story.{ts,tsx,js,jsx}'],
    plugins: {
      storybook: storybook,
    },
    rules: {
      'storybook/await-interactions': 'error',
      'storybook/context-in-play-function': 'error',
      'storybook/default-exports': 'error',
      'storybook/hierarchy-separator': 'warn',
      'storybook/no-redundant-story-name': 'warn',
      'storybook/prefer-pascal-case': 'warn',
      'storybook/story-exports': 'error',
      'storybook/use-storybook-expect': 'error',
      'storybook/use-storybook-testing-library': 'error',
    },
  },

  // 설정 파일들
  {
    files: [
      '**/*.config.{js,ts,mjs}',
      '**/jest.setup.js',
      '**/vitest.shims.d.ts',
      'eslint.config.ts',
    ],
    languageOptions: {
      globals: {
        require: 'readonly',
        module: 'readonly',
        process: 'readonly',
        __dirname: 'readonly',
        __filename: 'readonly',
        global: 'readonly',
        console: 'readonly',
      },
    },
    rules: {
      '@typescript-eslint/no-var-requires': 'off',
      'no-console': 'off',
    },
  },

  // Jest 테스트 파일들
  {
    files: [
      '**/*.test.{ts,tsx,js,jsx}',
      '**/*.spec.{ts,tsx,js,jsx}',
      '**/jest.setup.js',
    ],
    languageOptions: {
      globals: {
        jest: 'readonly',
        describe: 'readonly',
        it: 'readonly',
        test: 'readonly',
        expect: 'readonly',
        beforeEach: 'readonly',
        afterEach: 'readonly',
        beforeAll: 'readonly',
        afterAll: 'readonly',
        vi: 'readonly',
        vitest: 'readonly',
        URLSearchParams: 'readonly',
        window: 'readonly',
        global: 'readonly',
        Object: 'readonly',
      },
    },
  },

  // Prettier와 충돌하는 규칙 비활성화
  prettierConfig,

  // 무시할 파일들
  {
    ignores: [
      'node_modules/**',
      '.next/**',
      'out/**',
      'build/**',
      'dist/**',
      'coverage/**',
      'storybook-static/**',
      '*.min.js',
      'public/**',
      '.storybook/**',
    ],
  },
];
