import http from "http";
import fs from "fs";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "YOUR_RANDOM_STRING_HERE";
const PORT = Number(process.env.PORT || 8000);
const USERS_FILE = process.env.USERS_FILE || "./users.txt";

http
  .createServer((req, res) => {
    if (req.method === "POST" && req.url === "/users") {
      let body = "";
      req.on("data", (chunk) => {
        body += chunk;
      });

      req.on("end", () => {
        try {
          const { username, password } = JSON.parse(body);
          const users = fs.readFileSync(USERS_FILE, "utf-8").split("\n");

          const user = users.find((line) => {
            const [id, storedUsername, storedPassword] = line.split(",");
            return storedUsername === username && storedPassword === password;
          });

          if (!user) {
            res.writeHead(401, { "Content-Type": "text/plain" });
            res.end("Invalid username or password\n");
            return;
          }

          const [storedUsername] = user.split(",");
          const token = jwt.sign({ id: storedUsername }, JWT_SECRET, {
            expiresIn: "1h",
          });

          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ token }));
        } catch (err) {
          console.error(err);
          res.writeHead(500, { "Content-Type": "text/plain" });
          res.end("Server error\n");
        }
      });

      return;
    }

    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not found\n");
  })
  .listen(PORT);

console.log(`listening on port ${PORT}`);
