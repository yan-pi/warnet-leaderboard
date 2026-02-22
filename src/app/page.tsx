import { fetchNodeData, groupNodesByTeam, getSpecialNodes } from "@/lib/api";
import { AutoRefresh } from "@/components/AutoRefresh";
import { StatsBar } from "@/components/StatsBar";
import { TeamCard } from "@/components/TeamCard";
import { BlockTable } from "@/components/BlockTable";

export const revalidate = 10;

export default async function Home() {
  const { data } = await fetchNodeData();
  const teams = groupNodesByTeam(data.nodes);
  const specialNodes = getSpecialNodes(data.nodes);

  const totalNodes = data.nodes.length;
  const reachableCount = data.nodes.filter((n) => n.reachable).length;
  const unreachableCount = totalNodes - reachableCount;

  return (
    <>
      <AutoRefresh />
      <div className="mx-auto max-w-6xl px-4 py-8">
        <header className="mb-8">
          <h1 className="text-3xl font-bold tracking-tight">
            Warnet Leaderboard
          </h1>
          <p className="mt-1 text-sm text-zinc-500">
            Network status dashboard — auto-refreshes every 15s
          </p>
        </header>

        <section className="mb-8">
          <StatsBar
            latestTipHeight={data.latestTipHeight}
            totalNodes={totalNodes}
            reachableCount={reachableCount}
            unreachableCount={unreachableCount}
            teamCount={teams.length}
          />
        </section>

        <section className="mb-8">
          <h2 className="mb-4 text-xl font-semibold">Teams</h2>
          <div className="flex flex-col gap-3">
            {teams.map((team) => (
              <TeamCard key={team.name} team={team} />
            ))}
          </div>
        </section>

        {specialNodes.length > 0 && (
          <section className="mb-8">
            <h2 className="mb-4 text-xl font-semibold">
              Special Nodes
              <span className="ml-2 text-sm font-normal text-zinc-500">
                ({specialNodes.length})
              </span>
            </h2>
            <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-3">
              <div className="flex flex-col gap-1">
                {specialNodes.map((node) => (
                  <div
                    key={`${node.name}-${node.id}`}
                    className="flex items-center gap-3 rounded border border-zinc-800 bg-zinc-950 px-3 py-2 text-sm"
                  >
                    <span
                      className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                        node.reachable ? "bg-green-500" : "bg-red-500"
                      }`}
                    />
                    <span className="font-mono text-zinc-300">{node.name}</span>
                    <span className="text-zinc-500">
                      {node.version === "unknown" ? "—" : node.version}
                    </span>
                    <span className="ml-auto text-zinc-600">
                      {node.reachable ? "reachable" : "unreachable"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="mb-8">
          <h2 className="mb-4 text-xl font-semibold">
            Recent Blocks
            <span className="ml-2 text-sm font-normal text-zinc-500">
              ({data.header_infos.length})
            </span>
          </h2>
          <div className="rounded-lg border border-zinc-800 bg-zinc-900">
            <BlockTable blocks={data.header_infos} />
          </div>
        </section>
      </div>
    </>
  );
}
