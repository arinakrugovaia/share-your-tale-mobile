/** Internal type. DO NOT USE DIRECTLY. */
import { TypedDocumentNode as DocumentNode } from '@graphql-typed-document-node/core'
export type Incremental<T> =
  | T
  | {
      [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never
    }
export type PostFragment = {
  __typename: 'PostModel'
  id: string
  title: string
  description: string
  mediaUrl: string
  createdAt: string
  updatedAt: string
  likesCount: number
  isLiked: boolean
}

export const PostFragmentDoc = {
  kind: 'Document',
  definitions: [
    {
      kind: 'FragmentDefinition',
      name: { kind: 'Name', value: 'Post' },
      typeCondition: {
        kind: 'NamedType',
        name: { kind: 'Name', value: 'PostModel' },
      },
      selectionSet: {
        kind: 'SelectionSet',
        selections: [
          { kind: 'Field', name: { kind: 'Name', value: 'id' } },
          { kind: 'Field', name: { kind: 'Name', value: 'title' } },
          { kind: 'Field', name: { kind: 'Name', value: 'description' } },
          { kind: 'Field', name: { kind: 'Name', value: 'mediaUrl' } },
          { kind: 'Field', name: { kind: 'Name', value: 'createdAt' } },
          { kind: 'Field', name: { kind: 'Name', value: 'updatedAt' } },
          { kind: 'Field', name: { kind: 'Name', value: 'likesCount' } },
          { kind: 'Field', name: { kind: 'Name', value: 'isLiked' } },
        ],
      },
    },
  ],
} as unknown as DocumentNode<PostFragment, unknown>
