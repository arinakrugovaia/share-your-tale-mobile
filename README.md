# Share Your Tale

A mobile social media application where users can share stories, create posts, interact with content, and manage their profiles.

## 📱 Features

- **Public Feed** - Browse fresh stories from other users
- **Favorite Posts** - Save and organize your favorite posts
- **My Posts** - Manage and organize your own content
- **Post Creation** - Full-featured editor for creating stories
- **User Profile** - Edit personal information and avatar
- **Dark/Light Theme** - Automatic theme switching support
- **Multilingual** - Built-in i18n (internationalization) support
- **TypeScript** - Full type safety for code reliability
- **GraphQL API** - Modern approach to data fetching

## 🛠️ Tech Stack

### Frontend Framework
- **React Native** (0.83.6) - Cross-platform mobile development
- **Expo** (55.0) - Project management and building
- **React** (19.2.0) - UI library
- **TypeScript** (5.9) - Typed JavaScript

### API & State Management
- **Apollo Client** (4.1.9) - GraphQL client
- **graphql-codegen** - Automatic type generation from GraphQL schema
- **typed-document-node** - GraphQL operations typing

### UI & Navigation
- **React Navigation** (7.x) - Screen navigation
  - Bottom Tabs Navigation
  - Native Stack Navigation
  - Drawer Navigation
- **React Native Reanimated** (4.2) - Animations and gestures
- **Shopify FlashList** (2.0) - Optimized list for large datasets

### Forms & Validation
- **React Hook Form** (7.74) - Form management
- **@hookform/resolvers** - Validation library integration
- **Zod** (4.4) - Schema validation

### Utilities
- **i18next** + **react-i18next** - Internationalization
- **axios** - HTTP client
- **expo-secure-store** - Secure token storage
- **expo-image-picker** - Photo/video selection
- **react-native-image-crop-picker** - Image cropping
- **react-native-date-picker** - Date picker

### Dev Tools
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Husky** + **lint-staged** - Git hooks
- **Babel** - JavaScript transformation

## 📁 Project Architecture (Feature-Sliced Design)

```
src/
├── app/                          # Application initialization
│   ├── app.tsx                   # Main component
│   ├── navigation/               # Root navigation
│   └── providers/                # Global providers
│
├── entities/                     # Business entities
│   ├── auth/                     # Authentication entities
│   ├── post/                     # Post entities
│   │   ├── api/                  # GraphQL queries and fragments
│   │   │   └── fragments/        # Reusable fragments
│   │   ├── types/                # Domain types
│   │   └── ui/                   # UI components for entity
│   └── user/                     # User entities
│       ├── api/
│       ├── types/
│       └── ui/
│
├── features/                     # Business logic and functions
│   ├── auth/                     # Authorization logic (Sign In, Sign Up)
│   ├── post/                     # Post management logic
│   │   ├── model/                # Hooks and state management
│   │   ├── api/                  # GraphQL mutations
│   │   └── ui/                   # Feature components
│   └── user/                     # User profile logic
│       ├── edit-profile/         # Profile editing
│       ├── model/
│       └── ui/
│
├── screens/                      # Application screens
│   ├── authorized/               # Protected screens
│   │   ├── bottom-tab/           # Tab navigation (Main, Favorites, MyPosts)
│   │   ├── create-post/
│   │   ├── edit-profile/
│   │   └── post-details/
│   └── unauthorized/             # Public screens (Sign In, Sign Up, OnBoarding)
│
├── shared/                       # Reusable elements
│   ├── api/                      # Common API configurations
│   ├── assets/                   # Fonts, images, icons
│   ├── libs/                     # Utilities and libraries
│   │   ├── apollo/               # Apollo Client configuration
│   │   ├── i18n/                 # i18next configuration
│   │   └── theme/                # Theme system
│   ├── navigation/               # Navigation types, routes, props
│   ├── services/                 # Business services
│   ├── storage/                  # SecureStore
│   ├── ui/                       # Base UI components
│   └── assets/                   # Global assets
│
└── widgets/                      # Complex components from multiple entities
    └── posts-list/               # Posts list widget (reusable across screens)
```

## 🚀 Quick Start

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd share-your-tale-app
```

2. **Install dependencies**
```bash
npm install
# or
yarn install
```

### Generate GraphQL Types

```bash
npm run codegen
```

This will generate TypeScript types based on your GraphQL schema and operations.

### Run the Application

**On iOS:**
```bash
npm run ios
```

**On Android:**
```bash
npm run android
```

**With Expo Go:**
```bash
npm start
```

## 🔑 Key Concepts

### GraphQL + Apollo Client v4

The application uses a modern approach with `apollo-client@4` and `typed-document-node`:

```typescript
// Generated automatically via codegen
import { PostsDocument } from '@entities/post/api/__generated__/posts.query.generated'
import { useQuery } from '@apollo/client'

const { data, loading } = useQuery(PostsDocument, {
  variables: { limit: 10, offset: 0 }
})
```

### GraphQL Codegen Setup

Configuration in `codegen.ts`:
- **Schema**: Connected directly from GraphQL server
- **Preset**: `near-operation-file` - generates types next to `.graphql` files
- **Plugins**:
  - `typescript-operations` - operation types
  - `typed-document-node` - typed documents for Apollo

### Feature-Sliced Design (FSD)

Architecture divided by functionality:
- **entities** - business entities (Post, User, Comment, etc.)
- **features** - business logic and interactive elements
- **screens** - complete application pages
- **shared** - reusable code and utilities
- **widgets** - composite components from entities

### Theme System

Implemented with React Context and automatic switching:

```typescript
import { useAppTheme } from '@shared/libs/theme'

function MyComponent() {
  const { theme, toggleTheme } = useAppTheme()
  
  return (
    <View style={{ backgroundColor: theme.colors.background }}>
      <TouchableOpacity onPress={toggleTheme}>
        <Text>Toggle Theme</Text>
      </TouchableOpacity>
    </View>
  )
}
```

### i18n (Internationalization)

Configuration in `src/shared/libs/i18n/`:

```typescript
import { useTranslation } from 'react-i18next'

function MyComponent() {
  const { t, i18n } = useTranslation('namespace')
  
  return <Text>{t('key')}</Text>
}
```

### Validation with Zod + React Hook Form

```typescript
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'

const schema = z.object({
  email: z.string().email(),
  password: z.string().min(8)
})

function LoginForm() {
  const form = useForm({
    resolver: zodResolver(schema)
  })
  
  const onSubmit = form.handleSubmit((data) => {
    // data is validated
  })
  
  return <form onSubmit={onSubmit}>...</form>
}
```

### 🔐 Authentication

The application uses JWT tokens:

```typescript
// Storage in Secure Storage
import { authService } from '@shared/services'

const token = authService.token()

// Automatic token injection in requests (Apollo Link)
```

Protected screens are only accessible to authenticated users through `React Navigation` conditional logic.

### Expo Integrations
- **expo-image-picker** - Access to photo gallery
- **expo-camera** - Device camera
- **react-native-image-crop-picker** - Image cropping
- **expo-secure-store** - Secure token storage
- **expo-haptics** - Haptic feedback
- **react-native-date-picker** - Date picker for birthdate

### Gestures & Animations
- **React Native Gesture Handler** - Gesture handling
- **React Native Reanimated** - Animations
- **react-native-worklets** - Optimized computations











