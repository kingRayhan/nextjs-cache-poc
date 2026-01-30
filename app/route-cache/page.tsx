import Link from "next/link";

export default function RoutesCacheDemo() {
  return (
    <div className="min-h-screen bg-zinc-50 p-8 dark:bg-zinc-950">
      <div className="mx-auto max-w-2xl">
        <Link
          href="/"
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
          Back to Home
        </Link>

        <h1 className="mb-2 text-3xl font-bold text-zinc-900 dark:text-zinc-100">
          Full Route Cache Demo
        </h1>
        <p className="mb-8 text-zinc-600 dark:text-zinc-400">
          Compare static vs dynamic routes. Run{" "}
          <code className="rounded bg-zinc-200 px-1 py-0.5 text-sm dark:bg-zinc-800">
            npm run build && npm start
          </code>{" "}
          to see accurate caching behavior.
        </p>

        {/* Info Box */}
        <div className="mb-8 rounded-lg border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900 dark:bg-emerald-950">
          <h2 className="mb-2 font-semibold text-emerald-800 dark:text-emerald-200">
            🔍 How to test:
          </h2>
          <ol className="list-inside list-decimal space-y-1 text-sm text-emerald-700 dark:text-emerald-300">
            <li>
              Run{" "}
              <code className="bg-emerald-100 px-1 dark:bg-emerald-900">
                npm run build
              </code>{" "}
              - check the route indicators
            </li>
            <li>
              Run{" "}
              <code className="bg-emerald-100 px-1 dark:bg-emerald-900">
                npm start
              </code>{" "}
              - start production server
            </li>
            <li>Visit each demo page and refresh multiple times</li>
            <li>Compare timestamps: static stays same, dynamic updates</li>
          </ol>
        </div>

        {/* Demo Links */}
        <div className="space-y-4">
          {/* Static Route */}
          <Link
            href="/route-cache/static"
            className="block rounded-lg border border-blue-200 bg-blue-50 p-4 transition-all hover:border-blue-300 hover:shadow-md dark:border-blue-900 dark:bg-blue-950 dark:hover:border-blue-800"
          >
            <div className="mb-2 flex items-center justify-between">
              <h3 className="font-semibold text-blue-900 dark:text-blue-100">
                Static Route
              </h3>
              <span className="rounded bg-blue-200 px-2 py-0.5 text-xs font-medium text-blue-800 dark:bg-blue-800 dark:text-blue-200">
                ○ Static
              </span>
            </div>
            <p className="text-sm text-blue-700 dark:text-blue-300">
              Pre-rendered at build time. Timestamp never changes on refresh.
            </p>
            <code className="mt-2 block text-xs text-blue-600 dark:text-blue-400">
              /route-cache/static
            </code>
          </Link>

          {/* Dynamic Route */}
          <Link
            href="/route-cache/dynamic"
            className="block rounded-lg border border-red-200 bg-red-50 p-4 transition-all hover:border-red-300 hover:shadow-md dark:border-red-900 dark:bg-red-950 dark:hover:border-red-800"
          >
            <div className="mb-2 flex items-center justify-between">
              <h3 className="font-semibold text-red-900 dark:text-red-100">
                Dynamic Route
              </h3>
              <span className="rounded bg-red-200 px-2 py-0.5 text-xs font-medium text-red-800 dark:bg-red-800 dark:text-red-200">
                λ Dynamic
              </span>
            </div>
            <p className="text-sm text-red-700 dark:text-red-300">
              Rendered on every request. Timestamp updates on each refresh.
            </p>
            <code className="mt-2 block text-xs text-red-600 dark:text-red-400">
              /route-cache/dynamic (uses headers())
            </code>
          </Link>

          {/* ISR Route */}
          <Link
            href="/route-cache/isr"
            className="block rounded-lg border border-amber-200 bg-amber-50 p-4 transition-all hover:border-amber-300 hover:shadow-md dark:border-amber-900 dark:bg-amber-950 dark:hover:border-amber-800"
          >
            <div className="mb-2 flex items-center justify-between">
              <h3 className="font-semibold text-amber-900 dark:text-amber-100">
                ISR (Incremental Static Regeneration)
              </h3>
              <span className="rounded bg-amber-200 px-2 py-0.5 text-xs font-medium text-amber-800 dark:bg-amber-800 dark:text-amber-200">
                ○ Static + Revalidate
              </span>
            </div>
            <p className="text-sm text-amber-700 dark:text-amber-300">
              Static but revalidates every 10 seconds. Refresh after 10s to see
              update.
            </p>
            <code className="mt-2 block text-xs text-amber-600 dark:text-amber-400">
              export const revalidate = 10
            </code>
          </Link>

          {/* Static Params Route */}
          <Link
            href="/route-cache/posts"
            className="block rounded-lg border border-purple-200 bg-purple-50 p-4 transition-all hover:border-purple-300 hover:shadow-md dark:border-purple-900 dark:bg-purple-950 dark:hover:border-purple-800"
          >
            <div className="mb-2 flex items-center justify-between">
              <h3 className="font-semibold text-purple-900 dark:text-purple-100">
                generateStaticParams
              </h3>
              <span className="rounded bg-purple-200 px-2 py-0.5 text-xs font-medium text-purple-800 dark:bg-purple-800 dark:text-purple-200">
                ● SSG
              </span>
            </div>
            <p className="text-sm text-purple-700 dark:text-purple-300">
              Dynamic route [slug] pre-rendered for known paths at build time.
            </p>
            <code className="mt-2 block text-xs text-purple-600 dark:text-purple-400">
              /route-cache/posts/[slug]
            </code>
          </Link>
        </div>

        {/* Explanation */}
        <div className="mt-8 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="mb-3 font-semibold text-zinc-900 dark:text-zinc-100">
            💡 Build Output Indicators
          </h2>
          <div className="space-y-2 text-sm">
            <div className="flex items-center gap-3">
              <span className="w-6 text-center font-mono text-blue-600">○</span>
              <span className="text-zinc-600 dark:text-zinc-400">
                Static - Pre-rendered as static HTML
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-6 text-center font-mono text-purple-600">
                ●
              </span>
              <span className="text-zinc-600 dark:text-zinc-400">
                SSG - Pre-rendered with generateStaticParams
              </span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-6 text-center font-mono text-red-600">λ</span>
              <span className="text-zinc-600 dark:text-zinc-400">
                Dynamic - Server-rendered on demand
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
