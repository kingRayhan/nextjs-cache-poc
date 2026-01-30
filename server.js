// Simple API Server for caching demos
// Logs every request and adds timestamps to responses

const http = require("http");
const fs = require("fs");

const PORT = 3001;
const requestCounts = {};

// Load database
const db = JSON.parse(fs.readFileSync("./db.json", "utf-8"));

// Helper to send JSON response
function sendJson(res, data, endpoint) {
  requestCounts[endpoint] = (requestCounts[endpoint] || 0) + 1;

  const time = new Date().toLocaleTimeString();
  console.log(
    `\n🔴 [API HIT #${requestCounts[endpoint]}] GET ${endpoint} at ${time}`
  );

  const response = {
    ...data,
    _meta: {
      fetchedAt: new Date().toISOString(),
      fetchedAtFormatted: time,
      requestCount: requestCounts[endpoint],
      endpoint: endpoint,
    },
  };

  res.writeHead(200, {
    "Content-Type": "application/json",
    "Access-Control-Allow-Origin": "*",
  });
  res.end(JSON.stringify(response));
}

// Create server
const server = http.createServer((req, res) => {
  const url = new URL(req.url, `http://localhost:${PORT}`);
  const path = url.pathname;

  // Simulate network delay (50ms)
  setTimeout(() => {
    switch (path) {
      case "/user":
        sendJson(res, db.users[0], path);
        break;
      case "/users":
        sendJson(res, { users: db.users }, path);
        break;
      case "/posts":
        sendJson(res, { posts: db.posts }, path);
        break;
      case "/products":
        sendJson(res, { products: db.products }, path);
        break;
      case "/config":
        sendJson(res, db.config, path);
        break;
      case "/time":
        sendJson(
          res,
          {
            timestamp: new Date().toISOString(),
            time: new Date().toLocaleTimeString(),
            message: "Fresh timestamp from API server",
          },
          path
        );
        break;
      default:
        res.writeHead(404, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ error: "Not found" }));
    }
  }, 50);
});

server.listen(PORT, () => {
  console.log(`\n🚀 API Server running at http://localhost:${PORT}`);
  console.log(`\n📚 Available endpoints:`);
  console.log(`   GET /user      - Single user`);
  console.log(`   GET /users     - All users`);
  console.log(`   GET /posts     - All posts`);
  console.log(`   GET /products  - All products`);
  console.log(`   GET /config    - Site config`);
  console.log(`   GET /time      - Current timestamp`);
  console.log(`\n👀 Watch the terminal for API hits!\n`);
});
