// API that returns current timestamp
// Used to demonstrate Data Cache - if cached, timestamp will be stale

let requestCount = 0;

export async function GET() {
  requestCount++;
  const timestamp = new Date().toISOString();
  const time = new Date().toLocaleTimeString();

  console.log(`\n🔴 [API HIT #${requestCount}] /api/time called at ${time}`);
  console.log(`   Fresh data generated!\n`);

  // Simulate database delay
  await new Promise((resolve) => setTimeout(resolve, 50));

  return Response.json({
    timestamp,
    time,
    requestCount,
    message: "This is fresh data from the server",
  });
}
