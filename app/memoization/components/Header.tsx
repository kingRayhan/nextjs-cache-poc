// Server Component #1 - Fetches user data
async function Header() {
  console.log("📦 [Component] Header: Starting fetch...");

  const res = await fetch("http://localhost:3001/user", {
    cache: "no-store", // Disable data cache to focus on memoization
  });
  const data = await res.json();

  console.log("✅ [Component] Header: Got response");

  return (
    <div className="rounded-lg border border-blue-200 bg-blue-50 p-4 dark:border-blue-900 dark:bg-blue-950">
      <h3 className="mb-2 text-sm font-semibold text-blue-600 dark:text-blue-400">
        Component #1: Header
      </h3>
      <div className="flex items-center gap-3">
        <img
          src={data.avatar}
          alt={data.name}
          className="h-10 w-10 rounded-full bg-white"
        />
        <span className="font-medium text-blue-900 dark:text-blue-100">
          Welcome, {data.name}!
        </span>
      </div>
      <p className="mt-2 text-xs text-blue-600 dark:text-blue-400">
        API Request #{data._meta.requestCount} at{" "}
        {data._meta.fetchedAtFormatted}
      </p>
    </div>
  );
}

export default Header;
