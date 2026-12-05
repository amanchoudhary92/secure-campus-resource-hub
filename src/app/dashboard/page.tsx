import { ArrowRight, ArrowUpRight, BookOpenCheck, FileText, UploadCloud, ClipboardList, UserRound, Layers, CalendarDays, CalendarClock } from "lucide-react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { ResourceCard } from "@/components/resources/ResourceCard";
import { WorkspaceHero } from "@/components/ui/WorkspaceHero";
import { listResources } from "@/lib/db/supabase-admin";

export const dynamic = "force-dynamic";
export const revalidate = 0;
const shortcuts = [
  { title: "Resources", description: "Notes, PYQs & study material", href: "/resources", icon: Layers },
  { title: "Upload", description: "Share your knowledge", href: "/upload", icon: UploadCloud },
  { title: "Requests", description: "Find missing study material", href: "/requests", icon: ClipboardList },
  { title: "My profile", description: "Account & your uploads", href: "/profile", icon: UserRound },
];
function EventPanel({ongoing = false}: {ongoing?: boolean}) {
  const Icon = ongoing ? CalendarClock : CalendarDays;
  return <section className="ch6-event ui-panel">
    <div className="ch6-event-heading"><span className="ch6-event-icon"><Icon className="h-5 w-5"/></span><div><h2>{ongoing ? "Ongoing Events" : "Upcoming Events"}</h2><p>{ongoing ? "Happening on campus" : "Plan what’s next"}</p></div></div>
    <div className="ch6-event-empty"><span className="ch6-empty-icon"><Icon className="h-7 w-7 stroke-[1.4]"/></span><p>{ongoing ? "Live events coming soon" : "Event calendar coming soon"}</p><span>Event listings are not available yet.</span></div>
  </section>;
}
export default async function DashboardPage() {
  const resources = await listResources();
  const recentResources = resources.slice(0, 3);
  return <AppShell dashboardWelcome>
    <div className="ch6-dashboard">
      <div className="ch6-dashboard-main">
        <section aria-label="Explore CampusHub" className="ch6-shortcuts">
          {shortcuts.map(({title,description,href,icon:Icon},i)=><Link key={href} href={href} className={`ch6-shortcut ch-enter ch-delay-${Math.min(i+1,3)}`}><div className="ch6-shortcut-top"><span className="ch6-shortcut-icon"><Icon className="h-5 w-5 stroke-[1.8]"/></span><ArrowUpRight className="ch6-shortcut-arrow h-4 w-4"/></div><h2>{title}</h2><p>{description}</p></Link>)}
        </section>
        <WorkspaceHero kind="dashboard" title="Explore campus resources." description="Find the notes, previous-year papers and study material you need, all in one place." actions={<Link href="/resources" className="ui-primary">Browse resources <ArrowRight className="ch-arrow h-4 w-4"/></Link>}/>
        <section className="ch6-recent ch-enter ch-delay-2"><div className="ch6-section-heading"><div><h2>Recent resources</h2><p>Fresh study material from your campus community.</p></div><Link href="/resources" className="ch6-text-link">View all <ArrowRight className="h-4 w-4"/></Link></div>
          {recentResources.length ? <div className="ch6-recent-grid">{recentResources.map(resource=><ResourceCard key={resource.id} resource={resource}/>)}</div> : <div className="ui-panel ch6-empty-resources"><span className="ch6-empty-icon"><BookOpenCheck className="h-7 w-7 stroke-[1.5]"/></span><h3>No resources available yet</h3><p>Be the first to contribute study material.</p><Link href="/upload" className="ui-primary"><FileText className="h-4 w-4"/> Share a resource</Link></div>}
        </section>
      </div>
      <aside className="ch6-events ch-enter ch-delay-2" aria-label="Campus events"><EventPanel/><EventPanel ongoing/></aside>
    </div>
  </AppShell>;
}
