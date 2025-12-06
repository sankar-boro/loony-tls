import tls from "tls";
import fs from "fs";
import path from "path";

const options = {
  key: fs.readFileSync("./.local/server-key.pem"),
  cert: fs.readFileSync("./.local/server-cert.pem"),
  // For mutual TLS, you’d add:
  // requestCert: true,
  // ca: [fs.readFileSync(path.join(__dirname, 'client-cert.pem'))],
};

const server = tls.createServer(options, (socket) => {
  console.log("> Client connected");
  console.log("  Authorized:", socket.authorized);

  socket.setEncoding("utf8");

  // Send a welcome message
  socket.write("Hello from TLS server!\n");

  // Read data from client
  socket.on("data", (data) => {
    console.log("> From client:", data.trim());
    socket.write(`Server received: "${data.trim()}"\n`);
  });

  socket.on("end", () => {
    console.log("> Client disconnected");
  });
});

server.on("error", (err) => {
  console.error("Server error:", err);
});

server.listen(8443, () => {
  console.log("TLS server listening on port 8443");
});
