import type { ApiResponse, Team, WarnetNode } from "@/types";

const API_URL = "http://146.190.187.242/leaderboard/api/node-data";

export async function fetchNodeData(): Promise<ApiResponse> {
  const res = await fetch(API_URL, { next: { revalidate: 10 } });
  if (!res.ok) {
    throw new Error(`API request failed: ${res.status} ${res.statusText}`);
  }
  return res.json() as Promise<ApiResponse>;
}

function extractTeamName(nodeName: string): string | null {
  const parts = nodeName.split("-");
  if (parts.length < 3) return null;
  return parts.slice(2).join("-");
}

export function groupNodesByTeam(
  nodes: ReadonlyArray<WarnetNode>,
): ReadonlyArray<Team> {
  const teamMap = new Map<string, WarnetNode[]>();

  for (const node of nodes) {
    const teamName = extractTeamName(node.name);
    if (teamName === null) continue;

    const existing = teamMap.get(teamName);
    if (existing) {
      existing.push(node);
    } else {
      teamMap.set(teamName, [node]);
    }
  }

  return Array.from(teamMap.entries())
    .map(([name, teamNodes]) => ({
      name,
      nodes: teamNodes,
      reachableCount: teamNodes.filter((n) => n.reachable).length,
      unreachableCount: teamNodes.filter((n) => !n.reachable).length,
      maxHeight: teamNodes.reduce((max, n) => {
        const nodeMax = n.tips.reduce(
          (m, t) => Math.max(m, t.height),
          0,
        );
        return Math.max(max, nodeMax);
      }, 0),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function getSpecialNodes(
  nodes: ReadonlyArray<WarnetNode>,
): ReadonlyArray<WarnetNode> {
  return nodes.filter((n) => extractTeamName(n.name) === null);
}
