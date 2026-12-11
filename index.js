const http = require("node:http");

const server = http.createServer((req, res) => {
  res.setHeader("Content-Type", "application/json");

  if (req.url === "/" && req.method === "GET") {
    res.writeHead(200);
    res.end(JSON.stringify({ message: "Hello Avinash! Server is running." }));
  } else if (req.url === "/users" && req.method === "GET") {
    res.writeHead(200);
    res.end(
      JSON.stringify([
        { id: 1, name: "Avinash", role: "Software Engineer" },
        { id: 2, name: "Rahul", role: "Developer" },
      ])
    );
  } else {
    res.writeHead(404);
    res.end(JSON.stringify({ message: "Route not found" }));
  }
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});