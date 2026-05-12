import { CodegenConfig } from '@graphql-codegen/cli'

const config: CodegenConfig = {
  overwrite: true,

  schema: 'https://internship-social-media.purrweb.net/graphql',

  documents: 'src/**/*.graphql',

  ignoreNoDocuments: true,

  generates: {
    './src/shared/libs/apollo/__generated__/schema-types.ts': {
      plugins: ['typescript-operations'],

      config: {
        generateOperationTypes: false,
        avoidOptionals: {
          field: true,
          inputValue: false,
        },
      },
    },

    './src/': {
      preset: 'near-operation-file',

      presetConfig: {
        extension: '.generated.ts',
        folder: '__generated__',
      },

      plugins: ['typescript-operations', 'typed-document-node'],

      config: {
        importSchemaTypesFrom:
          './src/shared/libs/apollo/__generated__/schema-types.ts',
        nonOptionalTypename: true,
        skipTypeNameForRoot: true,
        avoidOptionals: {
          field: true,
          inputValue: false,
        },
      },
    },
  },
}

export default config
