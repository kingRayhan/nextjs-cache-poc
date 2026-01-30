# Request Memoization in Next.js

## Overview

Request Memoization is a React feature that Next.js leverages to automatically deduplicate identical fetch requests made during a single render pass on the server. This optimization ensures that even if multiple components in your component tree request the same data, the actual network request is only made once.

## How It Works

```
┌─────────────────────────────────────────────────────────────────┐
│                     Server Component Tree                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│   ┌──────────────┐                                               │
│   │   Layout     │ ──── fetch('/api/user') ────┐                │
│   └──────────────┘                              │                │
│          │                                      │                │
│          ▼                                      ▼                │
│   ┌──────────────┐                     ┌──────────────┐         │
│   │    Page      │                     │  Memoization │         │
│   └──────────────┘                     │    Cache     │         │
│          │                             └──────────────┘         │
│          ▼                                      │                │
│   ┌──────────────┐                              │                │
│   │  Component   │ ──── fetch('/api/user') ────┘                │
│   └──────────────┘         (DEDUPLICATED!)                      │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
                              │
                              ▼
                    Only ONE network request
                    is actually made!
```

When React renders a component tree:

1. The first component calls `fetch('/api/user')`
2. The request and its result are stored in a temporary cache
3. When another component calls `fetch('/api/user')` with the same URL and options
4. React returns the cached result instead of making a new request
5. The cache is cleared after the render pass completes

## Key Characteristics

| Characteristic | Description |
|----------------|-------------|
| **Scope** | Single render pass (request/response cycle) |
| **Location** | Server-side only (React Server Components) |
| **Automatic** | No configuration needed |
| **Duration** | Cleared after render completes |
| **Match Criteria** | URL + fetch options must be identical |

## When Memoization Applies

Request memoization **ONLY** works when:

- ✅ Using the native `fetch` API
- ✅ Making requests in React Server Components
- ✅ URL and all fetch options are identical
- ✅ Using `GET` requests (default)

Request memoization **DOES NOT** apply when:

- ❌ Using third-party libraries (axios, got, etc.)
- ❌ Making requests in Route Handlers
- ❌ Making requests in Client Components
- ❌ Using `POST`, `PUT`, `DELETE` methods
- ❌ Different fetch options (headers, body, etc.)

## Practical Example

### Without Understanding Memoization (Inefficient Thinking)

You might think this is inefficient:

```tsx
// app/layout.tsx
async function Layout({ children }) {
  const user = await fetch('https://api.example.com/user').then(r => r.json())
  
  return (
    <html>
      <body>
        <nav>Welcome, {user.name}</nav>
        {children}
      </body>
    </html>
  )
}

// app/page.tsx
async function Page() {
  // "Oh no, another request to the same endpoint!"
  const user = await fetch('https://api.example.com/user').then(r => r.json())
  
  return <div>Email: {user.email}</div>
}

// app/components/Sidebar.tsx
async function Sidebar() {
  // "This is terrible, a third request!"
  const user = await fetch('https://api.example.com/user').then(r => r.json())
  
  return <aside>Role: {user.role}</aside>
}
```

### With Memoization (Reality)

**In reality, only ONE network request is made!** React automatically deduplicates these identical requests.

```tsx
// All three components fetch the same URL
// Result: 1 network request, 3 components receive the data

fetch('https://api.example.com/user') // Layout - MAKES REQUEST
fetch('https://api.example.com/user') // Page - USES CACHED RESULT
fetch('https://api.example.com/user') // Sidebar - USES CACHED RESULT
```

## Important Considerations

### 1. Fetch Options Must Match Exactly

```tsx
// These are TWO different requests (different headers)
fetch('/api/data', { headers: { 'X-Custom': 'A' } })
fetch('/api/data', { headers: { 'X-Custom': 'B' } })

// These are also TWO different requests (one has cache option)
fetch('/api/data')
fetch('/api/data', { cache: 'no-store' })
```

### 2. POST Requests Are Not Memoized

```tsx
// Each of these makes a separate request
fetch('/api/data', { method: 'POST', body: JSON.stringify({ id: 1 }) })
fetch('/api/data', { method: 'POST', body: JSON.stringify({ id: 1 }) })
```

### 3. Memoization vs Data Cache

| Feature | Request Memoization | Data Cache |
|---------|---------------------|------------|
| **Duration** | Single render | Persistent across requests |
| **Scope** | React render tree | Next.js application |
| **Purpose** | Deduplicate during render | Cache data for reuse |
| **Configuration** | Automatic | Configurable via fetch options |

### 4. Using with Third-Party Libraries

If you need memoization with libraries like `axios` or database clients, use React's `cache` function:

```tsx
import { cache } from 'react'

// Create a memoized version of your data fetching function
export const getUser = cache(async (id: string) => {
  const response = await axios.get(`/api/users/${id}`)
  return response.data
})

// Now multiple components can call getUser(id)
// and only one request will be made per render pass
```

## Best Practices

### ✅ Do: Fetch Data Where You Need It

```tsx
// Good: Each component fetches its own data
// Memoization handles deduplication automatically

async function Header() {
  const user = await getUser()
  return <header>{user.name}</header>
}

async function Profile() {
  const user = await getUser() // Same request, automatically deduplicated
  return <div>{user.bio}</div>
}
```

### ✅ Do: Use React's cache() for Non-Fetch Functions

```tsx
import { cache } from 'react'
import { db } from '@/lib/db'

export const getUser = cache(async (id: string) => {
  return await db.user.findUnique({ where: { id } })
})
```

### ❌ Don't: Create Complex Data Passing Patterns

```tsx
// Unnecessary: Passing data through props to avoid "duplicate" requests
// Memoization already handles this!

// ❌ Don't do this
async function Page() {
  const user = await getUser()
  return <Profile user={user} settings={<Settings user={user} />} />
}

// ✅ Do this instead - simpler and cleaner
async function Page() {
  return <Profile />
}

async function Profile() {
  const user = await getUser() // Memoized!
  return <div>{user.name}</div>
}

async function Settings() {
  const user = await getUser() // Same cached result!
  return <div>{user.settings}</div>
}
```

## Debugging Memoization

To verify memoization is working, you can add logging:

```tsx
async function fetchWithLog(url: string) {
  console.log(`[FETCH] ${url} at ${new Date().toISOString()}`)
  return fetch(url)
}

// If you see only ONE log for multiple component renders,
// memoization is working!
```

## Summary

- **Request Memoization** automatically deduplicates identical `fetch` requests during a single render pass
- It only works with the native `fetch` API in Server Components
- No configuration is needed - it's built into React
- Use React's `cache()` function for non-fetch data sources
- Don't over-engineer data passing - trust memoization to do its job
- The cache is cleared after each render, so it's different from the persistent Data Cache

## Further Reading

- [Next.js Official Docs: Caching](https://nextjs.org/docs/app/building-your-application/caching)
- [React RFC: Request Memoization](https://github.com/acdlite/rfcs/blob/first-class-promises/text/0000-first-class-support-for-promises.md)
