"use client";

import {Wave} from "@/components/ui/Wave";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { type FormEvent, useEffect, useState } from "react";
import {
  FileText, Home, LogIn, LogOut, Search, ShieldCheck, UploadCloud,
  User, Users, ClipboardList, CopyX, ListChecks, GraduationCap, Menu, X,
} from "lucide-react";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
  { href: "/resources", label: "Resources", icon: FileText },
  { href: "/upload", label: "Upload", icon: UploadCloud },
  { href: "/requests", label: "Requests", icon: ClipboardList },
  { href: "/admin", label: "Admin", icon: ShieldCheck, adminOnly: true },
  { href: "/admin/users", label: "Users", icon: Users, adminOnly: true },
  { href: "/admin/duplicates", label: "Duplicates", icon: CopyX, adminOnly: true },
  { href: "/admin/audit", label: "Audit", icon: ListChecks, adminOnly: true },
  { href: "/profile", label: "Profile", icon: User },
];

type Profile = {
  full_name: string;
  email: string;
  role: "STUDENT" | "ADMIN";
  branch?: string | null;
  semester?: string | null;
};

export function AppShell({ children, dashboardWelcome = false }: { children: React.ReactNode; dashboardWelcome?: boolean }) {
  const pathname = usePathname();
  const router = useRouter();
  const [profile, setProfile] = useState<Profile | null>(null);
  const [profileLoading, setProfileLoading] = useState(true);
  const [globalSearch, setGlobalSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => setProfile(data?.profile || null))
      .catch(() => setProfile(null))
      .finally(() => setProfileLoading(false));
  }, []);

  function submitGlobalSearch(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const q = globalSearch.trim();
    router.push(q ? `/resources?q=${encodeURIComponent(q)}` : "/resources");
  }

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    setProfile(null);
    router.push("/login");
    router.refresh();
  }

  const initials = profile?.full_name
    ? profile.full_name.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase()
    : "?";

  return (
    <div className="ch-shell ch6-shell min-h-screen" data-v8={["/dashboard","/resources","/requests","/upload","/profile"].includes(pathname)?"on":undefined} data-workspace-page={pathname}>
      <aside className="ch-sidebar ch6-sidebar border-b border-neutral-200 bg-white lg:sticky lg:top-0 lg:flex lg:h-screen lg:flex-col lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between px-5 py-5 lg:px-5 lg:py-6">
          <Link href="/dashboard" className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-neutral-950">
            <span className="ch-brandmark"><GraduationCap className="h-5 w-5" aria-hidden="true" /></span>CampusHub
          </Link>
          <button type="button" className="ui-icon-button lg:hidden" aria-label={mobileOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileOpen} aria-controls="campus-navigation" onClick={() => setMobileOpen(!mobileOpen)}>
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
        <div id="campus-navigation" className={`${mobileOpen ? "flex" : "hidden"} min-h-0 flex-1 flex-col lg:flex`}>
          <nav aria-label="Main navigation" className="flex-1 space-y-1 overflow-y-auto px-3 pb-4 pt-2 lg:px-3">
            <p className="ch6-nav-label">WORKSPACE</p>
            {navItems.map((item) => {
              if ("adminOnly" in item && item.adminOnly && profile?.role !== "ADMIN") return null;
              const Icon = item.icon;
              const active = pathname === item.href || (item.href === "/admin" && pathname === "/admin");
              return (
                <div key={item.href}>{item.href === "/admin" && <p className="ch6-nav-label ch6-nav-admin">ADMINISTRATION</p>}{item.href === "/profile" && <p className="ch6-nav-label ch6-nav-admin">ACCOUNT</p>}<Link href={item.href} aria-current={active ? "page" : undefined} onClick={() => setMobileOpen(false)} className={`ch-side-link flex min-h-11 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium ${active ? "ch-active" : "text-neutral-700 hover:bg-neutral-100 hover:text-neutral-950"}`}>
                  <Icon className="h-[19px] w-[19px] shrink-0" aria-hidden="true" />
                  <span>{item.label}</span>
                </Link></div>
              );
            })}
          </nav>
          <div className="ch6-study-tip mx-3 mb-4 rounded-xl border border-neutral-200 p-3.5 text-sm text-neutral-600">
            <div className="flex items-center gap-2 font-semibold text-neutral-900"><GraduationCap className="h-4 w-4" /> Your study space</div>
            <p className="mt-2 text-xs leading-5">Discover something new, or help a classmate by sharing what you know.</p>
            <Link href="/upload" className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-neutral-950 underline-offset-4 hover:underline">Upload resource <span aria-hidden="true">→</span></Link>
          </div>
          <div className="border-t border-neutral-200 px-4 py-4">
            {profile ? <div className="flex items-center gap-2.5"><Link href="/profile" className="flex min-w-0 flex-1 items-center gap-2.5" aria-label="Open profile"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-neutral-900 text-xs font-semibold text-white">{initials}</span><span className="min-w-0"><span className="block truncate text-sm font-semibold">{profile.full_name}</span><span className="block truncate text-xs text-neutral-500">{profile.role}{profile.branch ? ` • ${profile.branch}` : ""}</span></span></Link><button onClick={logout} className="ui-icon-button" aria-label="Logout" title="Logout"><LogOut className="h-4 w-4" /></button></div> : <Link href="/login" className="ui-primary w-full"><LogIn className="h-4 w-4" /> Login</Link>}
          </div>
        </div>
      </aside>
      <main className="flex min-h-screen min-w-0 flex-col">
        <header className="ch-topbar ch6-topbar sticky top-0 z-20 flex flex-wrap items-center gap-3 border-b border-neutral-200 px-4 py-3.5 sm:px-6 lg:px-7">
          <span className="ch6-breadcrumb">{navItems.find(item => item.href === pathname)?.label || "CampusHub"}</span>
          <form onSubmit={submitGlobalSearch} role="search" className="relative w-full min-w-0 flex-1 sm:max-w-xl">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-[19px] w-[19px] -translate-y-1/2 text-neutral-600" aria-hidden="true" />
            <input value={globalSearch} onChange={(event) => setGlobalSearch(event.target.value)} className="w-full rounded-xl border border-neutral-200 bg-white py-2.5 pl-10 pr-3 text-sm outline-none focus:border-neutral-500 focus:ring-2 focus:ring-neutral-200" placeholder="Search resources, subjects, notes…" aria-label="Search resources" />
          </form>
          {profile ? <Link href="/profile" aria-label="Open profile" className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-neutral-900 text-sm font-semibold text-white">{initials}</Link> : <Link href="/login" className="ui-secondary shrink-0"><LogIn className="h-4 w-4" /> Login</Link>}
        </header>
        <div className="ch-content ch6-content flex-1">
          {dashboardWelcome && <div className="ch6-welcome ch-enter v8-hero"><Wave/><div className="min-w-0"><h1 className="ch-v4-welcome ch6-welcome-title">{profile?.full_name?.trim() ? `Welcome back, ${profile.full_name.trim().split(/\s+/)[0]}.` : profileLoading ? "Welcome back!" : "Welcome to CampusHub."}</h1><p className="mt-2 max-w-xl text-sm leading-6 text-neutral-600">Find study material, share your notes or ask your classmates for help.</p></div><Link href="/upload" className="ui-primary"><UploadCloud className="h-4 w-4"/> Share a resource</Link></div>}
          {children}
        </div>
        <footer className="ch-v4-footer border-t border-neutral-200 bg-white px-4 py-5 sm:px-6 lg:px-9" aria-label="Workspace footer"><div className="mx-auto flex max-w-[1500px] flex-wrap items-center justify-between gap-4 text-xs text-neutral-600"><span>© {new Date().getFullYear()} CampusHub. All rights reserved.</span><nav aria-label="Footer navigation" className="flex flex-wrap gap-x-5 gap-y-2"><Link href="/">Home</Link><Link href="/resources">Resources</Link><Link href="/requests">Requests</Link></nav></div></footer>
      </main>
    </div>
  );
}
