import { QRCodeSVG } from "qrcode.react";

export default function JoinDock({ url, code }: { url: string | null; code: string | null }) {
  return (
    <div className="fixed bottom-8 right-8 flex items-center gap-5 rounded-2xl border border-white/8 bg-surface p-3 pr-6">
      <div className="rounded-lg bg-[#F4F6FA] p-2">
        {url ? <QRCodeSVG value={url} size={144} bgColor="#F4F6FA" level="M" /> : <div className="size-36" />}
      </div>
      <div>
        <div className="font-mono text-4xl font-bold tabular-nums tracking-[0.12em]">{code ?? "····"}</div>
        <div className="mt-1 text-sm text-muted">Scan to join</div>
      </div>
    </div>
  );
}
