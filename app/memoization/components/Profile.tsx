// Server Component #2 - Also fetches user data (same endpoint!)
async function Profile() {
  console.log("📦 [Component] Profile: Starting fetch...");

  const res = await fetch("http://localhost:3000/api/user", {
    cache: "no-store", // Disable data cache to focus on memoization
  });
  const user = await res.json();

  console.log("✅ [Component] Profile: Got response");

  return (
    <div className="rounded-lg border border-green-200 bg-green-50 p-4 dark:border-green-900 dark:bg-green-950">
      <h3 className="mb-2 text-sm font-semibold text-green-600 dark:text-green-400">
        Component #2: Profile
      </h3>
      <div className="space-y-1">
        <p className="text-green-900 dark:text-green-100">
          <span className="font-medium">Name:</span> {user.name}
        </p>
        <p className="text-green-900 dark:text-green-100">
          <span className="font-medium">Email:</span> {user.email}
        </p>
      </div>
      <p className="mt-2 text-xs text-green-600 dark:text-green-400">
        API Request #{user.requestCount} at {user.timestamp}
      </p>
    </div>
  );
}

export default Profile;
