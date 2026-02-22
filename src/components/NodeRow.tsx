import type { WarnetNode } from "@/types";

interface NodeRowProps {
  readonly node: WarnetNode;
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

export function NodeRow({ node }: NodeRowProps) {
  const tipHeight =
    node.tips.length > 0
      ? Math.max(...node.tips.map((t) => t.height))
      : null;

  return (
    <div className="flex items-center gap-3 rounded border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm">
      <span
        className={`h-2.5 w-2.5 shrink-0 rounded-full ${
          node.reachable ? "bg-green-500" : "bg-red-500"
        }`}
        title={node.reachable ? "Reachable" : "Unreachable"}
      />
      <span className="w-12 shrink-0 font-mono text-zinc-400">
        #{extractNodeNumber(node.name)}
      </span>
      <span className="min-w-0 flex-1 truncate font-mono text-zinc-300">
        {node.version === "unknown" ? "—" : node.version}
      </span>
      <span className="shrink-0 font-mono text-zinc-500">
        {tipHeight !== null ? `h:${tipHeight}` : "—"}
      </span>
      <span className="shrink-0 text-xs text-zinc-600">
        {formatTimestamp(node.last_changed_timestamp)}
      </span>
    </div>
  );
}
