import Header from "./components/Header";
import Profile from "./components/Profile";
import Sidebar from "./components/Sidebar";

// Force dynamic rendering since we fetch from external API
export const dynamic = "force-dynamic";

export default function MemoizationDemo() {
  return (
    <div className="min-h-screen bg-zinc-50 p-8 dark:bg-zinc-950">
      <div className="mx-auto max-w-2xl">
        <h1 className="mb-2 text-3xl font-bold text-zinc-900 dark:text-zinc-100">
          Request Memoization Demo
        </h1>
        <p className="mb-8 text-zinc-600 dark:text-zinc-400">
          Three Server Components below each call{" "}
          <code className="rounded bg-zinc-200 px-1 py-0.5 text-sm dark:bg-zinc-800">
            fetch(&quot;/api/user&quot;)
          </code>{" "}
          independently. Check your terminal to see how many API calls are
          actually made!
        </p>

        {/* Info Box */}
        <div className="mb-8 rounded-lg border border-amber-200 bg-amber-50 p-4 dark:border-amber-900 dark:bg-amber-950">
          <h2 className="mb-2 font-semibold text-amber-800 dark:text-amber-200">
            🔍 What to observe:
          </h2>
          <ul className="list-inside list-disc space-y-1 text-sm text-amber-700 dark:text-amber-300">
            <li>
              All 3 components show the <strong>same</strong> request number and
              timestamp
            </li>
            <li>
              Terminal shows only <strong>ONE</strong> API hit log (🔴)
            </li>
            <li>This proves React memoized the duplicate requests!</li>
          </ul>
        </div>

        {/* Three components that all fetch the same data */}
        <div className="space-y-4">
          <Header />
          <Profile />
          <Sidebar />
        </div>

        {/* Explanation */}
        <div className="mt-8 rounded-lg border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900">
          <h2 className="mb-2 font-semibold text-zinc-900 dark:text-zinc-100">
            💡 How it works:
          </h2>
          <ol className="list-inside list-decimal space-y-2 text-sm text-zinc-600 dark:text-zinc-400">
            <li>
              <strong>Header</strong> component calls{" "}
              <code>fetch(&quot;/api/user&quot;)</code> → React makes the
              request
            </li>
            <li>
              <strong>Profile</strong> component calls{" "}
              <code>fetch(&quot;/api/user&quot;)</code> → React returns cached
              result
            </li>
            <li>
              <strong>Sidebar</strong> component calls{" "}
              <code>fetch(&quot;/api/user&quot;)</code> → React returns cached
              result
            </li>
            <li>After render completes, the memoization cache is cleared</li>
          </ol>
        </div>

        {/* Refresh hint */}
        <p className="mt-6 text-center text-sm text-zinc-500 dark:text-zinc-500">
          Refresh the page to see a new request (the counter will increment by 1
          each refresh)
        </p>
      </div>
    </div>
  );
}
