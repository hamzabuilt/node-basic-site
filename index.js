const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
  let filePath = "";
  let statusCode = 200;

  if (req.url === "/") {
    filePath = "./index.html";
  } else if (req.url === "/about") {
    filePath = "./about.html";
  } else if (req.url === "/contact-me") {
    filePath = "./contact-me.html";
  } else {
    filePath = "./404.html";
    statusCode = 404;
  }

  fs.readFile(filePath, (err, data) => {
    if (err) {
      res.writeHead(500, { "Content-Type": "text/plain" });
      res.end("500 - Internal Server Error");
    } else {
      res.writeHead(statusCode, { "Content-Type": "text/html" });
      res.end(data);
    }
  });
});

server.listen(8080, () => {
  console.log("Server is running at http://localhost:8080");
});
