import Link from "next/link";
import CachedForever from "./components/CachedForever";
import NoCache from "./components/NoCache";
import TimeBased from "./components/TimeBased";
import TagBased from "./components/TagBased";
import RevalidateButtons from "./components/RevalidateButtons";

export default function DataCacheDemo() {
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
          Data Cache Demo
        </h1>
        <p className="mb-8 text-zinc-600 dark:text-zinc-400">
          Compare different caching strategies. Each component fetches from{" "}
          <code className="rounded bg-zinc-200 px-1 py-0.5 text-sm dark:bg-zinc-800">
            /api/time
          </code>{" "}
          with different cache options.
        </p>

        {/* Info Box */}
        <div className="mb-8 rounded-lg border border-emerald-200 bg-emerald-50 p-4 dark:border-emerald-900 dark:bg-emerald-950">
          <h2 className="mb-2 font-semibold text-emerald-800 dark:text-emerald-200">
            🔍 How to test:
          </h2>
          <ol className="list-inside list-decimal space-y-1 text-sm text-emerald-700 dark:text-emerald-300">
            <li>
              <strong>Refresh the page</strong> multiple times
            </li>
            <li>Compare the timestamps across components</li>
            <li>
              <strong>force-cache</strong>: Time stays the same
            </li>
            <li>
              <strong>no-store</strong>: Time updates every refresh
            </li>
            <li>
              <strong>revalidate: 10</strong>: Time updates after 10 seconds
            </li>
            <li>
              <strong>tags</strong>: Time updates when you click the revalidate
              button
            </li>
          </ol>
        </div>

        {/* Demo Components */}
        <div className="space-y-4">
          <CachedForever />
          <NoCache />
          <TimeBased />
          <TagBased />
        </div>

        {/* Revalidation Controls */}
        <div className="mt-8 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="mb-3 font-semibold text-zinc-900 dark:text-zinc-100">
            On-Demand Revalidation
          </h2>
          <p className="mb-4 text-sm text-zinc-600 dark:text-zinc-400">
            Click these buttons to manually invalidate the cache, then refresh
            to see fresh data:
          </p>
          <RevalidateButtons />
        </div>

        {/* Explanation */}
        <div className="mt-8 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="mb-3 font-semibold text-zinc-900 dark:text-zinc-100">
            💡 Data Cache vs Request Memoization
          </h2>
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b dark:border-zinc-700">
                <th className="pb-2 text-left font-medium text-zinc-900 dark:text-zinc-100">
                  Feature
                </th>
                <th className="pb-2 text-left font-medium text-zinc-900 dark:text-zinc-100">
                  Request Memo
                </th>
                <th className="pb-2 text-left font-medium text-zinc-900 dark:text-zinc-100">
                  Data Cache
                </th>
              </tr>
            </thead>
            <tbody className="text-zinc-600 dark:text-zinc-400">
              <tr className="border-b dark:border-zinc-800">
                <td className="py-2">Duration</td>
                <td className="py-2">Single render</td>
                <td className="py-2">Persistent</td>
              </tr>
              <tr className="border-b dark:border-zinc-800">
                <td className="py-2">Scope</td>
                <td className="py-2">React tree</td>
                <td className="py-2">All requests</td>
              </tr>
              <tr>
                <td className="py-2">Control</td>
                <td className="py-2">Automatic</td>
                <td className="py-2">Configurable</td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Note about dev mode */}
        <p className="mt-6 text-center text-sm text-zinc-500">
          Note: In development mode, caching behavior may differ. Build and run
          in production for accurate testing.
        </p>
      </div>
    </div>
  );
}
