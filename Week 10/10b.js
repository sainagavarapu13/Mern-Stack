
const http = require("http");

const server = http.createServer((req, res) => {
  console.log("Client request received:", req.url);

  res.writeHead(200, { "Content-Type": "text/plain" });

  res.write("Hello! This is data sent from Node.js server over HTTP.\n");
  res.write("Request URL: " + req.url + "\n");
  res.write("Method: " + req.method + "\n");


  res.end("=== End of Response ===");
});

// Listen on port 3000
server.listen(3000, () => {
  console.log("Server running at http://localhost:3000/");
});