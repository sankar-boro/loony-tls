import tls from "tls";
import fs from "fs";
import path from "path";

const options = {
  host: "localhost",
  port: 8443,

  // Trust the server's self-signed cert:
  ca: [fs.readFileSync("./.local/server-cert.pem")],

  // If you want to *skip* verification (not recommended):
  // rejectUnauthorized: false
};

const socket = tls.connect(options, () => {
  console.log("> Connected to server");
  console.log("  Authorized:", socket.authorized);

  // Send a message once connected
  socket.write("Hello from TLS client!\n");
});

socket.setEncoding("utf8");

socket.on("data", (data) => {
  console.log("> From server:", data.trim());
});

socket.on("end", () => {
  console.log("> Disconnected from server");
});

socket.on("error", (err) => {
  console.error("Client error:", err);
});
