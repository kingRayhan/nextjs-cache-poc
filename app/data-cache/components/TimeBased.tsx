// Component using time-based revalidation - refreshes every N seconds
async function TimeBased() {
  console.log("📦 [TimeBased] Fetching with revalidate: 10...");

  const res = await fetch("http://localhost:3001/time", {
    next: { revalidate: 10 }, // Revalidate every 10 seconds
  });
  const data = await res.json();

  console.log("✅ [TimeBased] Got data from:", data.time);

  return (
    <div className="rounded-lg border border-amber-200 bg-amber-50 p-4 dark:border-amber-900 dark:bg-amber-950">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="font-semibold text-amber-900 dark:text-amber-100">
          Time-Based Revalidation
        </h3>
        <code className="rounded bg-amber-200 px-2 py-0.5 text-xs dark:bg-amber-800">
          next: &#123; revalidate: 10 &#125;
        </code>
      </div>
      <p className="mb-3 text-sm text-amber-700 dark:text-amber-300">
        Cached for 10 seconds. Wait 10s, then refresh - time will update!
      </p>
      <div className="rounded bg-white p-3 font-mono text-sm dark:bg-amber-900">
        <p className="text-amber-900 dark:text-amber-100">
          Time: <strong>{data._meta.fetchedAtFormatted}</strong>
        </p>
        <p className="text-amber-600 dark:text-amber-400">
          API Hit #{data._meta.requestCount}
        </p>
      </div>
    </div>
  );
}

export default TimeBased;
