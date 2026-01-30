import Link from "next/link";

const demos = [
  {
    title: "Request Memoization",
    description:
      "See how React automatically deduplicates identical fetch requests during a single render pass.",
    href: "/memoization",
    status: "ready",
    color: "blue",
  },
  {
    title: "Data Cache",
    description:
      "Learn how Next.js caches fetch responses persistently across requests and deployments.",
    href: "/data-cache",
    status: "ready",
    color: "green",
  },
  {
    title: "Full Route Cache",
    description:
      "Understand how Next.js caches rendered HTML and RSC payload for static routes.",
    href: "/route-cache",
    status: "coming",
    color: "purple",
  },
  {
    title: "Router Cache",
    description:
      "Explore the client-side cache that stores visited routes for instant navigation.",
    href: "/router-cache",
    status: "coming",
    color: "amber",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950">
      <main className="mx-auto max-w-3xl px-6 py-16">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
            Next.js Caching
          </h1>
          <p className="mt-3 text-lg text-zinc-600 dark:text-zinc-400">
            Interactive demos to understand Next.js caching strategies
          </p>
        </div>

        {/* Demo Cards */}
        <div className="grid gap-4">
          {demos.map((demo) => (
            <Link
              key={demo.href}
              href={demo.status === "ready" ? demo.href : "#"}
              className={`group relative block rounded-xl border p-6 transition-all ${
                demo.status === "ready"
                  ? "border-zinc-200 bg-white hover:border-zinc-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:hover:border-zinc-700"
                  : "cursor-not-allowed border-zinc-100 bg-zinc-50 opacity-60 dark:border-zinc-900 dark:bg-zinc-950"
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
                    {demo.title}
                  </h2>
                  <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                    {demo.description}
                  </p>
                </div>
                <span
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${
                    demo.status === "ready"
                      ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                      : "bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-500"
                  }`}
                >
                  {demo.status === "ready" ? "Ready" : "Coming Soon"}
                </span>
              </div>
              {demo.status === "ready" && (
                <div className="mt-4 flex items-center text-sm font-medium text-blue-600 dark:text-blue-400">
                  View Demo
                  <svg
                    className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>
              )}
            </Link>
          ))}
        </div>

        {/* Footer */}
        <div className="mt-12 rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-900">
          <h3 className="font-semibold text-zinc-900 dark:text-zinc-100">
            Documentation
          </h3>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Check the{" "}
            <code className="rounded bg-zinc-100 px-1.5 py-0.5 text-zinc-800 dark:bg-zinc-800 dark:text-zinc-200">
              /docs
            </code>{" "}
            folder for detailed explanations of each caching strategy.
          </p>
          <a
            href="https://nextjs.org/docs/app/building-your-application/caching"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-3 inline-flex items-center text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            Official Next.js Caching Docs
            <svg
              className="ml-1 h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
        </div>
      </main>
    </div>
  );
}
