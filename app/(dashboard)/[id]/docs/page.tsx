"use client";
import { Icons } from "@/icons/icons";
import { NotYetImplementedState } from "../../_components/ShellStates/NotYetImplementedState";

export default function DocsPage() {
  return (
    <NotYetImplementedState
      hubName="Docs"
      tierLabel="Free Forever"
      icon={<Icons.DocIcon />}
      description="Collaborative workspace documents, nested pages, and wiki knowledge bases are tracked here."
      requiredCapabilities={[
        "Postgres docs & doc_pages tables with workspace/space RLS policies",
        "Rich-text editor persistence and sharing permissions",
        "Search indexing integrated with workspace search",
      ]}
    />
  );
}
