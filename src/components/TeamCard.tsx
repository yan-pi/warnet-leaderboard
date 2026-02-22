"use client";

import { useState } from "react";
import type { Team } from "@/types";
import { getTeamColor } from "@/lib/colors";
import { NodeRow } from "./NodeRow";

interface TeamCardProps {
  readonly team: Team;
}

export function TeamCard({ team }: TeamCardProps) {
  const [expanded, setExpanded] = useState(false);
  const color = getTeamColor(team.name);
  const percentage =
    team.nodes.length > 0
      ? Math.round((team.reachableCount / team.nodes.length) * 100)
      : 0;

  return (
    <div className="rounded-lg border border-zinc-800 bg-zinc-900 overflow-hidden">
      <button
        type="button"
        onClick={() => setExpanded((prev) => !prev)}
        className="flex w-full items-center justify-between p-4 text-left hover:bg-zinc-800/50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <span
            className="h-4 w-4 rounded-full shrink-0"
            style={{ backgroundColor: color }}
          />
          <span className="text-lg font-bold capitalize" style={{ color }}>
            {team.name}
          </span>
        </div>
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
          <span className="text-zinc-600">{expanded ? "▲" : "▼"}</span>
        </div>
      </button>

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
