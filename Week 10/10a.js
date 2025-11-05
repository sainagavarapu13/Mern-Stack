
const http = require('http');

// Step 1: Create a web server
const server = http.createServer((req, res) => {
    console.log("Step 2: Received a request");

    // Step 3: Check the request URL
    if (req.url === "/") {
        console.log("Step 3a: Handling root request '/'");
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("Welcome! This is the home page.\nWorkflow:\n1. Server started\n2. Request received\n3. Response sent");
    } else if (req.url === "/about") {
        console.log("Step 3b: Handling '/about' request");
        res.writeHead(200, { "Content-Type": "text/plain" });
        res.end("This is the About page.\nCode workflow executed successfully.");
    } else {
        console.log("Step 3c: Handling unknown request");
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("404 Page Not Found");
    }

    console.log("Step 4: Response sent back to client");
});

// Step 5: Server starts listening on port 3000
server.listen(3000, () => {
    console.log("Step 1: Server is running at http://localhost:3000");
});
