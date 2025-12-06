import { X509Certificate } from "@peculiar/x509";
import * as fs from "fs";

const certPem = fs.readFileSync("./.local/server-cert.pem", "utf8");
const cert = new X509Certificate(certPem);

console.log("Subject:", cert.subject);
console.log("Issuer:", cert.issuer);
console.log("Valid From:", cert.notBefore);
console.log("Valid To:", cert.notAfter);
console.log("Public Key Algorithm:", cert.publicKey.algorithm.name);
