import type { WarnetNode } from "@/types";

interface NodeGridCardProps {
  readonly node: WarnetNode;
  readonly teamColor: string;
}

function formatTimestamp(ts: number): string {
  if (ts === 0) return "never";
  return new Date(ts * 1000).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

function extractNodeNumber(name: string): string {
  const parts = name.split("-");
  return parts.length >= 2 ? parts[1] : name;
}

export function NodeGridCard({ node, teamColor }: NodeGridCardProps) {
  const tipHeight =
    node.tips.length > 0 ? Math.max(...node.tips.map((t) => t.height)) : null;

  return (
    <div
      className={`relative rounded-lg border p-4 transition-colors ${
        node.reachable
          ? "border-zinc-700 bg-zinc-900"
          : "border-red-900/60 bg-red-950/30"
      }`}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="font-mono text-lg font-bold text-zinc-200">
          #{extractNodeNumber(node.name)}
        </span>
        <span
          className={`h-3 w-3 rounded-full ${
            node.reachable ? "bg-green-500" : "bg-red-500 animate-pulse"
          }`}
        />
      </div>

      <div
        className="mb-3 h-1 w-full rounded-full"
        style={{
          backgroundColor: node.reachable ? teamColor : "#7f1d1d",
          opacity: node.reachable ? 1 : 0.5,
        }}
      />

      <div className="space-y-1.5 text-xs">
        <div className="flex justify-between">
          <span className="text-zinc-500">status</span>
          <span
            className={
              node.reachable
                ? "font-medium text-green-400"
                : "font-medium text-red-400"
            }
          >
            {node.reachable ? "reachable" : "unreachable"}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-zinc-500">height</span>
          <span className="font-mono text-zinc-300">
            {tipHeight !== null ? tipHeight : "—"}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-zinc-500">version</span>
          <span className="max-w-[140px] truncate font-mono text-zinc-400">
            {node.version === "unknown" ? "—" : node.version}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-zinc-500">last seen</span>
          <span className="text-zinc-400">
            {formatTimestamp(node.last_changed_timestamp)}
          </span>
        </div>

        <div className="flex justify-between">
          <span className="text-zinc-500">impl</span>
          <span className="text-zinc-400">{node.implementation}</span>
        </div>
      </div>
    </div>
  );
}
