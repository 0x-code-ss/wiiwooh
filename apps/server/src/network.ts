import os from "node:os";

const SKIP = /vethernet|wsl|docker|virtualbox|vmware|hyper-v|loopback/i;

export function getLanIp(): string {
  if (process.env.HOST_IP) return process.env.HOST_IP; // manual override

  const candidates: string[] = [];
  for (const [name, addrs] of Object.entries(os.networkInterfaces())) {
    if (SKIP.test(name)) continue;
    for (const a of addrs ?? []) {
      if (a.family === "IPv4" && !a.internal) candidates.push(a.address);
    }
  }
  return candidates[0] ?? "localhost";
}
