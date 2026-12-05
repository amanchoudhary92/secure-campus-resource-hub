import { WorkspaceHero } from "@/components/ui/WorkspaceHero";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, FileCheck2, Lock, ShieldCheck } from "lucide-react";
import { AppShell } from "@/components/layout/AppShell";
import { UploadForm } from "@/components/upload/UploadForm";
import { getCurrentSession } from "@/lib/auth/session";

export default async function UploadPage() {
  const session = await getCurrentSession();

  return (
    <AppShell>
      <section className="space-y-6">
        <WorkspaceHero kind="upload" title="Share knowledge. Help others grow." description="Give your study materials a second life. Contribute useful notes, question papers and academic documents to your campus." actions={<>{session ? <a href="#upload-form" className="ui-primary">Start upload <span aria-hidden="true">→</span></a> : <a href="/login" className="ui-primary">Sign in <span aria-hidden="true">→</span></a>}<a href="/resources" className="ui-secondary">Browse resources</a></>}/>

        {!session ? (
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-8 text-amber-900 shadow-none">
            <div className="flex items-start gap-4">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-white text-amber-700 shadow-none">
                <Lock className="h-6 w-6" />
              </div>

              <div>
                <h2 className="text-2xl font-semibold">Sign in to continue</h2>
                <p className="mt-2 max-w-2xl text-sm leading-6">
                  Sign in to share study material with your campus community.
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
          <div id="upload-form" className="grid gap-6 xl:grid-cols-[1fr_380px]">
            <UploadForm />

            <aside className="space-y-5">
              <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-none">
                <div className="mb-4 flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-neutral-100 text-neutral-700">
                    <ShieldCheck className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-neutral-950">Before you share</h2>
                    <p className="text-xs font-bold text-neutral-500">Submission guidelines</p>
                  </div>
                </div>

                <ul className="space-y-3 text-sm leading-6 text-neutral-600">
                  {[
                    "Sign in to continue",
                    "Use a supported document format",
                    "Check that the document opens correctly",
                    "Share complete, readable files",
                    "Avoid uploading the same document twice",
                    "Track your submission in your profile",
                    "Resources are reviewed before publication",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-none">
                <div className="mb-4 flex items-center gap-3">
                  <div className="grid h-11 w-11 place-items-center rounded-xl bg-green-50 text-green-700">
                    <FileCheck2 className="h-6 w-6" />
                  </div>
                  <div>
                    <h2 className="text-lg font-semibold text-neutral-950">Allowed files</h2>
                    <p className="text-xs font-bold text-neutral-500">Academic documents only</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {["PDF", "DOCX", "PPTX", "TXT"].map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-neutral-100 px-3 py-1 text-xs font-semibold text-neutral-700"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <p className="mt-4 text-sm leading-6 text-neutral-600">
                  Upload notes, previous year questions, lab files, assignments, and syllabus documents related to academics.
                </p>
              </div>

              <div className="rounded-xl border border-red-100 bg-red-50 p-6 text-red-800 shadow-none">
                <div className="mb-3 flex items-center gap-3 font-semibold">
                  <AlertTriangle className="h-6 w-6" />
                  What not to upload
                </div>
                <p className="text-sm leading-6">
                  Images, videos, ZIP/RAR/7Z archives, executables, scripts, duplicates, and suspicious adult/vulgar text are rejected automatically.
                </p>
              </div>
            </aside>
          </div>
        )}
      </section>
    </AppShell>
  );
}