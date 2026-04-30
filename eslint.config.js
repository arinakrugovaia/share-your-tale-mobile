// https://docs.expo.dev/guides/using-eslint/
const { defineConfig } = require('eslint/config')
const expoConfig = require('eslint-config-expo/flat')
const prettierConfig = require('eslint-config-prettier')

module.exports = defineConfig([
  expoConfig,
  prettierConfig,

  {
    ignores: ['dist/*', '.expo/*'],
    rules: {
      'no-restricted-imports': [
        'error',
        {
          patterns: [
            '@/app/*/*/*',
            '@/entities/*/*/*',
            '@/features/*/*/*',
            '@/screens/*/*/*',
            '@/shared/*/*/*',
            '@/widgets/*/*/*',
          ],
        },
      ],
    },
  },
])
