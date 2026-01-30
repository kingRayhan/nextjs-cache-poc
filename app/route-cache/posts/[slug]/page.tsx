import Link from "next/link";
import { notFound } from "next/navigation";

// Pre-generate these paths at build time
export function generateStaticParams() {
  return [
    { slug: "hello-world" },
    { slug: "nextjs-caching" },
    { slug: "react-server-components" },
  ];
}

// Allow other slugs to be rendered on-demand (set to false for 404)
export const dynamicParams = true;

// Simulated posts database
const posts: Record<string, { title: string; content: string }> = {
  "hello-world": {
    title: "Hello World",
    content:
      "Welcome to my blog! This is the first post demonstrating generateStaticParams.",
  },
  "nextjs-caching": {
    title: "Next.js Caching Guide",
    content:
      "Next.js has four main caching layers: Request Memoization, Data Cache, Full Route Cache, and Router Cache.",
  },
  "react-server-components": {
    title: "React Server Components",
    content:
      "Server Components allow you to render components on the server, reducing client-side JavaScript.",
  },
};

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts[slug];

  // Capture when this page was generated
  const generatedTime = new Date().toISOString();
  const generatedTimeFormatted = new Date().toLocaleTimeString();

  const isPreGenerated = [
    "hello-world",
    "nextjs-caching",
    "react-server-components",
  ].includes(slug);

  console.log(`[Post Page] Rendered "${slug}" at: ${generatedTimeFormatted}`);

  if (!post) {
    // For demo purposes, show a "not found" style page for unknown slugs
    return (
      <div className="min-h-screen bg-zinc-50 p-8 dark:bg-zinc-950">
        <div className="mx-auto max-w-2xl">
          <Link
            href="/route-cache/posts"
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
            Back to Posts
          </Link>

          <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-800 dark:bg-amber-900 dark:text-amber-200">
            <span className="font-mono">λ</span> Dynamic (not pre-generated)
          </div>

          <h1 className="mb-4 text-3xl font-bold text-zinc-900 dark:text-zinc-100">
            Unknown Post: {slug}
          </h1>

          <div className="rounded-lg border border-amber-200 bg-amber-50 p-6 dark:border-amber-900 dark:bg-amber-950">
            <p className="text-amber-800 dark:text-amber-200">
              This slug was <strong>not pre-generated</strong> with
              generateStaticParams.
            </p>
            <p className="mt-2 text-sm text-amber-700 dark:text-amber-300">
              Because <code>dynamicParams = true</code>, it was rendered
              on-demand at:
            </p>
            <p className="mt-2 font-mono text-lg font-bold text-amber-600 dark:text-amber-400">
              {generatedTimeFormatted}
            </p>
            <p className="mt-4 text-xs text-amber-600 dark:text-amber-400">
              If <code>dynamicParams = false</code>, this would return a 404
              instead.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 p-8 dark:bg-zinc-950">
      <div className="mx-auto max-w-2xl">
        <Link
          href="/route-cache/posts"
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
          Back to Posts
        </Link>

        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-purple-100 px-3 py-1 text-sm font-medium text-purple-800 dark:bg-purple-900 dark:text-purple-200">
          <span className="font-mono">●</span> Pre-generated (SSG)
        </div>

        <h1 className="mb-4 text-3xl font-bold text-zinc-900 dark:text-zinc-100">
          {post.title}
        </h1>

        {/* Content */}
        <div className="mb-6 rounded-lg border border-purple-200 bg-purple-50 p-6 dark:border-purple-900 dark:bg-purple-950">
          <p className="text-purple-900 dark:text-purple-100">{post.content}</p>
        </div>

        {/* Generation Info */}
        <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <h3 className="mb-2 font-semibold text-zinc-900 dark:text-zinc-100">
            Generation Info
          </h3>
          <div className="space-y-2 text-sm">
            <p className="text-zinc-600 dark:text-zinc-400">
              <strong>Slug:</strong> {slug}
            </p>
            <p className="text-zinc-600 dark:text-zinc-400">
              <strong>Pre-generated:</strong>{" "}
              <span
                className={isPreGenerated ? "text-green-600" : "text-amber-600"}
              >
                {isPreGenerated ? "Yes (at build time)" : "No (on-demand)"}
              </span>
            </p>
            <p className="text-zinc-600 dark:text-zinc-400">
              <strong>Generated at:</strong>{" "}
              <span className="font-mono">{generatedTimeFormatted}</span>
            </p>
          </div>
          <p className="mt-3 text-xs text-zinc-500">
            Refresh the page - the timestamp should stay the same (cached)!
          </p>
        </div>
      </div>
    </div>
  );
}
