"use client";

import React, { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import ViewsBarContainer from "@/app/(dashboard)/_components/SubNavBar/ViewsBarContainer";
import WidgetHeader from "@/app/(dashboard)/_components/SubNavBar/WidgetHeader";
import List from "@/app/HomeSpace/Components/ComponentsAssignedContent/List";
import { useData } from "@/context/DataProvider/DataProvider";
import useGetCurrentWorkspace from "@/hooks/useGetCurrentWorkspace";
import { useGetWorkspaceById } from "@/hooks/useGetWorkspaceById";
import { getListDetailsInWorkspace } from "@/lib/supabase/data";
import {
  ListBadgeIcon,
  ShellBreadcrumbs,
  WorkspaceBadgeIcon,
} from "@/app/(dashboard)/_components/ShellStates/ShellBreadcrumbs";
import { ListViewSkeleton } from "@/app/(dashboard)/_components/ShellStates/ShellSkeleton";
import { PermissionDeniedState } from "@/app/(dashboard)/_components/ShellStates/PermissionDeniedState";

export default function Page() {
  const params = useParams();
  const { workspaceId: activeWorkspaceId } = useGetCurrentWorkspace();
  const workspaceId =
    (typeof params?.id === "string" && params.id) || activeWorkspaceId || "";
  const projectId = typeof params?.projectId === "string" ? params.projectId : "";
  const { data: workspace } = useGetWorkspaceById(workspaceId);
  const {
    spaceId,
    spaceName,
    listName,
    setSpaceId,
    setSpaceName,
    setListId,
    setListName,
  } = useData();

  const [activeView, setActiveView] = useState<string>("list");
  const [resolving, setResolving] = useState<boolean>(true);
  const [accessDenied, setAccessDenied] = useState<boolean>(false);

  useEffect(() => {
    let cancelled = false;
    if (!workspaceId || !projectId) {
      setResolving(false);
      return;
    }

    setResolving(true);
    setAccessDenied(false);
    getListDetailsInWorkspace(workspaceId, projectId)
      .then((details) => {
        if (cancelled) return;
        if (!details) {
          setAccessDenied(true);
          setResolving(false);
          return;
        }
        setSpaceId(details.spaceId);
        setSpaceName(details.spaceName);
        setListId(details.listId);
        setListName(details.listName);
        localStorage.setItem("spaceId", details.spaceId);
        localStorage.setItem("listId", details.listId);
        setResolving(false);
      })
      .catch(() => {
        if (!cancelled) {
          setAccessDenied(true);
          setResolving(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, [workspaceId, projectId, setSpaceId, setSpaceName, setListId, setListName]);

  if (accessDenied) {
    return (
      <PermissionDeniedState
        title="List unavailable"
        description="This list does not exist or you do not have permission to access it in the current workspace."
        backHref={workspaceId ? `/${workspaceId}/home` : "/"}
      />
    );
  }

  return (
    <div className="flex flex-col flex-1 min-w-0 w-full bg-cu-page">
      <WidgetHeader className="justify-between gap-2">
        <ShellBreadcrumbs
          items={[
            {
              label: workspace?.name || "Workspace",
              href: workspaceId ? `/${workspaceId}/home` : "/",
              icon: <WorkspaceBadgeIcon name={workspace?.name} />,
            },
            ...(spaceName
              ? [
                  {
                    label: spaceName,
                    href:
                      workspaceId && spaceId
                        ? `/${workspaceId}/o/${spaceId}`
                        : undefined,
                  },
                ]
              : []),
            {
              label: listName || "Everything",
              icon: <ListBadgeIcon />,
            },
          ]}
        />
        <span className="shrink-0 rounded-md bg-cu-accent-soft px-2.5 py-1 text-xs font-semibold text-cu-accent-text">
          Everything
        </span>
      </WidgetHeader>

      <ViewsBarContainer
        spaceName={listName || "Everything"}
        activeView={activeView}
        onSelectView={setActiveView}
      />

      {resolving ? (
        <ListViewSkeleton />
      ) : activeView === "list" ? (
        <div className="flex-1 min-w-0 overflow-x-auto">
          <List />
        </div>
      ) : (
        <div className="p-6">
          <div className="max-w-lg rounded-xl border border-cu-border bg-cu-surface p-6 text-center mx-auto">
            <span className="inline-block rounded-full bg-amber-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700 dark:text-amber-300">
              Not Yet Implemented
            </span>
            <h3 className="mt-2 text-sm font-semibold capitalize text-cu-text">
              {activeView} view is not yet implemented
            </h3>
            <p className="mt-1 text-xs text-cu-text-secondary">
              Use the List view to create, edit, and track live tasks in this list.
            </p>
            <button
              type="button"
              onClick={() => setActiveView("list")}
              className="mt-4 rounded-lg bg-cu-accent px-4 py-1.5 text-xs font-semibold text-white hover:bg-cu-accent-hover"
            >
              Switch to List view
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
