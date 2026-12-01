"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Icons } from "@/icons/icons";
import useGetCurrentWorkspace from "@/hooks/useGetCurrentWorkspace";
import { useData } from "@/context/DataProvider/DataProvider";
import {
  searchWorkspaceContent,
  type WorkspaceSearchHit,
} from "@/lib/supabase/data";

interface SearchResultsProps {
  query?: string;
  filterKind?: "all" | "task" | "list" | "space";
  onSelect?: () => void;
}

export default function SearchResults({
  query = "",
  filterKind = "all",
  onSelect,
}: SearchResultsProps) {
  const params = useParams();
  const router = useRouter();
  const { workspaceId: activeWorkspaceId } = useGetCurrentWorkspace();
  const workspaceId =
    (typeof params?.id === "string" && params.id) || activeWorkspaceId || "";
  const { setSpaceId, setListId } = useData();

  const [hits, setHits] = useState<WorkspaceSearchHit[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;
    if (!workspaceId) {
      setHits([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError("");
    const timer = setTimeout(() => {
      searchWorkspaceContent(workspaceId, query)
        .then((results) => {
          if (!cancelled) {
            setHits(results);
            setLoading(false);
          }
        })
        .catch((err) => {
          if (!cancelled) {
            setError(err instanceof Error ? err.message : "Search failed.");
            setLoading(false);
          }
        });
    }, 150);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [workspaceId, query]);

  const visibleHits =
    filterKind === "all" ? hits : hits.filter((hit) => hit.kind === filterKind);

  const handleNavigate = (hit: WorkspaceSearchHit) => {
    if (hit.spaceId) {
      setSpaceId(hit.spaceId);
      localStorage.setItem("spaceId", hit.spaceId);
    }
    if (hit.listId) {
      setListId(hit.listId);
      localStorage.setItem("listId", hit.listId);
    }
    onSelect?.();
    router.push(hit.href);
  };

  if (loading) {
    return (
      <div className="space-y-2 p-2">
        {Array.from({ length: 3 }).map((_, i) => (
          <div
            key={i}
            className="h-10 rounded-lg bg-cu-hover animate-pulse"
          />
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-4 text-center text-xs text-red-500">{error}</div>
    );
  }

  if (visibleHits.length === 0) {
    return (
      <div className="p-6 text-center text-xs text-cu-text-muted">
        No matching tasks, lists, or spaces in this workspace.
      </div>
    );
  }

  return (
    <div className="space-y-1">
      {visibleHits.map((hit) => (
        <button
          key={`${hit.kind}-${hit.id}`}
          type="button"
          onClick={() => handleNavigate(hit)}
          className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left hover:bg-cu-hover transition-colors"
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-cu-surface border border-cu-border text-cu-text-secondary">
              {hit.kind === "task" ? (
                <Icons.CheckCircleIcon className="text-[14px] text-cu-accent" />
              ) : hit.kind === "list" ? (
                <Icons.ListOutline className="text-[14px]" />
              ) : (
                <Icons.TbPlanet className="text-[14px]" />
              )}
            </span>
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-cu-text">
                {hit.title}
              </p>
              <p className="truncate text-[11px] text-cu-text-muted">
                {hit.subtitle}
              </p>
            </div>
          </div>
          <span className="shrink-0 rounded border border-cu-border px-1.5 py-0.5 text-[10px] uppercase text-cu-text-muted">
            {hit.kind}
          </span>
        </button>
      ))}
    </div>
  );
}
