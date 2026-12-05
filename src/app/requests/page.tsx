import { WorkspaceHero } from "@/components/ui/WorkspaceHero";
import { Lock } from "lucide-react";
import Link from "next/link";
import { AppShell } from "@/components/layout/AppShell";
import { RequestsClient } from "@/components/requests/RequestsClient";
import { getCurrentSession } from "@/lib/auth/session";
import { listResourceRequests } from "@/lib/db/supabase-admin";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function RequestsPage() {
  const session = await getCurrentSession();
  const requests = session ? await listResourceRequests() : [];

  return (
    <AppShell>
      <section className="space-y-6">
        <WorkspaceHero kind="requests" title="Find what you’re missing." description="Can’t find the material you need? Ask your campus community, discover existing requests and help others learn." actions={<>{session ? <a href="#request-board" className="ui-primary">View requests <span aria-hidden="true">→</span></a> : <a href="/login" className="ui-primary">Sign in <span aria-hidden="true">→</span></a>}<a href="/resources" className="ui-secondary">Browse resources</a></>} metrics={<span><strong>{requests.length}</strong> Requests</span>}/>

        {!session ? (
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-8 text-amber-900 shadow-none">
            <div className="flex items-start gap-4">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white text-amber-700 shadow-none">
                <Lock className="h-6 w-6" />
              </div>

              <div>
                <h2 className="text-2xl font-semibold">Login required</h2>
                <p className="mt-2 max-w-2xl text-sm leading-6">
                  Sign in to view the request board and ask your campus community for study material.
                </p>

                <div className="mt-5 flex flex-wrap gap-3">
                  <Link
                    href="/login"
                    className="rounded-xl bg-neutral-900 px-5 py-3 text-sm font-semibold text-white hover:bg-neutral-700"
                  >
                    Login
                  </Link>
                  <Link
                    href="/register"
                    className="rounded-xl bg-white px-5 py-3 text-sm font-semibold text-neutral-700 ring-1 ring-neutral-100 hover:bg-neutral-100"
                  >
                    Register
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <div id="request-board">
            <RequestsClient initialRequests={requests} profile={session.profile || null} />
          </div>
        )}
      </section>
    </AppShell>
  );
}