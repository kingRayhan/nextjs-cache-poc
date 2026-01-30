import Link from "next/link";
import { headers } from "next/headers";

// This page is DYNAMIC - rendered on every request
// Using headers() makes it dynamic

export default async function DynamicPage() {
  // Using headers() opts out of Full Route Cache
  const headersList = await headers();
  const userAgent = headersList.get("user-agent") || "Unknown";

  // This timestamp is captured on EVERY REQUEST
  const requestTime = new Date().toISOString();
  const requestTimeFormatted = new Date().toLocaleTimeString();

  console.log(`[Dynamic Page] Rendered at: ${requestTimeFormatted}`);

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

        <div className="mb-6 inline-flex items-center gap-2 rounded-full bg-red-100 px-3 py-1 text-sm font-medium text-red-800 dark:bg-red-900 dark:text-red-200">
          <span className="font-mono">λ</span> Dynamic Route
        </div>

        <h1 className="mb-4 text-3xl font-bold text-zinc-900 dark:text-zinc-100">
          Dynamic Page
        </h1>

        {/* Timestamp Card */}
        <div className="mb-6 rounded-lg border border-red-200 bg-red-50 p-6 dark:border-red-900 dark:bg-red-950">
          <h2 className="mb-4 font-semibold text-red-900 dark:text-red-100">
            Request Timestamp
          </h2>
          <div className="rounded bg-white p-4 font-mono dark:bg-red-900">
            <p className="text-2xl font-bold text-red-600 dark:text-red-400">
              {requestTimeFormatted}
            </p>
            <p className="mt-1 text-xs text-red-500 dark:text-red-500">
              {requestTime}
            </p>
          </div>
          <p className="mt-4 text-sm text-red-700 dark:text-red-300">
            ☝️ This timestamp is captured on <strong>every request</strong>.
            Refresh the page - it WILL change!
          </p>
        </div>

        {/* User Agent */}
        <div className="mb-6 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <h3 className="mb-2 font-semibold text-zinc-900 dark:text-zinc-100">
            Request Headers (User-Agent)
          </h3>
          <p className="break-all rounded bg-zinc-100 p-2 text-xs text-zinc-600 dark:bg-zinc-800 dark:text-zinc-400">
            {userAgent}
          </p>
          <p className="mt-2 text-xs text-zinc-500">
            Using <code>headers()</code> is what makes this route dynamic.
          </p>
        </div>

        {/* Explanation */}
        <div className="rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <h3 className="mb-2 font-semibold text-zinc-900 dark:text-zinc-100">
            Why is this dynamic?
          </h3>
          <ul className="list-inside list-disc space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
            <li>
              Uses{" "}
              <code className="bg-zinc-100 px-1 dark:bg-zinc-800">
                headers()
              </code>{" "}
              - a dynamic function
            </li>
            <li>Headers are different for each request</li>
            <li>Cannot be pre-rendered at build time</li>
          </ul>

          <div className="mt-4 rounded bg-zinc-100 p-3 dark:bg-zinc-800">
            <p className="text-xs font-medium text-zinc-700 dark:text-zinc-300">
              Code that makes this dynamic:
            </p>
            <pre className="mt-2 text-xs text-zinc-600 dark:text-zinc-400">
              {`import { headers } from "next/headers"

export default async function DynamicPage() {
  // This single line makes the route dynamic!
  const headersList = await headers()
  const userAgent = headersList.get("user-agent")
  
  return <div>{userAgent}</div>
}`}
            </pre>
          </div>
        </div>

        {/* Other ways to make dynamic */}
        <div className="mt-6 rounded-lg border border-amber-200 bg-amber-50 p-4 dark:border-amber-900 dark:bg-amber-950">
          <h3 className="mb-2 font-semibold text-amber-800 dark:text-amber-200">
            Other ways to make a route dynamic:
          </h3>
          <ul className="list-inside list-disc space-y-1 text-sm text-amber-700 dark:text-amber-300">
            <li>
              <code className="bg-amber-100 px-1 dark:bg-amber-900">
                cookies()
              </code>
            </li>
            <li>
              <code className="bg-amber-100 px-1 dark:bg-amber-900">
                searchParams
              </code>{" "}
              prop
            </li>
            <li>
              <code className="bg-amber-100 px-1 dark:bg-amber-900">
                fetch(url, &#123; cache: &apos;no-store&apos; &#125;)
              </code>
            </li>
            <li>
              <code className="bg-amber-100 px-1 dark:bg-amber-900">
                export const dynamic = &apos;force-dynamic&apos;
              </code>
            </li>
          </ul>
        </div>

        {/* Test Instructions */}
        <div className="mt-6 rounded-lg border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900 dark:bg-emerald-950">
          <h3 className="mb-2 font-semibold text-emerald-800 dark:text-emerald-200">
            🧪 Test it:
          </h3>
          <ol className="list-inside list-decimal space-y-1 text-sm text-emerald-700 dark:text-emerald-300">
            <li>Note the timestamp above</li>
            <li>Refresh the page</li>
            <li>Timestamp changes every time!</li>
            <li>Compare with the Static route</li>
          </ol>
        </div>
      </div>
    </div>
  );
}
