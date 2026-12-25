import Link from "next/link";
import {Layers} from "lucide-react";
import {Wave} from "./Wave";
export function AuthLayout({children}:{children:React.ReactNode}){
 return <main className="v8-auth" data-v8="on">
   <aside className="v8-hero"><Wave/><Link href="/"><Layers/>CampusHub</Link>
   <div>Your campus.<br/><em>Connected.</em></div></aside>
   <section>{children}</section>
 </main>
}
