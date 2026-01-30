import Link from "next/link";

// This page is STATIC - rendered at build time
// No dynamic functions, no uncached fetches

export default function StaticPage() {
  // This timestamp is captured at BUILD TIME
  const buildTime = new Date().toISOString();
  const buildTimeFormatted = new Date().toLocaleTimeString();

  console.log(`[Static Page] Rendered at: ${buildTimeFormatted}`);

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

        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-blue-100 px-3 py-1 text-sm font-medium text-blue-800 dark:bg-blue-900 dark:text-blue-200">
          <span className="font-mono">○</span> Static Route
        </div>

        <h1 className="mb-4 text-3xl font-bold text-zinc-900 dark:text-zinc-100">
          Static Page
        </h1>

        {/* Timestamp Card */}
        <div className="mb-6 rounded-lg border border-blue-200 bg-blue-50 p-6 dark:border-blue-900 dark:bg-blue-950">
          <h2 className="mb-4 font-semibold text-blue-900 dark:text-blue-100">
            Build Timestamp
          </h2>
          <div className="rounded bg-white p-4 font-mono dark:bg-blue-900">
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              {buildTimeFormatted}
            </p>
            <p className="mt-1 text-xs text-blue-500 dark:text-blue-500">
              {buildTime}
            </p>
          </div>
          <p className="mt-4 text-sm text-blue-700 dark:text-blue-300">
            ☝️ This timestamp was captured at <strong>build time</strong>.
            Refresh the page - it will NOT change!
          </p>
        </div>

        {/* Explanation */}
        <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <h3 className="mb-2 font-semibold text-zinc-900 dark:text-zinc-100">
            Why is this static?
          </h3>
          <ul className="list-inside list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
            <li>No dynamic functions (cookies, headers, searchParams)</li>
            <li>No uncached fetch requests</li>
            <li>
              No{" "}
              <code className="bg-zinc-100 px-1 dark:bg-zinc-800">
                export const dynamic = &apos;force-dynamic&apos;
              </code>
            </li>
          </ul>

          <div className="mt-4 rounded bg-zinc-100 p-3 dark:bg-zinc-800">
            <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
              Code that makes this static:
            </p>
            <pre className="mt-2 text-xs text-zinc-600 dark:text-zinc-400">
              {`// No special config needed!
// Just avoid dynamic functions

export default function StaticPage() {
  const buildTime = new Date().toISOString()
  return <div>{buildTime}</div>
}`}
            </pre>
          </div>
        </div>

        {/* Test Instructions */}
        <div className="mt-6 rounded-lg border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900 dark:bg-emerald-950">
          <h3 className="mb-2 font-semibold text-emerald-800 dark:text-emerald-200">
            🧪 Test it:
          </h3>
          <ol className="list-inside list-decimal space-y-1 text-sm text-emerald-700 dark:text-emerald-300">
            <li>Note the timestamp above</li>
            <li>Refresh the page multiple times</li>
            <li>Timestamp stays the same (until you rebuild)</li>
            <li>Compare with the Dynamic route</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
