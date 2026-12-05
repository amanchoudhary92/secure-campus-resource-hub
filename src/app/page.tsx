import Link from "next/link";
import { ArrowRight, ClipboardList, FileText, GraduationCap, UploadCloud, ArrowUpRight, BookOpen } from "lucide-react";

const features = [
  {title:"Find your next resource",description:"Find notes, previous-year papers and study material by subject, branch and semester.",href:"/resources",icon:FileText},
  {title:"Share what you know",description:"Contribute your notes and academic material to help your campus community learn together.",href:"/upload",icon:UploadCloud},
  {title:"Ask for what is missing",description:"Use the request board to ask for study material you cannot find.",href:"/requests",icon:ClipboardList},
];
export default function HomePage() {
  return (
    <main className="ch-landing min-h-screen bg-white text-neutral-950">
      <header className="ch-site-nav mx-auto flex max-w-[1440px] flex-wrap items-center justify-between gap-4 px-5 py-5 sm:px-10 lg:px-16">
        <Link href="/" className="flex items-center gap-2.5 text-xl font-bold tracking-tight"><span className="ch-brandmark"><GraduationCap className="h-5 w-5" aria-hidden="true" /></span>CampusHub<span className="text-neutral-400">.</span></Link>
        <nav aria-label="Main navigation" className="order-last flex w-full flex-wrap items-center gap-6 text-sm font-medium text-neutral-600 sm:order-none sm:w-auto"><a href="#features" className="ch-nav-text">Features</a><Link href="/resources" className="ch-nav-text">Resources</Link><Link href="/requests" className="ch-nav-text">Requests</Link></nav>
        <div className="flex items-center gap-2"><Link href="/login" className="ui-secondary">Login</Link><Link href="/register" className="ui-primary">Get started <ArrowUpRight className="h-4 w-4" /></Link></div>
      </header>
      <section className="ch-v5-landing-hero mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
        <div aria-hidden="true" className="ch-v5-halo"/>
        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <p className="ch-v5-kicker ch-enter"><span className="ch-v5-pulse"/> YOUR CAMPUS. CONNECTED.</p>
          <h1 className="ch-v5-display ch-enter ch-delay-1">Your campus knowledge.<br/><span>All in one place.</span></h1>
          <p className="ch-enter ch-delay-2 mx-auto mt-6 max-w-xl text-base leading-7 text-neutral-600 sm:text-lg">Discover the right study materials, share what you know, and learn together. A better way to navigate your academic journey.</p>
          <div className="ch-enter ch-delay-3 mt-8 flex flex-wrap justify-center gap-3"><Link href="/register" className="ui-primary">Get started <ArrowRight className="ch-arrow h-4 w-4"/></Link><Link href="/dashboard" className="ui-secondary">Explore CampusHub</Link></div>
          <div className="ch-v5-landing-benefits ch-enter ch-delay-3"><span><BookOpen className="h-4 w-4"/> Study resources</span><span><UploadCloud className="h-4 w-4"/> Knowledge sharing</span><span><ClipboardList className="h-4 w-4"/> Resource requests</span></div>
        </div>
      </section>
      <section id="features" className="mx-auto max-w-[1440px] border-t border-neutral-200 px-5 py-12 sm:px-10 lg:px-16 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-4"><div><p className="ch-eyebrow">01 / YOUR TOOLKIT</p><h2 className="mt-3 text-3xl font-semibold tracking-[-0.045em] sm:text-5xl">Less searching. More learning.</h2></div><p className="max-w-xs text-sm leading-6 text-neutral-600">The essentials for a more connected academic experience.</p></div>
        <div className="mt-9 grid gap-4 md:grid-cols-3">{features.map(({title,description,href,icon:Icon},i)=><Link key={href} href={href} className="ui-panel ch-feature group flex min-h-[230px] flex-col p-6 sm:p-7"><div className="flex items-center justify-between"><span className="ch-tile-icon"><Icon className="h-5 w-5"/></span><span className="text-xs font-medium text-neutral-500">0{i+1}</span></div><h3 className="mt-8 text-xl font-semibold tracking-tight">{title}</h3><p className="mt-2 flex-1 text-sm leading-6 text-neutral-600">{description}</p><span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold">Explore <ArrowRight className="ch-arrow h-4 w-4"/></span></Link>)}</div>
      </section>
      <section className="mx-auto max-w-[1440px] px-5 pb-12 sm:px-10 lg:px-16 lg:pb-20">
        <div className="ch-v4-cta flex flex-wrap items-center justify-between gap-6 rounded-3xl p-7 sm:p-11"><div><p className="text-xs font-semibold uppercase tracking-[.18em] text-neutral-400">YOUR NEXT STEP</p><h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">Better learning starts together.</h2><p className="mt-3 text-sm leading-6 text-neutral-300">Make CampusHub part of your everyday study routine.</p></div><Link href="/register" className="ch-light-button">Get started <ArrowRight className="ch-arrow h-4 w-4"/></Link></div>
      </section>
      <footer className="ch-v4-footer border-t border-neutral-200 bg-neutral-50" aria-label="Site footer">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-10 lg:px-16">
          <div className="grid gap-9 py-12 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr] lg:py-16">
            <div><Link href="/" className="inline-flex items-center gap-2.5 text-xl font-bold tracking-tight text-neutral-950"><span className="ch-brandmark"><GraduationCap className="h-5 w-5" aria-hidden="true"/></span>CampusHub<span className="text-neutral-400">.</span></Link><p className="mt-4 max-w-xs text-sm leading-6 text-neutral-600">A connected academic workspace for students to discover, share and learn together.</p></div>
            <div><h3 className="ch-footer-heading">Explore</h3><div className="ch-footer-links"><Link href="/resources">Resources</Link><Link href="/requests">Resource requests</Link><Link href="/upload">Share notes</Link></div></div>
            <div><h3 className="ch-footer-heading">CampusHub</h3><div className="ch-footer-links"><a href="#features">Features</a><Link href="/dashboard">Dashboard</Link><Link href="/">Home</Link></div></div>
            <div><h3 className="ch-footer-heading">Your account</h3><div className="ch-footer-links"><Link href="/login">Sign in</Link><Link href="/register">Create an account</Link><Link href="/forgot-password">Reset password</Link></div></div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 py-6 text-xs leading-5 text-neutral-600"><span>© {new Date().getFullYear()} CampusHub. All rights reserved.</span><span>Made for the way students learn.</span></div>
        </div>
      </footer>
    </main>
  );
}
