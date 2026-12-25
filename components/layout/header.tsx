"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
const nav=[["Home","/"],["Work","/work"],["Services","/services"],["Background","/background"],["Contact","/contact"]];
export function Header(){
 const path=usePathname();
 return <>
  <header className="fixed inset-x-0 top-0 z-50 border-b border-black/5 bg-[#f7f3ea]/90 backdrop-blur">
   <nav aria-label="Main navigation" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
    <Link href="/" className="font-serif text-xl font-semibold">Dzakri</Link>
    <div className="hidden items-center gap-1 md:flex">{nav.map(([label,href])=>
     <Link key={href} href={href} aria-current={path===href?"page":undefined} className={`rounded-full px-4 py-2 text-sm font-medium ${path===href?"bg-neutral-950 text-white":"text-neutral-700 hover:bg-black/5"}`}>{label}</Link>)}
    </div>
    <a href="mailto:osanugroho03@gmail.com" className="rounded-full bg-red-800 px-4 py-2 text-sm font-semibold text-white md:hidden">Email</a>
   </nav>
  </header>
  <nav aria-label="Mobile navigation" className="fixed inset-x-3 bottom-3 z-50 grid grid-cols-5 rounded-full bg-neutral-950/95 p-1.5 shadow-2xl backdrop-blur md:hidden">
   {nav.map(([label,href])=><Link key={href} href={href} aria-current={path===href?"page":undefined} className={`rounded-full px-1 py-2.5 text-center text-[11px] font-semibold ${path===href?"bg-white text-neutral-950":"text-neutral-300"}`}>{label}</Link>)}
  </nav>
 </>;
}
