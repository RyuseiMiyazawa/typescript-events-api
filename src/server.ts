import http from "node:http";

export function createServer() {
  return http.createServer((req, res) => {
    if (req.url === "/health") {
      res.writeHead(200, { "Content-Type": "text/plain" });
      res.end("ok");
      return;
    }

    if (req.url === "/events") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify([
        { id: 1, name: "deploy", status: "done" },
        { id: 2, name: "demo", status: "planned" }
      ]));
      return;
    }

    res.writeHead(404);
    res.end();
  });
}
