// Server Component #3 - Also fetches user data (same endpoint!)
async function Sidebar() {
  console.log("📦 [Component] Sidebar: Starting fetch...");

  const res = await fetch("http://localhost:3001/user", {
    cache: "no-store", // Disable data cache to focus on memoization
  });
  const data = await res.json();

  console.log("✅ [Component] Sidebar: Got response");

  return (
    <div className="rounded-lg border border-purple-200 bg-purple-50 p-4 dark:border-purple-900 dark:bg-purple-950">
      <h3 className="mb-2 text-sm font-semibold text-purple-600 dark:text-purple-400">
        Component #3: Sidebar
      </h3>
      <div className="flex items-center gap-2">
        <span className="rounded-full bg-purple-200 px-2 py-1 text-xs font-medium text-purple-800 dark:bg-purple-800 dark:text-purple-200">
          {data.role}
        </span>
        <span className="text-purple-900 dark:text-purple-100">
          {data.name}
        </span>
      </div>
      <p className="mt-2 text-xs text-purple-600 dark:text-purple-400">
        API Request #{data._meta.requestCount} at{" "}
        {data._meta.fetchedAtFormatted}
      </p>
    </div>
  );
}

export default Sidebar;
