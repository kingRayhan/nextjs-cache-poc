# Full Route Cache in Next.js

## Overview

The **Full Route Cache** is a server-side cache that stores the complete rendered output of routes - both the HTML and the React Server Component (RSC) Payload. This cache is populated at **build time** for static routes and serves pre-rendered content instantly without any server-side computation.

This is what makes Next.js static pages incredibly fast - the work is done once at build time, and every subsequent request receives the cached result.

## How It Works

```
┌─────────────────────────────────────────────────────────────────────────┐
│                         BUILD TIME                                       │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│   ┌─────────────┐      ┌──────────────────┐      ┌──────────────────┐   │
│   │   Route     │ ──▶  │  React Renders   │ ──▶  │  Full Route      │   │
│   │   /about    │      │  Components      │      │  Cache           │   │
│   └─────────────┘      └──────────────────┘      │  ┌────────────┐  │   │
│                                                   │  │ HTML       │  │   │
│                                                   │  │ RSC Payload│  │   │
│                                                   │  └────────────┘  │   │
│                                                   └──────────────────┘   │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────────────┐
│                         REQUEST TIME                                     │
├─────────────────────────────────────────────────────────────────────────┤
│                                                                          │
│   ┌─────────────┐      ┌──────────────────┐      ┌──────────────────┐   │
│   │   Request   │ ──▶  │  Full Route      │ ──▶  │  Instant         │   │
│   │   /about    │      │  Cache (HIT!)    │      │  Response        │   │
│   └─────────────┘      └──────────────────┘      └──────────────────┘   │
│                                                                          │
│   No server rendering needed! Pre-built content served directly.         │
│                                                                          │
└─────────────────────────────────────────────────────────────────────────┘
```

## Static vs Dynamic Routes

Next.js automatically determines whether a route is static or dynamic based on how it's built.

### Static Routes (Cached)

| Characteristic | Description |
|----------------|-------------|
| **When rendered** | Build time |
| **Full Route Cache** | ✅ Yes |
| **Performance** | Fastest - no server work |
| **Use case** | Content that rarely changes |

### Dynamic Routes (Not Cached)

| Characteristic | Description |
|----------------|-------------|
| **When rendered** | Every request |
| **Full Route Cache** | ❌ No |
| **Performance** | Slower - server renders each time |
| **Use case** | Personalized or real-time content |

## What Makes a Route Static?

A route is **static** (and uses Full Route Cache) when:

```typescript
// 1. No dynamic functions are used
// (cookies, headers, searchParams)

// 2. All data fetching is cached
async function Page() {
  // ✅ Cached fetch = static route
  const data = await fetch('https://api.example.com/data')
  return <div>{data}</div>
}

// 3. Explicit static configuration
export const dynamic = 'force-static'

// 4. Dynamic segments with generateStaticParams
// app/posts/[slug]/page.tsx
export async function generateStaticParams() {
  const posts = await getPosts()
  return posts.map((post) => ({ slug: post.slug }))
}
```

## What Makes a Route Dynamic?

A route becomes **dynamic** (opts out of Full Route Cache) when:

### 1. Using Dynamic Functions

```typescript
import { cookies, headers } from 'next/headers'

async function Page() {
  // ❌ Using cookies = dynamic
  const session = cookies().get('session')
  
  // ❌ Using headers = dynamic
  const userAgent = headers().get('user-agent')
  
  return <div>...</div>
}
```

### 2. Accessing searchParams

```typescript
// ❌ Using searchParams = dynamic
async function Page({ 
  searchParams 
}: { 
  searchParams: { query: string } 
}) {
  const query = searchParams.query
  return <div>Search: {query}</div>
}
```

### 3. Uncached Data Fetching

```typescript
async function Page() {
  // ❌ no-store = dynamic
  const data = await fetch('https://api.example.com/data', {
    cache: 'no-store'
  })
  return <div>{data}</div>
}
```

### 4. Explicit Dynamic Configuration

```typescript
// ❌ Force dynamic rendering
export const dynamic = 'force-dynamic'

async function Page() {
  return <div>Always rendered on request</div>
}
```

## Route Segment Configuration

Control caching behavior with these exports:

### dynamic

```typescript
// Force static generation (error if dynamic functions used)
export const dynamic = 'force-static'

// Force dynamic rendering (every request)
export const dynamic = 'force-dynamic'

// Auto-detect (default)
export const dynamic = 'auto'
```

### revalidate

```typescript
// Revalidate every 60 seconds
export const revalidate = 60

// Never revalidate (cache forever)
export const revalidate = false

// Always revalidate (same as force-dynamic)
export const revalidate = 0
```

## Revalidation Strategies

### Time-Based Revalidation (ISR)

Incremental Static Regeneration - rebuild static pages periodically.

```typescript
// app/blog/page.tsx

// Page is static but rebuilds every 60 seconds
export const revalidate = 60

async function BlogPage() {
  const posts = await fetch('https://api.example.com/posts')
  return <PostList posts={posts} />
}
```

How it works:
1. Page is pre-rendered at build time
2. Requests within 60s get cached version
3. After 60s, next request triggers background regeneration
4. New version is cached and served

```
Timeline:
───────────────────────────────────────────────────────────▶
│                    │                    │
t=0                  t=60s                t=61s (request)
│                    │                    │
Build & Cache        Stale period         Background rebuild
(static)             (still serves        New version cached
                      cached version)
```

### On-Demand Revalidation

Rebuild static pages when content changes.

```typescript
// app/actions.ts
'use server'

import { revalidatePath, revalidateTag } from 'next/cache'

export async function publishPost() {
  // Update database...
  
  // Rebuild the blog page
  revalidatePath('/blog')
  
  // Or rebuild all pages with a tag
  revalidateTag('posts')
}
```

## generateStaticParams

Pre-render dynamic route segments at build time.

```typescript
// app/posts/[slug]/page.tsx

// Generate static paths at build time
export async function generateStaticParams() {
  const posts = await fetch('https://api.example.com/posts')
    .then(res => res.json())
  
  // Return array of params to pre-render
  return posts.map((post) => ({
    slug: post.slug,
  }))
}

// Each generated path is fully cached
async function PostPage({ params }: { params: { slug: string } }) {
  const post = await fetch(`https://api.example.com/posts/${params.slug}`)
  return <article>{post.content}</article>
}
```

### With dynamicParams

```typescript
// app/posts/[slug]/page.tsx

export async function generateStaticParams() {
  return [{ slug: 'hello' }, { slug: 'world' }]
}

// Control behavior for non-generated params
export const dynamicParams = true  // Render on-demand (default)
export const dynamicParams = false // Return 404 for unknown slugs
```

## Full Route Cache vs Other Caches

```
┌────────────────────────────────────────────────────────────────────────┐
│                        Caching Layers                                   │
├────────────────────────────────────────────────────────────────────────┤
│                                                                         │
│  Request                                                                │
│     │                                                                   │
│     ▼                                                                   │
│  ┌─────────────────┐                                                   │
│  │  Router Cache   │  Client-side (browser)                            │
│  │  (Client)       │                                                   │
│  └────────┬────────┘                                                   │
│           │                                                             │
│           ▼                                                             │
│  ┌─────────────────┐                                                   │
│  │ Full Route      │  Pre-rendered HTML + RSC Payload                  │
│  │ Cache (Server)  │  ← THIS LAYER                                     │
│  └────────┬────────┘                                                   │
│           │ (if dynamic)                                                │
│           ▼                                                             │
│  ┌─────────────────┐                                                   │
│  │  Request        │  Deduplicates during render                       │
│  │  Memoization    │                                                   │
│  └────────┬────────┘                                                   │
│           │                                                             │
│           ▼                                                             │
│  ┌─────────────────┐                                                   │
│  │  Data Cache     │  Caches fetch responses                           │
│  └─────────────────┘                                                   │
│                                                                         │
└────────────────────────────────────────────────────────────────────────┘
```

### Comparison Table

| Cache | Location | Duration | Purpose |
|-------|----------|----------|---------|
| Router Cache | Client | Session | Fast navigation |
| Full Route Cache | Server | Persistent | Pre-rendered pages |
| Request Memoization | Server | Single render | Deduplicate requests |
| Data Cache | Server | Persistent | Cache fetch responses |

## Practical Examples

### Example 1: Marketing Pages (Static)

```typescript
// app/about/page.tsx

// Fully static - cached at build time
async function AboutPage() {
  const team = await fetch('https://api.example.com/team')
    .then(res => res.json())
  
  return (
    <div>
      <h1>About Us</h1>
      <TeamList members={team} />
    </div>
  )
}
```

### Example 2: Blog with ISR

```typescript
// app/blog/page.tsx

// Static with periodic updates
export const revalidate = 300 // 5 minutes

async function BlogPage() {
  const posts = await fetch('https://api.example.com/posts')
    .then(res => res.json())
  
  return <PostList posts={posts} />
}
```

### Example 3: Dashboard (Dynamic)

```typescript
// app/dashboard/page.tsx

import { cookies } from 'next/headers'

// Dynamic - renders every request
async function DashboardPage() {
  const session = cookies().get('session')
  const userData = await fetchUserData(session)
  
  return <Dashboard data={userData} />
}
```

### Example 4: Product Pages (Static with Fallback)

```typescript
// app/products/[id]/page.tsx

export async function generateStaticParams() {
  // Pre-render top 100 products
  const products = await fetch('https://api.example.com/products/top')
    .then(res => res.json())
  
  return products.map((p) => ({ id: p.id }))
}

// Allow other product IDs to be rendered on-demand
export const dynamicParams = true

async function ProductPage({ params }: { params: { id: string } }) {
  const product = await fetch(`https://api.example.com/products/${params.id}`)
  return <ProductDetails product={product} />
}
```

## Debugging

### Check Build Output

```bash
npm run build
```

Look for the route indicators:
- `○` (Static) - Pre-rendered as static HTML
- `●` (SSG) - Pre-rendered with `generateStaticParams`
- `λ` (Dynamic) - Server-rendered on demand
- `◐` (Partial) - Partially pre-rendered

### Example Build Output

```
Route (app)                    Size     First Load JS
┌ ○ /                          5.2 kB   92 kB
├ ○ /about                     1.2 kB   88 kB        ← Static
├ λ /dashboard                 3.1 kB   90 kB        ← Dynamic
├ ● /posts/[slug]              2.4 kB   89 kB        ← SSG
│   ├ /posts/hello
│   └ /posts/world
└ ○ /contact                   1.1 kB   88 kB        ← Static
```

## Common Pitfalls

### Accidental Dynamic Rendering

```typescript
// ❌ This makes the entire route dynamic!
async function Page() {
  const timestamp = new Date().toISOString()  // Dynamic!
  return <div>Built at: {timestamp}</div>
}

// ✅ Use a client component for dynamic UI
function Timestamp() {
  'use client'
  const [time, setTime] = useState('')
  useEffect(() => setTime(new Date().toISOString()), [])
  return <span>{time}</span>
}
```

### Forgetting generateStaticParams

```typescript
// ❌ Without generateStaticParams, every [id] is dynamic
// app/posts/[id]/page.tsx
async function PostPage({ params }) {
  return <Post id={params.id} />
}

// ✅ With generateStaticParams, specified paths are static
export async function generateStaticParams() {
  return [{ id: '1' }, { id: '2' }, { id: '3' }]
}
```

## Best Practices

### ✅ Do

```typescript
// Pre-render marketing/content pages
// app/pricing/page.tsx (static)

// Use ISR for frequently updated content
export const revalidate = 60

// Generate static params for known dynamic routes
export async function generateStaticParams() {
  return await getKnownPaths()
}

// Use on-demand revalidation for content updates
await revalidatePath('/blog')
```

### ❌ Don't

```typescript
// Don't use dynamic functions unnecessarily
const time = headers().get('date')  // Makes route dynamic!

// Don't set revalidate = 0 unless needed
export const revalidate = 0  // Same as force-dynamic

// Don't forget that searchParams makes routes dynamic
function Page({ searchParams }) {  // Dynamic!
```

## Summary

- **Full Route Cache** stores pre-rendered HTML + RSC Payload at build time
- **Static routes** are cached; **dynamic routes** render per request
- Routes become dynamic when using: `cookies()`, `headers()`, `searchParams`, `cache: 'no-store'`
- Use `generateStaticParams` to pre-render dynamic route segments
- Revalidate with time-based (`revalidate`) or on-demand (`revalidatePath`/`revalidateTag`)
- Check build output (`○`, `●`, `λ`) to verify route behavior
- Test with `npm run build && npm start` for production-accurate behavior

## Further Reading

- [Next.js Docs: Static and Dynamic Rendering](https://nextjs.org/docs/app/building-your-application/rendering/server-components#static-rendering-default)
- [Next.js Docs: generateStaticParams](https://nextjs.org/docs/app/api-reference/functions/generate-static-params)
- [Next.js Docs: Route Segment Config](https://nextjs.org/docs/app/api-reference/file-conventions/route-segment-config)
