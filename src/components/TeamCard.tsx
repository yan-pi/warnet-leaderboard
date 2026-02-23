"use client";

import { useState } from "react";
import Link from "next/link";
import type { Team } from "@/types";
import { getTeamColor } from "@/lib/colors";
import { NodeRow } from "./NodeRow";

interface TeamCardProps {
  readonly team: Team;
  readonly newlyDownedIds?: ReadonlySet<number>;
}

export function TeamCard({ team, newlyDownedIds }: TeamCardProps) {
  const [expanded, setExpanded] = useState(false);
  const color = getTeamColor(team.name);
  const percentage =
    team.nodes.length > 0
      ? Math.round((team.reachableCount / team.nodes.length) * 100)
      : 0;

  const downedInTeam = newlyDownedIds
    ? team.nodes.filter((n) => newlyDownedIds.has(n.id)).length
    : 0;

  return (
    <div className="rounded-lg border border-zinc-800 bg-zinc-900 overflow-hidden">
      <div className="flex w-full items-center justify-between p-4">
        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="flex flex-1 items-center gap-3 text-left hover:opacity-80 transition-opacity"
        >
          <span
            className="h-4 w-4 rounded-full shrink-0"
            style={{ backgroundColor: color }}
          />
          <span className="text-lg font-bold capitalize" style={{ color }}>
            {team.name}
          </span>
          {downedInTeam > 0 && (
            <span className="rounded bg-red-900/60 px-2 py-0.5 text-xs font-medium text-red-300 animate-pulse">
              {downedInTeam} downed
            </span>
          )}
        </button>
        <div className="flex items-center gap-4 text-sm">
          <span className="text-zinc-400">
            <span className="text-green-400">{team.reachableCount}</span>
            {" / "}
            {team.nodes.length} nodes
          </span>
          <span className="text-zinc-500">{percentage}%</span>
          {team.maxHeight > 0 && (
            <span className="font-mono text-zinc-500">h:{team.maxHeight}</span>
          )}
          <Link
            href={`/team/${team.name}`}
            className="rounded border border-zinc-700 px-2 py-1 text-xs text-zinc-400 hover:border-zinc-500 hover:text-zinc-200 transition-colors"
          >
            grid
          </Link>
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            className="text-zinc-600 hover:text-zinc-400 transition-colors"
          >
            {expanded ? "▲" : "▼"}
          </button>
        </div>
      </div>

      {expanded && (
        <div className="flex flex-col gap-1 border-t border-zinc-800 p-3">
          {team.nodes.map((node) => (
            <NodeRow key={node.id} node={node} />
          ))}
        </div>
      )}
    </div>
  );
}
