import { WorkspaceHero } from "@/components/ui/WorkspaceHero";

import { AppShell } from "@/components/layout/AppShell";
import { ResourceBrowser } from "@/components/resources/ResourceBrowser";
import { listResources } from "@/lib/db/supabase-admin";

export const dynamic = "force-dynamic";
export const revalidate = 0;

type ResourcesPageProps = {
  searchParams?: Promise<{ q?: string }>;
};

function countUniqueSubjects(resources: Awaited<ReturnType<typeof listResources>>) {
  return new Set(
    resources
      .map((resource) => resource.subject)
      .filter(Boolean)
  ).size;
}

function countPdfResources(resources: Awaited<ReturnType<typeof listResources>>) {
  return resources.filter((resource) =>
    String(resource.file_type || "").toLowerCase().includes("pdf")
  ).length;
}

export default async function ResourcesPage({ searchParams }: ResourcesPageProps) {
  const resources = await listResources();
  const resolvedSearchParams = searchParams ? await searchParams : {};
  const initialQuery = typeof resolvedSearchParams?.q === "string" ? resolvedSearchParams.q : "";

  const totalResources = resources.length;
  const totalSubjects = countUniqueSubjects(resources);
  const pdfResources = countPdfResources(resources);

  return (
    <AppShell>
      <section className="space-y-6">
        <WorkspaceHero kind="resources" title="Find the right study material." description="Explore notes, previous-year question papers, lab files and academic resources for your semester." actions={<><a href="/upload" className="ui-primary">Share a resource <span aria-hidden="true">→</span></a><a href="/requests" className="ui-secondary">Request material</a></>} metrics={<><span><strong>{totalResources}</strong> Resources</span><span><strong>{totalSubjects}</strong> Subjects</span><span><strong>{pdfResources}</strong> PDFs</span></>}/>

        <ResourceBrowser resources={resources} initialQuery={initialQuery} />
      </section>
    </AppShell>
  );
}