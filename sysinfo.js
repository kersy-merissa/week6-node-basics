import os from "node:os";

console.log("Platform:", os.platform());
console.log("CPUs:", os.cpus().length);
console.log("Free memory (MB):", Math.round(os.freemem() / 1024 / 1024));
console.log("Home directory:", os.homedir());
console.log("Node version:", process.version);
