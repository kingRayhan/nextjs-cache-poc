import Link from "next/link";

// List of pre-generated posts
const posts = [
  { slug: "hello-world", title: "Hello World", excerpt: "Welcome to my blog!" },
  {
    slug: "nextjs-caching",
    title: "Next.js Caching Guide",
    excerpt: "Learn about caching strategies.",
  },
  {
    slug: "react-server-components",
    title: "React Server Components",
    excerpt: "The future of React.",
  },
];

export default function PostsListPage() {
  return (
    <div className="min-h-screen bg-zinc-50 p-8 dark:bg-zinc-950">
      <div className="mx-auto max-w-2xl">
        <Link
          href="/route-cache"
          className="mb-6 inline-flex items-center text-sm text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300"
        >
          <svg
            className="mr-1 h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Back to Full Route Cache Demo
        </Link>

        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-purple-100 px-3 py-1 text-sm font-medium text-purple-800 dark:bg-purple-900 dark:text-purple-200">
          <span className="font-mono">●</span> generateStaticParams
        </div>

        <h1 className="mb-4 text-3xl font-bold text-zinc-900 dark:text-zinc-100">
          Blog Posts
        </h1>

        <p className="mb-6 text-zinc-600 dark:text-zinc-400">
          These posts use{" "}
          <code className="rounded bg-zinc-200 px-1 dark:bg-zinc-800">
            generateStaticParams
          </code>{" "}
          to pre-render dynamic routes at build time.
        </p>

        {/* Posts List */}
        <div className="space-y-4">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/route-cache/posts/${post.slug}`}
              className="block rounded-lg border border-purple-200 bg-purple-50 p-4 transition-all hover:border-purple-300 hover:shadow-md dark:border-purple-900 dark:bg-purple-950 dark:hover:border-purple-800"
            >
              <h2 className="font-semibold text-purple-900 dark:text-purple-100">
                {post.title}
              </h2>
              <p className="mt-1 text-sm text-purple-700 dark:text-purple-300">
                {post.excerpt}
              </p>
              <p className="mt-2 text-xs text-purple-500">
                /route-cache/posts/{post.slug}
              </p>
            </Link>
          ))}
        </div>

        {/* Unknown Post Link */}
        <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-4 dark:border-amber-900 dark:bg-amber-950">
          <h3 className="mb-2 font-semibold text-amber-800 dark:text-amber-200">
            Try an unknown slug:
          </h3>
          <Link
            href="/route-cache/posts/unknown-post"
            className="text-sm text-amber-700 underline hover:text-amber-900 dark:text-amber-300 dark:hover:text-amber-100"
          >
            /route-cache/posts/unknown-post
          </Link>
          <p className="mt-2 text-xs text-amber-600 dark:text-amber-400">
            With <code>dynamicParams = true</code> (default), unknown slugs are
            rendered on-demand. With <code>dynamicParams = false</code>, they
            return 404.
          </p>
        </div>

        {/* Code Example */}
        <div className="mt-6 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <h3 className="mb-2 font-semibold text-zinc-900 dark:text-zinc-100">
            How it works
          </h3>
          <div className="rounded bg-zinc-100 p-3 dark:bg-zinc-800">
            <pre className="text-xs text-zinc-600 dark:text-zinc-400">
              {`// app/route-cache/posts/[slug]/page.tsx

// Pre-generate these paths at build time
export function generateStaticParams() {
  return [
    { slug: 'hello-world' },
    { slug: 'nextjs-caching' },
    { slug: 'react-server-components' },
  ]
}

// Allow other slugs to be rendered on-demand
export const dynamicParams = true

export default function PostPage({ params }) {
  return <Post slug={params.slug} />
}`}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
}
