// Component using no-store - never cached, always fresh
async function NoCache() {
  console.log("📦 [NoCache] Fetching with no-store...");

  const res = await fetch("http://localhost:3001/time", {
    cache: "no-store", // Never cache - always fetch fresh data
  });
  const data = await res.json();

  console.log("✅ [NoCache] Got data from:", data.time);

  return (
    <div className="rounded-lg border border-red-200 bg-red-50 p-4 dark:border-red-900 dark:bg-red-950">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="font-semibold text-red-900 dark:text-red-100">
          no-store (No Cache)
        </h3>
        <code className="rounded bg-red-200 px-2 py-0.5 text-xs dark:bg-red-800">
          cache: &quot;no-store&quot;
        </code>
      </div>
      <p className="mb-3 text-sm text-red-700 dark:text-red-300">
        Never cached. Refresh the page - time updates every time!
      </p>
      <div className="rounded bg-white p-3 font-mono text-sm dark:bg-red-900">
        <p className="text-red-900 dark:text-red-100">
          Time: <strong>{data._meta.fetchedAtFormatted}</strong>
        </p>
        <p className="text-red-600 dark:text-red-400">
          API Hit #{data._meta.requestCount}
        </p>
      </div>
    </div>
  );
}

export default NoCache;
