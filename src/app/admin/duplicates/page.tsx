import Link from "next/link";
import {
  CopyX,
  DatabaseZap,
  FileWarning,
  Hash,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { DuplicatesClient } from "@/components/admin/DuplicatesClient";
import { getCurrentSession, isAdmin } from "@/lib/auth/session";
import { listDuplicateFileGroups } from "@/lib/db/supabase-admin";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function AdminDuplicatesPage() {
  const session = await getCurrentSession();

  if (!isAdmin(session)) {
    return (
      <AppShell>
        <div className="rounded-xl border border-red-100 bg-red-50 p-8 text-red-900 shadow-none">
          <div className="grid h-12 w-12 place-items-center rounded-xl bg-white text-red-700 shadow-none">
            <ShieldAlert className="h-7 w-7" />
          </div>

          <h1 className="mt-4 text-3xl font-semibold">Access denied</h1>
          <p className="mt-2 max-w-2xl text-sm leading-6">
            Only ADMIN users can access duplicate upload intelligence.
          </p>

          <Link
            href="/dashboard"
            className="mt-5 inline-flex rounded-xl bg-neutral-900 px-5 py-3 text-sm font-semibold text-white hover:bg-neutral-700"
          >
            Back to Dashboard
          </Link>
        </div>
      </AppShell>
    );
  }

  const groups = await listDuplicateFileGroups();

  const duplicateResourceCount = groups.reduce(
    (total, group) => total + (group.resources?.length || 0),
    0
  );

  const highestDuplicateCount = groups.reduce(
    (max, group) => Math.max(max, group.resources?.length || 0),
    0
  );

  return (
    <AppShell>
      <section className="space-y-6">
        <div className="overflow-hidden rounded-xl border border-neutral-200 bg-neutral-50 p-6 text-neutral-950 shadow-none md:p-8">
          <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-neutral-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-600 ring-1 ring-neutral-200">
                <CopyX className="h-4 w-4" />
                Duplicate file intelligence
              </div>

              <h1 className="mt-5 max-w-4xl text-3xl font-semibold leading-tight md:text-4xl">
                Review repeated file hashes and duplicate upload patterns.
              </h1>

              <p className="mt-3 max-w-3xl text-sm font-medium leading-6 text-neutral-600 md:text-base">
                Duplicate detection uses stored file hashes to identify repeated
                uploads without creating a separate table. Admins can compare
                related records and decide whether to keep, reject, block, or delete.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/admin"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-neutral-700 shadow-none transition hover:bg-neutral-100"
                >
                  <ShieldCheck className="h-5 w-5" />
                  Moderation Queue
                </Link>

                <Link
                  href="/admin/audit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-neutral-200 bg-neutral-100 px-5 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-neutral-100"
                >
                  Audit Logs
                </Link>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-xl bg-neutral-100 p-4 ring-1 ring-neutral-200 ">
                <Hash className="mb-3 h-5 w-5 text-neutral-100" />
                <p className="text-2xl font-semibold">{groups.length}</p>
                <p className="mt-1 text-xs font-bold text-neutral-600">Hash groups</p>
              </div>

              <div className="rounded-xl bg-neutral-100 p-4 ring-1 ring-neutral-200 ">
                <FileWarning className="mb-3 h-5 w-5 text-neutral-100" />
                <p className="text-2xl font-semibold">{duplicateResourceCount}</p>
                <p className="mt-1 text-xs font-bold text-neutral-600">Records</p>
              </div>

              <div className="rounded-xl bg-neutral-100 p-4 ring-1 ring-neutral-200 ">
                <DatabaseZap className="mb-3 h-5 w-5 text-neutral-100" />
                <p className="text-2xl font-semibold">{highestDuplicateCount}</p>
                <p className="mt-1 text-xs font-bold text-neutral-600">Max repeats</p>
              </div>
            </div>
          </div>
        </div>

        <DuplicatesClient groups={groups} />
      </section>
    </AppShell>
  );
}