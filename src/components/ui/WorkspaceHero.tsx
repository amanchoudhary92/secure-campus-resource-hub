import type { ReactNode } from "react";

type Kind = "dashboard" | "resources" | "upload" | "requests";

// Decorative line artwork only. No external images, fake UI or interactive controls.
function HeroArt({ kind }: { kind: Kind }) {
  return <div className={`ch6-hero-art ch6-art-${kind}`} aria-hidden="true">
    <svg viewBox="0 0 280 212" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="143" cy="184" rx="93" ry="12" fill="#171717" opacity=".055"/>
      <g className="ch6-art-orbit" stroke="#D9D9D9"><circle cx="144" cy="106" r="86"/><circle cx="144" cy="106" r="105" strokeDasharray="3 7"/></g>
      <g stroke="#252525" strokeWidth="1.7" strokeLinejoin="round" strokeLinecap="round" className="ch6-art-object">
        {kind === "dashboard" ? <>
          <path d="M48 141 155 109 233 131 126 167 48 153Z" fill="#e5e5e5"/><path d="M48 141Q36 148 44 163L126 188 233 150V131L126 167Z" fill="white"/><path d="M127 171 223 138M127 179 223 146M52 152 118 174" stroke="#aaa"/>
          <path d="M58 106 165 74 230 93 123 126 58 119Z" fill="#e2e2e2"/><path d="M58 106Q44 114 54 129L123 151 230 115V93L123 126Z" fill="white"/><path d="M124 132 221 101M124 141 221 109" stroke="#aaa"/>
          <path d="M69 69 168 42 222 60 121 92 69 84Z" fill="#fafafa"/><path d="M69 69Q56 77 64 92L121 113 222 81V60L121 92Z" fill="white"/><path d="M121 99 212 68M121 106 212 75" stroke="#aaa"/><path d="M145 85 156 81V112L151 106 145 115Z" fill="#171717"/>
          <path d="M94 68 165 48 191 56 121 77Z" fill="#e8e8e8" stroke="none"/>
        </> : kind === "resources" ? <>
          <rect x="66" y="39" width="101" height="133" rx="12" fill="#e8e8e8" transform="rotate(-13 116 105)"/><rect x="115" y="31" width="105" height="139" rx="12" fill="#f0f0f0" transform="rotate(12 167 100)"/>
          <rect x="92" y="42" width="108" height="139" rx="12" fill="white"/><path d="M112 66H179M112 77H157M112 103H180M112 115H173M112 127H180M112 139H155" stroke="#aaa"/>
          <rect x="111" y="60" width="70" height="26" rx="4" fill="#222" stroke="none"/><path d="M121 73H168" stroke="white" strokeWidth="3"/><circle cx="202" cy="157" r="26" fill="#fafafa"/><circle cx="198" cy="153" r="11" strokeWidth="2.8"/><path d="m206 161 10 10" strokeWidth="3"/>
        </> : kind === "upload" ? <>
          <path d="M52 112h176l-14 61q-2 9-12 9H78q-10 0-12-9Z" fill="#e4e4e4"/><path d="M52 112 81 91H198L228 112 207 135H73Z" fill="#f6f6f6"/>
          <rect x="102" y="30" width="78" height="108" rx="9" fill="white" transform="rotate(-7 141 84)"/><path d="M117 52h43m-43 11h31" stroke="#b5b5b5"/>
          <circle cx="143" cy="93" r="25" fill="#222"/><path d="M143 106V81m-10 10 10-10 10 10" stroke="white" strokeWidth="2.5"/>
          <path d="M52 112 73 135H207L228 112V157L207 183H73L52 157Z" fill="white"/><path d="M122 155h41" strokeWidth="3"/>
        </> : <>
          <rect x="54" y="51" width="142" height="91" rx="14" fill="#e9e9e9" transform="rotate(-8 125 97)"/>
          <path d="M87 38h113q15 0 15 15v60q0 15-15 15h-59l-28 23v-23H87q-15 0-15-15V53q0-15 15-15Z" fill="white"/><path d="M91 62h105M91 75h77M91 88h93" stroke="#aaa"/><rect x="91" y="103" width="50" height="9" rx="4.5" fill="#272727" stroke="none"/>
          <path d="M158 121h59q13 0 13 13v28q0 13-13 13h-17v15l-20-15h-22q-13 0-13-13v-28q0-13 13-13Z" fill="#fafafa"/><path d="m173 148 10 10 19-22" strokeWidth="3"/>
        </>}
      </g>
      <g stroke="#777" strokeLinecap="round"><path d="M38 58v12m-6-6h12M240 41v14m-7-7h14M242 180v8m-4-4h8"/><circle cx="35" cy="125" r="2" fill="#999"/><circle cx="249" cy="108" r="2" fill="#999"/></g>
    </svg>
  </div>;
}

export function WorkspaceHero({kind, title, description, actions, metrics}: {kind: Kind; title: string; description: string; actions: ReactNode; metrics?: ReactNode}) {
  const Heading = kind === "dashboard" ? "h2" : "h1";
  const label = {dashboard:"YOUR STUDY SPACE", resources:"RESOURCE LIBRARY", upload:"KNOWLEDGE SHARING", requests:"COMMUNITY REQUESTS"}[kind];
  return <section className={`ch6-hero ch6-hero-${kind} ch-enter`}>
    <div className="ch6-hero-copy"><p className="ch6-kicker"><span/>{label}</p><Heading>{title}</Heading><p className="ch6-hero-description">{description}</p><div className="ch6-hero-actions">{actions}</div>{metrics && <div className="ch6-metrics">{metrics}</div>}</div>
    <HeroArt kind={kind}/>
  </section>;
}
