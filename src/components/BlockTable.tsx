import type { HeaderInfo } from "@/types";

interface BlockTableProps {
  readonly blocks: ReadonlyArray<HeaderInfo>;
}

function truncateHash(hash: string): string {
  return `${hash.slice(0, 8)}...${hash.slice(-8)}`;
}

function formatBlockTime(ts: number): string {
  return new Date(ts * 1000).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}

export function BlockTable({ blocks }: BlockTableProps) {
  const sorted = [...blocks].sort((a, b) => b.height - a.height);

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-zinc-800 text-xs uppercase tracking-wide text-zinc-500">
            <th className="px-3 py-2">Height</th>
            <th className="px-3 py-2">Hash</th>
            <th className="px-3 py-2">Nonce</th>
            <th className="px-3 py-2">Time</th>
            <th className="px-3 py-2">Miner</th>
          </tr>
        </thead>
        <tbody>
          {sorted.map((block) => (
            <tr
              key={block.hash}
              className="border-b border-zinc-800/50 hover:bg-zinc-800/30"
            >
              <td className="px-3 py-2 font-mono font-bold text-zinc-300">
                {block.height}
              </td>
              <td className="px-3 py-2 font-mono text-zinc-500">
                {truncateHash(block.hash)}
              </td>
              <td className="px-3 py-2 font-mono text-zinc-400">
                {block.nonce.toLocaleString()}
              </td>
              <td className="px-3 py-2 text-zinc-400">
                {formatBlockTime(block.time)}
              </td>
              <td className="px-3 py-2 text-zinc-400">
                {block.miner || "—"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
