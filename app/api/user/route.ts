// This API route logs every time it's called
// Watch the terminal to see how many times the API is actually hit

let requestCount = 0;

export async function GET() {
  requestCount++;
  const timestamp = new Date().toISOString();

  // Log to terminal - this shows the ACTUAL API hits
  console.log(
    `\n🔴 [API HIT #${requestCount}] /api/user called at ${timestamp}`
  );
  console.log(`   This log means a REAL network request reached the server\n`);

  // Simulate some database delay
  await new Promise((resolve) => setTimeout(resolve, 100));

  return Response.json({
    id: 1,
    name: "John Doe",
    email: "john@example.com",
    role: "Admin",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=John",
    requestCount,
    timestamp,
  });
}
