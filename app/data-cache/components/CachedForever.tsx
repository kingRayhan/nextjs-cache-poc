// Component using force-cache (default) - cached indefinitely
async function CachedForever() {
  console.log("📦 [CachedForever] Fetching with force-cache...");

  const res = await fetch("http://localhost:3000/api/time", {
    cache: "force-cache", // This is the default - cache indefinitely
  });
  const data = await res.json();

  console.log("✅ [CachedForever] Got data from:", data.time);

  return (
    <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 dark:border-blue-900 dark:bg-blue-950">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="font-semibold text-blue-900 dark:text-blue-100">
          force-cache (Default)
        </h3>
        <code className="rounded bg-blue-200 px-2 py-0.5 text-xs dark:bg-blue-800">
          cache: &quot;force-cache&quot;
        </code>
      </div>
      <p className="mb-3 text-sm text-blue-700 dark:text-blue-300">
        Cached indefinitely until revalidated. Refresh the page - time stays the
        same!
      </p>
      <div className="rounded bg-white p-3 font-mono text-sm dark:bg-blue-900">
        <p className="text-blue-900 dark:text-blue-100">
          Time: <strong>{data.time}</strong>
        </p>
        <p className="text-blue-600 dark:text-blue-400">
          API Hit #{data.requestCount}
        </p>
      </div>
    </div>
  );
}

export default CachedForever;
