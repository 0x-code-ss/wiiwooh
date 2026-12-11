import { useEffect, useState } from "react";

export type SlotPlayer = { id: string; name: string; color: string; ready: boolean };

const MOCK = new URLSearchParams(location.search).has("mock");
const MOCK_PLAYERS: SlotPlayer[] = [
  { id: "1", name: "Aviral", color: "#7C8CFF", ready: true },
  { id: "2", name: "Riya", color: "#F2A65A", ready: false },
];

export function useHostRoom() {
  const [ip, setIp] = useState<string | null>(null);
  const [code] = useState<string | null>(MOCK ? "W8K4" : null); // B3b: from socket
  const [players] = useState<SlotPlayer[]>(MOCK ? MOCK_PLAYERS : []); // B3b: from socket

  useEffect(() => {
    fetch("/api/network")
      .then((r) => r.json())
      .then((d: { ip: string }) => setIp(d.ip))
      .catch(() => setIp(location.hostname));
  }, []);

  const joinUrl = ip && code ? `https://${ip}:${location.port}/play?room=${code}` : null;
  return { code, joinUrl, players };
}
