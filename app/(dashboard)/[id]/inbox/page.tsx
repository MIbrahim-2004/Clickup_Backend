"use client";
import { Icons } from "@/icons/icons";
import { NotYetImplementedState } from "../../_components/ShellStates/NotYetImplementedState";

export default function InboxPage() {
  return (
    <NotYetImplementedState
      hubName="Inbox"
      tierLabel="Free Forever"
      icon={<Icons.InboxIcon />}
      description="Unified workspace notifications, @mentions, task assignments, and reminder triage will live here."
      requiredCapabilities={[
        "Postgres notifications & activity_events tables with recipient-scoped RLS",
        "Task comment & mention triggers",
        "Mark read / clear / snooze state persisted in Supabase",
      ]}
    />
  );
}
