import Link from "next/link";

// ISR - Incremental Static Regeneration
// Static page that revalidates every 10 seconds
export const revalidate = 10;

export default function ISRPage() {
  // This timestamp is captured at build time OR revalidation time
  const generatedTime = new Date().toISOString();
  const generatedTimeFormatted = new Date().toLocaleTimeString();

  console.log(`[ISR Page] Generated at: ${generatedTimeFormatted}`);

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

        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-amber-100 px-3 py-1 text-sm font-medium text-amber-800 dark:bg-amber-900 dark:text-amber-200">
          <span className="font-mono">○</span> ISR (revalidate: 10)
        </div>

        <h1 className="mb-4 text-3xl font-bold text-zinc-900 dark:text-zinc-100">
          Incremental Static Regeneration
        </h1>

        {/* Timestamp Card */}
        <div className="mb-6 rounded-lg border border-amber-200 bg-amber-50 p-6 dark:border-amber-900 dark:bg-amber-950">
          <h2 className="mb-4 font-semibold text-amber-900 dark:text-amber-100">
            Generated Timestamp
          </h2>
          <div className="rounded bg-white p-4 font-mono dark:bg-amber-900">
            <p className="text-2xl font-bold text-amber-600 dark:text-amber-400">
              {generatedTimeFormatted}
            </p>
            <p className="mt-1 text-xs text-amber-500 dark:text-amber-500">
              {generatedTime}
            </p>
          </div>
          <p className="mt-4 text-sm text-amber-700 dark:text-amber-300">
            ☝️ This page revalidates every <strong>10 seconds</strong>. Wait
            10s, then refresh to see the timestamp update!
          </p>
        </div>

        {/* How ISR Works */}
        <div className="mb-6 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <h3 className="mb-3 font-semibold text-zinc-900 dark:text-zinc-100">
            How ISR Works
          </h3>
          <div className="space-y-3 text-sm">
            <div className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-100 text-xs font-bold text-amber-800 dark:bg-amber-900 dark:text-amber-200">
                1
              </span>
              <p className="text-zinc-600 dark:text-zinc-400">
                Page is pre-rendered at <strong>build time</strong> (static)
              </p>
            </div>
            <div className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-100 text-xs font-bold text-amber-800 dark:bg-amber-900 dark:text-amber-200">
                2
              </span>
              <p className="text-zinc-600 dark:text-zinc-400">
                Requests within 10s get the <strong>cached version</strong>
              </p>
            </div>
            <div className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-100 text-xs font-bold text-amber-800 dark:bg-amber-900 dark:text-amber-200">
                3
              </span>
              <p className="text-zinc-600 dark:text-zinc-400">
                After 10s, next request triggers{" "}
                <strong>background regeneration</strong>
              </p>
            </div>
            <div className="flex gap-3">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-amber-100 text-xs font-bold text-amber-800 dark:bg-amber-900 dark:text-amber-200">
                4
              </span>
              <p className="text-zinc-600 dark:text-zinc-400">
                Subsequent requests get the <strong>fresh version</strong>
              </p>
            </div>
          </div>
        </div>

        {/* Code Example */}
        <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <h3 className="mb-2 font-semibold text-zinc-900 dark:text-zinc-100">
            Code
          </h3>
          <div className="rounded bg-zinc-100 p-3 dark:bg-zinc-800">
            <pre className="text-xs text-zinc-600 dark:text-zinc-400">
              {`// Just add this export to any page!
export const revalidate = 10 // seconds

export default function ISRPage() {
  const time = new Date().toISOString()
  return <div>Generated: {time}</div>
}`}
            </pre>
          </div>
        </div>

        {/* Timeline Visualization */}
        <div className="mt-6 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <h3 className="mb-3 font-semibold text-zinc-900 dark:text-zinc-100">
            Timeline
          </h3>
          <div className="overflow-x-auto">
            <pre className="text-xs text-zinc-600 dark:text-zinc-400">
              {`Request Timeline:
─────────────────────────────────────────────────────▶
│           │           │           │
t=0         t=5s        t=10s       t=11s (request)
│           │           │           │
Build       Cached      Stale       Background
(static)    (fast!)     period      regeneration
                        starts      ↓
                                    New version cached`}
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
            <li>Refresh immediately - timestamp stays the same</li>
            <li>Wait 10+ seconds</li>
            <li>
              Refresh - timestamp may still be old (stale-while-revalidate)
            </li>
            <li>Refresh again - new timestamp appears!</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
