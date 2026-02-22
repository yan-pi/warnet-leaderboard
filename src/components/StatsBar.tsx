interface StatsBarProps {
  readonly latestTipHeight: number;
  readonly totalNodes: number;
  readonly reachableCount: number;
  readonly unreachableCount: number;
  readonly teamCount: number;
}

export function StatsBar({
  latestTipHeight,
  totalNodes,
  reachableCount,
  unreachableCount,
  teamCount,
}: StatsBarProps) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
      <StatCard label="Tip Height" value={latestTipHeight.toLocaleString()} />
      <StatCard label="Total Nodes" value={totalNodes.toString()} />
      <StatCard
        label="Reachable"
        value={reachableCount.toString()}
        valueColor="text-green-400"
      />
      <StatCard
        label="Unreachable"
        value={unreachableCount.toString()}
        valueColor="text-red-400"
      />
      <StatCard label="Teams" value={teamCount.toString()} />
    </div>
  );
}

function StatCard({
  label,
  value,
  valueColor = "text-white",
}: {
  readonly label: string;
  readonly value: string;
  readonly valueColor?: string;
}) {
  return (
    <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-4">
      <p className="text-xs uppercase tracking-wide text-zinc-500">{label}</p>
      <p className={`mt-1 text-2xl font-bold ${valueColor}`}>{value}</p>
    </div>
  );
}
