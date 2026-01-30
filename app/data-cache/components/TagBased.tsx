// Component using tag-based caching - revalidate on demand
async function TagBased() {
  console.log("📦 [TagBased] Fetching with tags: ['time-data']...");

  const res = await fetch("http://localhost:3001/time", {
    next: { tags: ["time-data"] }, // Tag for on-demand revalidation
  });
  const data = await res.json();

  console.log("✅ [TagBased] Got data from:", data.time);

  return (
    <div className="rounded-lg border border-purple-200 bg-purple-50 p-4 dark:border-purple-900 dark:bg-purple-950">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="font-semibold text-purple-900 dark:text-purple-100">
          Tag-Based Revalidation
        </h3>
        <code className="rounded bg-purple-200 px-2 py-0.5 text-xs dark:bg-purple-800">
          next: &#123; tags: [&quot;time-data&quot;] &#125;
        </code>
      </div>
      <p className="mb-3 text-sm text-purple-700 dark:text-purple-300">
        Cached until you call revalidateTag(&quot;time-data&quot;). Click the
        button below!
      </p>
      <div className="rounded bg-white p-3 font-mono text-sm dark:bg-purple-900">
        <p className="text-purple-900 dark:text-purple-100">
          Time: <strong>{data._meta.fetchedAtFormatted}</strong>
        </p>
        <p className="text-purple-600 dark:text-purple-400">
          API Hit #{data._meta.requestCount}
        </p>
      </div>
    </div>
  );
}

export default TagBased;
