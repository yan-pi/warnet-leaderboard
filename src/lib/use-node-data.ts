"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { ApiResponse, WarnetNode } from "@/types";

const POLL_INTERVAL_MS = 10_000;

interface UseNodeDataResult {
  readonly data: ApiResponse["data"] | null;
  readonly error: string | null;
  readonly lastUpdated: Date | null;
  readonly newlyDownedIds: ReadonlySet<number>;
}

function findNewlyDowned(
  prev: ReadonlyArray<WarnetNode>,
  next: ReadonlyArray<WarnetNode>,
): Set<number> {
  const prevReachable = new Set(
    prev.filter((n) => n.reachable).map((n) => n.id),
  );
  const downed = new Set<number>();
  for (const node of next) {
    if (!node.reachable && prevReachable.has(node.id)) {
      downed.add(node.id);
    }
  }
  return downed;
}

export function useNodeData(): UseNodeDataResult {
  const [data, setData] = useState<ApiResponse["data"] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);
  const [newlyDownedIds, setNewlyDownedIds] = useState<ReadonlySet<number>>(
    new Set(),
  );
  const abortRef = useRef<AbortController | null>(null);
  const prevNodesRef = useRef<ReadonlyArray<WarnetNode> | null>(null);

  const fetchData = useCallback(async () => {
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch("/api/node-data", {
        signal: controller.signal,
      });
      if (!res.ok) {
        setError(`API error: ${res.status}`);
        return;
      }
      const json = (await res.json()) as ApiResponse;

      if (prevNodesRef.current) {
        const downed = findNewlyDowned(prevNodesRef.current, json.data.nodes);
        if (downed.size > 0) {
          setNewlyDownedIds(downed);
        }
      }

      prevNodesRef.current = json.data.nodes;
      setData(json.data);
      setError(null);
      setLastUpdated(new Date());
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      setError(err instanceof Error ? err.message : "Unknown fetch error");
    }
  }, []);

  useEffect(() => {
    fetchData();
    const interval = setInterval(fetchData, POLL_INTERVAL_MS);
    return () => {
      clearInterval(interval);
      abortRef.current?.abort();
    };
  }, [fetchData]);

  return { data, error, lastUpdated, newlyDownedIds };
}
