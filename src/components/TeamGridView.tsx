"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useNodeData } from "@/lib/use-node-data";
import { groupNodesByTeam } from "@/lib/api";
import { getTeamColor } from "@/lib/colors";
import { fireDownConfetti } from "@/lib/confetti";
import { NodeGridCard } from "./NodeGridCard";

interface TeamGridViewProps {
  readonly teamName: string;
}

export function TeamGridView({ teamName }: TeamGridViewProps) {
  const { data, error, lastUpdated, newlyDownedIds } = useNodeData();

  useEffect(() => {
    if (newlyDownedIds.size > 0) {
      fireDownConfetti(newlyDownedIds.size);
    }
  }, [newlyDownedIds]);

  if (error && !data) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <div className="rounded-lg border border-red-800 bg-red-950 p-6 text-red-300">
          <p className="font-bold">Failed to load data</p>
          <p className="mt-1 text-sm">{error}</p>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-zinc-500">Loading node data...</p>
      </div>
    );
  }

  const teams = groupNodesByTeam(data.nodes);
  const team = teams.find((t) => t.name === teamName);
  const color = getTeamColor(teamName);

  if (!team) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-8">
        <Link href="/" className="text-sm text-zinc-500 hover:text-zinc-300">
          &larr; back to dashboard
        </Link>
        <p className="mt-8 text-zinc-400">
          Team &quot;{teamName}&quot; not found.
        </p>
      </div>
    );
  }

  const percentage =
    team.nodes.length > 0
      ? Math.round((team.reachableCount / team.nodes.length) * 100)
      : 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <Link
            href="/"
            className="text-sm text-zinc-500 hover:text-zinc-300 transition-colors"
          >
            &larr; back to dashboard
          </Link>
          <h1
            className="mt-2 text-3xl font-bold capitalize tracking-tight"
            style={{ color }}
          >
            {team.name}
          </h1>
          <div className="mt-2 flex items-center gap-4 text-sm text-zinc-400">
            <span>
              <span className="text-green-400 font-medium">
                {team.reachableCount}
              </span>{" "}
              reachable
            </span>
            <span>
              <span className="text-red-400 font-medium">
                {team.unreachableCount}
              </span>{" "}
              unreachable
            </span>
            <span>{percentage}% up</span>
            {team.maxHeight > 0 && (
              <span className="font-mono">tip: {team.maxHeight}</span>
            )}
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-zinc-600">
          {lastUpdated && (
            <span>
              updated{" "}
              {lastUpdated.toLocaleTimeString("en-US", {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
              })}
            </span>
          )}
          <span className="h-2 w-2 animate-pulse rounded-full bg-green-500" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {team.nodes.map((node) => (
          <NodeGridCard key={node.id} node={node} teamColor={color} />
        ))}
      </div>
    </div>
  );
}
