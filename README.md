# React Native (Expo) + Supabase Template

A production-ready Expo starter with Supabase auth and database pre-wired.

## What's included

- **Expo** (TypeScript, SDK 53)
- **Supabase Auth** — email/password sign-up, sign-in, sign-out
- **SecureStore adapter** — auth tokens stored encrypted on device
- **`useAuth` hook** — reactive session/user state anywhere in the app
- **Auth-gated navigation** — shows auth screens or home based on session
- **CI workflow** (GitHub Actions) — type-check and lint

## Getting started

### 1. Clone the template

```bash
gh repo clone sonolaDeey/react-native-supabase-template my-app
cd my-app
npm install
```

### 2. Create a Supabase project

Go to [supabase.com](https://supabase.com) → New project.

### 3. Configure environment variables

```bash
cp .env.example .env
```

Fill in your values:

```env
EXPO_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
EXPO_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
```

### 4. Run locally

```bash
npm start
# Then press i (iOS), a (Android), or w (web)
```

## Project structure

```
src/
├── hooks/
│   └── useAuth.ts        # Reactive auth state hook
├── lib/
│   └── supabase.ts       # Supabase client with SecureStore
├── navigation/
│   └── index.tsx         # Auth-gated root navigator
└── screens/
    ├── LoginScreen.tsx
    ├── SignupScreen.tsx
    └── HomeScreen.tsx     # Protected (shown when logged in)
```

## Querying your database

```ts
import { supabase } from '@/lib/supabase'

const { data, error } = await supabase.from('your_table').select('*')
```

## Using the auth hook

```tsx
import { useAuth } from '@/hooks/useAuth'

export default function MyScreen() {
  const { user, session, loading } = useAuth()
  // ...
}
```
