import type {ReactNode} from "react";
import {Wave} from "./Wave";
type Kind="resources"|"upload"|"requests";
export function WorkspaceHero({kind, title, description, actions, metrics}: {kind: Kind; title: string; description: string; actions: ReactNode; metrics?: ReactNode}) {
  const Heading = "h1";
  const label = {dashboard:"YOUR STUDY SPACE", resources:"RESOURCE LIBRARY", upload:"KNOWLEDGE SHARING", requests:"COMMUNITY REQUESTS"}[kind];
  return <section className={`v8-hero ch6-hero ch6-hero-${kind} ch-enter`}>
    <div className="ch6-hero-copy"><p className="ch6-kicker">{label}</p><Heading>{title}</Heading><p className="ch6-hero-description">{description}</p><div className="ch6-hero-actions">{actions}</div>{metrics && <div className="ch6-metrics">{metrics}</div>}</div>
    <Wave/>
  </section>;
}
