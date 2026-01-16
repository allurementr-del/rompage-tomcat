module.exports = [
  {
    languageOptions: {
      globals: {
        browser: true,
        node: true,
        es2021: true,
      },
      parserOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        ecmaFeatures: {
          jsx: true,
        },
      },
    },
    plugins: {
      react: require('eslint-plugin-react'),
      'react-hooks': require('eslint-plugin-react-hooks'),
      'jsx-a11y': require('eslint-plugin-jsx-a11y'),
      prettier: require('eslint-plugin-prettier'),
    },
    rules: {
      // eslint:recommended 규칙을 직접 추가
      'no-unused-vars': 'warn',
      'no-console': 'warn',
      eqeqeq: 'error',
      curly: 'error',
      'no-var': 'error',
      'prefer-const': 'error',
      quotes: ['error', 'single'],
      'spaced-comment': [
        'error',
        'always',
        {
          markers: ['//', '/*', '*/'],
        },
      ],
      'react/react-in-jsx-scope': 'off',
      'react/prop-types': 'off',

      // prettier 설정
      'prettier/prettier': 'error',

      // react와 관련된 규칙들
      'react/jsx-uses-react': 'error',
      'react/jsx-uses-vars': 'error',
      'react/react-in-jsx-scope': 'off',
      'react/prop-types': 'off',

      // react-hooks 규칙
      'react-hooks/rules-of-hooks': 'error',
      'react-hooks/exhaustive-deps': 'warn',

      // 접근성 규칙
      'jsx-a11y/anchor-is-valid': 'warn',
      'jsx-a11y/alt-text': 'warn',
      'jsx-a11y/label-has-associated-control': 'warn',
    },
    settings: {
      react: {
        version: 'detect',
      },
    },
  },
  {
    files: ['src/js/**/*.js'], // 특정 파일에 대한 설정
    rules: {
      // 이곳에 src/js 디렉터리 내 파일에만 적용할 규칙을 추가
      'no-console': 'warn',
    },
  },
];
