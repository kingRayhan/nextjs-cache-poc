# Data Cache in Next.js

## Overview

The **Data Cache** is a persistent server-side cache that stores the results of `fetch` requests. Unlike Request Memoization (which only lasts for a single render), the Data Cache persists across multiple requests and even across deployments until explicitly revalidated.

This makes it ideal for data that doesn't change frequently, reducing database/API load and improving response times.

## How It Works

```
┌─────────────────────────────────────────────────────────────────────────┐
│                           Request Flow                                  │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│   User Request                                                          │
│        │                                                                │
│        ▼                                                                │
│   ┌──────────┐     HIT      ┌────────────┐                              │
│   │  fetch() │ ──────────▶  │ Data Cache │ ──▶ Return cached data       │
│   └──────────┘              └────────────┘                              │
│        │                                                                │
│        │ MISS                                                           │
│        ▼                                                                │
│   ┌──────────────┐          ┌────────────┐                              │
│   │ Data Source  │ ──────▶  │ Data Cache │ ──▶ Store & return           │
│   │ (API/DB)     │          │  (update)  │                              │
│   └──────────────┘          └────────────┘                              │
│                                                                         │
└─────────────────────────────────────────────────────────────────────────┘
```

1. When a `fetch` request is made, Next.js checks the Data Cache
2. **Cache HIT**: Returns cached data immediately (no network request)
3. **Cache MISS**: Fetches from source, stores in cache, returns data
4. Cache persists until revalidated or expired

## Cache Control Options

### 1. Force Cache (Default)

Cache data indefinitely until manually revalidated.

```typescript
// These are equivalent - cached forever
fetch('https://api.example.com/data')
fetch('https://api.example.com/data', { cache: 'force-cache' })
```

**Use when:**
- Data rarely changes (static content, configuration)
- You want maximum performance
- You'll manually revalidate when data changes

### 2. No Store (Disable Cache)

Never cache - always fetch fresh data.

```typescript
fetch('https://api.example.com/data', { cache: 'no-store' })
```

**Use when:**
- Data changes frequently (real-time data, user-specific data)
- Data must always be fresh (stock prices, live scores)
- During development/debugging

### 3. Time-Based Revalidation

Cache for a specific duration, then automatically refresh.

```typescript
// Cache for 60 seconds
fetch('https://api.example.com/data', {
  next: { revalidate: 60 }
})

// Cache for 1 hour
fetch('https://api.example.com/data', {
  next: { revalidate: 3600 }
})
```

**Use when:**
- Data changes periodically (news articles, product listings)
- Slight staleness is acceptable
- You want automatic refresh without manual intervention

### 4. Tag-Based Revalidation

Cache indefinitely but invalidate on-demand using tags.

```typescript
// Fetch with a tag
fetch('https://api.example.com/users', {
  next: { tags: ['users'] }
})

fetch('https://api.example.com/users/123', {
  next: { tags: ['users', 'user-123'] }
})
```

**Use when:**
- You need precise control over cache invalidation
- Data updates are event-driven (user edits, webhooks)
- Multiple fetches should invalidate together

## Revalidation Methods

### Time-Based Revalidation

```typescript
// In your component or page
fetch(url, { next: { revalidate: 60 } })
```

How it works:
1. First request: Fetch from source, cache for 60 seconds
2. Requests within 60s: Return cached data
3. After 60s: Return stale data, fetch fresh data in background
4. Next request: Return fresh data

```
Timeline:
─────────────────────────────────────────────────────────────▶
│                    │                    │
t=0                  t=60s                t=61s
│                    │                    │
Fetch & Cache        Cache expires        Background revalidate
                     (still serves        New data cached
                      stale data)
```

### On-Demand Revalidation

#### revalidatePath()

Revalidate all data associated with a specific path.

```typescript
// app/actions.ts
'use server'

import { revalidatePath } from 'next/cache'

export async function updateUser() {
  // Update user in database...
  
  // Revalidate a specific page
  await revalidatePath('/users', 'page')
  
  // Revalidate a specific user page
  await revalidatePath('/users/123', 'page')
  
  // Revalidate a layout and all pages below it
  await revalidatePath('/', 'layout')
}
```

> **Next.js 16+**: `revalidatePath` requires a second argument.
> Use `"page"` for a single page, `"layout"` for layout and all nested pages.

#### revalidateTag()

Revalidate all fetches with a specific tag.

```typescript
// app/actions.ts
'use server'

import { revalidateTag } from 'next/cache'

export async function updateUser(userId: string) {
  // Update user in database...
  
  // Revalidate all fetches tagged with 'users'
  // Second argument is the profile: "max" uses stale-while-revalidate
  await revalidateTag('users', 'max')
  
  // Revalidate specific user's data
  await revalidateTag(`user-${userId}`, 'max')
}
```

> **Next.js 16+**: `revalidateTag` now requires a second argument (profile).
> Use `"max"` for stale-while-revalidate semantics (recommended).

## Practical Examples

### Example 1: Blog Posts (Time-Based)

```typescript
// app/blog/page.tsx
async function BlogPage() {
  // Revalidate blog posts every 5 minutes
  const posts = await fetch('https://api.example.com/posts', {
    next: { revalidate: 300 }
  }).then(res => res.json())

  return (
    <ul>
      {posts.map(post => (
        <li key={post.id}>{post.title}</li>
      ))}
    </ul>
  )
}
```

### Example 2: User Profile (Tag-Based)

```typescript
// app/profile/page.tsx
async function ProfilePage() {
  const user = await fetch('https://api.example.com/me', {
    next: { tags: ['user-profile'] }
  }).then(res => res.json())

  return <div>Welcome, {user.name}</div>
}

// app/actions.ts
'use server'

import { revalidateTag } from 'next/cache'

export async function updateProfile(formData: FormData) {
  // Update profile in database...
  
  // Invalidate the cached profile
  revalidateTag('user-profile')
}
```

### Example 3: E-commerce Product (Combined)

```typescript
// app/products/[id]/page.tsx
async function ProductPage({ params }: { params: { id: string } }) {
  // Product details - cache with tags for on-demand updates
  const product = await fetch(`https://api.example.com/products/${params.id}`, {
    next: { tags: ['products', `product-${params.id}`] }
  }).then(res => res.json())

  // Inventory - revalidate every 30 seconds (changes frequently)
  const inventory = await fetch(`https://api.example.com/inventory/${params.id}`, {
    next: { revalidate: 30 }
  }).then(res => res.json())

  // Reviews - no cache (user-generated, always fresh)
  const reviews = await fetch(`https://api.example.com/reviews/${params.id}`, {
    cache: 'no-store'
  }).then(res => res.json())

  return (
    <div>
      <h1>{product.name}</h1>
      <p>In stock: {inventory.quantity}</p>
      <Reviews data={reviews} />
    </div>
  )
}
```

## Data Cache vs Request Memoization

| Feature | Request Memoization | Data Cache |
|---------|---------------------|------------|
| **Duration** | Single render pass | Persistent across requests |
| **Scope** | React component tree | Next.js application |
| **Purpose** | Deduplicate during render | Cache for performance |
| **Survives refresh** | ❌ No | ✅ Yes |
| **Configuration** | Automatic | Explicit via fetch options |
| **Invalidation** | Automatic (render ends) | Manual or time-based |

### How They Work Together

```
┌─────────────────────────────────────────────────────────────────┐
│                    Single Page Render                            │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│   Component A                                                    │
│   fetch('/api/data') ──┐                                        │
│                        │                                         │
│   Component B          ├──▶ Request Memoization ──▶ Data Cache  │
│   fetch('/api/data') ──┤    (deduplicates)         (persists)   │
│                        │                                         │
│   Component C          │                                         │
│   fetch('/api/data') ──┘                                        │
│                                                                  │
│   Result: 1 deduplicated request, checked against Data Cache    │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

1. **Request Memoization** deduplicates identical fetches within a render
2. The single deduplicated request checks the **Data Cache**
3. If cached, returns immediately; if not, fetches and caches

## Route Segment Config

You can set default caching behavior for entire route segments:

```typescript
// app/dashboard/layout.tsx

// Force all fetches in this segment to be dynamic
export const dynamic = 'force-dynamic'

// Or set a default revalidation time
export const revalidate = 60 // seconds
```

### Config Options

```typescript
// No caching - always fresh
export const dynamic = 'force-dynamic'
export const revalidate = 0

// Maximum caching - cached until revalidated
export const dynamic = 'force-static'
export const revalidate = false

// Time-based default
export const revalidate = 3600 // 1 hour
```

## Common Patterns

### Pattern 1: Stale-While-Revalidate

```typescript
// Return stale data immediately, refresh in background
fetch(url, { next: { revalidate: 60 } })
```

### Pattern 2: Cache with Instant Updates

```typescript
// Cache indefinitely, but allow instant updates via tags
fetch(url, { next: { tags: ['my-data'] } })

// When data changes:
revalidateTag('my-data')
```

### Pattern 3: Hybrid Approach

```typescript
// Cache for quick reads, but ensure freshness within bounds
fetch(url, { 
  next: { 
    revalidate: 300,      // Refresh every 5 minutes
    tags: ['products']    // Also allow manual refresh
  } 
})
```

## Debugging Tips

### 1. Check Cache Status in Headers

In development, check response headers:
- `x-nextjs-cache: HIT` - Data came from cache
- `x-nextjs-cache: MISS` - Fresh fetch from source

### 2. Add Timestamps to Responses

```typescript
// In your API
return Response.json({
  data: actualData,
  cachedAt: new Date().toISOString()  // Shows when data was cached
})
```

### 3. Development vs Production

**Important**: Data Cache behavior differs between modes:

| Mode | Behavior |
|------|----------|
| Development (`next dev`) | Caching may be disabled or behave differently |
| Production (`next build && next start`) | Full caching as configured |

Always test caching in production mode:

```bash
npm run build && npm start
```

## Best Practices

### ✅ Do

```typescript
// Use tags for related data
fetch('/api/user', { next: { tags: ['user'] } })
fetch('/api/user/posts', { next: { tags: ['user', 'posts'] } })

// Set appropriate revalidation times
fetch('/api/news', { next: { revalidate: 300 } })  // 5 min for news
fetch('/api/config', { next: { revalidate: 3600 } }) // 1 hr for config
```

### ❌ Don't

```typescript
// Don't cache user-specific data globally
fetch('/api/user/private-data')  // Should use no-store or cookies

// Don't set very short revalidation times
fetch(url, { next: { revalidate: 1 } })  // Defeats the purpose

// Don't forget to revalidate after mutations
async function updateData() {
  await db.update(...)
  // ❌ Forgot to revalidateTag or revalidatePath!
}
```

## Server Actions and Data Cache

**Important**: Data Cache does NOT cache Server Action results. Server Actions are designed for mutations and always execute fresh.

### What's NOT Cached

```typescript
"use server"

export async function getUser() {
  // ❌ This action is ALWAYS executed fresh
  // The return value is NOT cached by Data Cache
  return await db.user.findUnique({ where: { id: 1 } })
}
```

Server Actions:
- Are designed for **mutations** (create, update, delete)
- Use **POST** requests under the hood
- Execute **every time** they're called
- Return values are **never cached**

### What IS Cached

`fetch` calls **inside** a Server Action still use the Data Cache:

```typescript
"use server"

export async function getDataWithFetch() {
  // ✅ This fetch IS cached (Data Cache applies)
  const res = await fetch('https://api.example.com/data', {
    next: { revalidate: 60 }
  })
  return res.json()
}
```

### Comparison Table

| Feature | Server Action Result | fetch() inside Action |
|---------|---------------------|----------------------|
| Data Cache | ❌ No | ✅ Yes |
| Request Memoization | ❌ No (uses POST) | ❌ No (not in render tree) |
| Executed on call | ✅ Always | Depends on cache settings |

### Best Practice: Read vs Write

Use the right tool for the job:

```typescript
// ✅ READ DATA: Use Server Components with fetch (cached)
async function UserProfile() {
  const res = await fetch('/api/user', {
    next: { tags: ['user'] }  // Data Cache applies!
  })
  const user = await res.json()
  return <div>{user.name}</div>
}

// ✅ WRITE DATA: Use Server Actions (not cached, then revalidate)
"use server"
export async function updateUser(formData: FormData) {
  await db.user.update(...)
  revalidateTag('user')  // Invalidate the cached data
}
```

**Rule of thumb**:
- **Read data** → Server Components with `fetch` (benefits from caching)
- **Write data** → Server Actions (always fresh, then revalidate)

## Summary

- **Data Cache** persists fetch results across requests and deployments
- Control with `cache: 'force-cache' | 'no-store'` or `next: { revalidate, tags }`
- **Time-based**: Auto-refresh after N seconds
- **Tag-based**: Manual refresh with `revalidateTag()`
- **Path-based**: Refresh everything at a path with `revalidatePath()`
- Works alongside Request Memoization (memoization deduplicates, then checks cache)
- **Server Actions**: Return values are NOT cached, but `fetch` inside them IS cached
- Test in production mode for accurate behavior

## Further Reading

- [Next.js Official Docs: Data Fetching](https://nextjs.org/docs/app/building-your-application/data-fetching)
- [Next.js Official Docs: Caching](https://nextjs.org/docs/app/building-your-application/caching)
- [Next.js Official Docs: revalidatePath](https://nextjs.org/docs/app/api-reference/functions/revalidatePath)
- [Next.js Official Docs: revalidateTag](https://nextjs.org/docs/app/api-reference/functions/revalidateTag)
