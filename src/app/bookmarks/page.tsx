import Link from "next/link";
import {
  Bookmark,
  BookOpenCheck,
  Lock,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";

export default function BookmarksPage() {
  return (
    <AppShell>
      <section className="space-y-6">
        <div className="overflow-hidden rounded-xl border border-neutral-200 bg-neutral-50 p-6 text-neutral-950 shadow-none md:p-8">
          <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr] lg:items-end">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-neutral-100 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-neutral-600 ring-1 ring-neutral-200">
                <Bookmark className="h-4 w-4" />
                Future upgrade
              </div>

              <h1 className="mt-5 max-w-4xl text-3xl font-semibold leading-tight md:text-4xl">
                Personal bookmarks will be added in a future release.
              </h1>

              <p className="mt-3 max-w-3xl text-sm font-medium leading-6 text-neutral-600 md:text-base">
                This section is reserved for saved academic resources. Once implemented,
                students will be able to bookmark approved notes, PYQs, lab files, and
                syllabus documents for quick access.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/resources"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-neutral-700 shadow-none transition hover:bg-neutral-100"
                >
                  <Search className="h-5 w-5" />
                  Browse Resources
                </Link>

                <Link
                  href="/upload"
                  className="inline-flex items-center justify-center rounded-xl border border-neutral-200 bg-neutral-100 px-5 py-3 text-sm font-semibold text-neutral-950 transition hover:bg-neutral-100"
                >
                  Upload Resource
                </Link>
              </div>
            </div>

            <div className="rounded-xl bg-neutral-100 p-5 ring-1 ring-neutral-200 ">
              <div className="flex items-start gap-3">
                <div className="grid h-12 w-12 place-items-center rounded-xl bg-neutral-100 text-neutral-600">
                  <ShieldCheck className="h-6 w-6" />
                </div>

                <div>
                  <h2 className="text-lg font-semibold">Planned safe design</h2>
                  <p className="mt-2 text-sm leading-6 text-neutral-600">
                    Bookmarks should be private to each logged-in student and should only
                    point to admin-approved public resources.
                  </p>
                </div>
              </div>

              <div className="mt-5 grid gap-3 text-sm font-bold">
                <div className="rounded-xl bg-neutral-100 p-3 ring-1 ring-neutral-200">
                  User-specific saved resources
                </div>
                <div className="rounded-xl bg-neutral-100 p-3 ring-1 ring-neutral-200">
                  Approved resources only
                </div>
                <div className="rounded-xl bg-neutral-100 p-3 ring-1 ring-neutral-200">
                  Add/remove bookmark controls
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-none">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-neutral-100 text-neutral-700 ring-1 ring-neutral-100">
              <Bookmark className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-lg font-semibold text-neutral-950">
              Save resources
            </h2>
            <p className="mt-2 text-sm leading-6 text-neutral-500">
              Students will be able to save useful approved resources from the
              Resources page.
            </p>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-none">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-green-50 text-green-700 ring-1 ring-green-100">
              <BookOpenCheck className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-lg font-semibold text-neutral-950">
              Quick access
            </h2>
            <p className="mt-2 text-sm leading-6 text-neutral-500">
              Saved resources will appear here for faster access during study,
              labs, and exam preparation.
            </p>
          </div>

          <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-none">
            <div className="grid h-12 w-12 place-items-center rounded-xl bg-neutral-100 text-neutral-700 ring-1 ring-neutral-100">
              <Lock className="h-6 w-6" />
            </div>
            <h2 className="mt-4 text-lg font-semibold text-neutral-950">
              Private to user
            </h2>
            <p className="mt-2 text-sm leading-6 text-neutral-500">
              Each student should only see their own bookmarks. Other students
              should not be able to view someone else&apos;s saved list.
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-neutral-100 bg-neutral-100 p-6 text-neutral-700 shadow-none">
          <div className="flex items-start gap-3">
            <Sparkles className="mt-1 h-6 w-6 shrink-0 text-neutral-700" />
            <div>
              <h2 className="text-lg font-semibold text-neutral-700">
                Why this is not active yet
              </h2>
              <p className="mt-2 text-sm leading-6">
                Real bookmarks need a dedicated database table, add/remove APIs,
                row-level ownership checks, and resource-card controls. Until then,
                this page intentionally does not show fake saved resources.
              </p>
            </div>
          </div>
        </div>
      </section>
    </AppShell>
  );
}